const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Load actual app helpers + tournament engine unchanged
const ctx = vm.createContext({ Math, Object, Set, Array, String, Number, Date, console });
for (const rel of ['app/www/js/helpers.js', 'app/www/js/tournament/engine.js']) {
  const code = fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
  vm.runInContext(code, ctx, { filename: rel });
}

const { mkRng, mkPlayers, pts, pairRound, sim, stand, empty } = vm.runInContext(
  '({ mkRng, mkPlayers, pts, pairRound, sim, stand, empty })',
  ctx
);

function runCase(n, rounds = 5, seed = 42 + n) {
  const rnd = mkRng(seed);
  const used = new Set();
  const t = {
    id: `test${n}`,
    rounds,
    players: mkPlayers(`test${n}`, n, [], rnd, used),
    rd: empty().slice(0, rounds),
  };

  const failures = [];
  const seenPairs = new Map(); // "a|b" -> round numbers
  const byes = new Map(); // pid -> round numbers
  const colors = new Map(); // pid -> array of 'W'|'B'

  t.players.forEach(p => {
    byes.set(p.id, []);
    colors.set(p.id, []);
  });

  for (let r = 1; r <= rounds; r++) {
    const boards = pairRound(t, r);
    const inRound = new Set();
    let byeCount = 0;

    for (const b of boards) {
      if (inRound.has(b.w)) failures.push(`R${r}: player ${b.w} paired twice`);
      inRound.add(b.w);

      if (b.b == null) {
        byeCount++;
        byes.get(b.w).push(r);
      } else {
        if (inRound.has(b.b)) failures.push(`R${r}: player ${b.b} paired twice`);
        inRound.add(b.b);
        const key = [b.w, b.b].sort().join('|');
        if (seenPairs.has(key)) {
          failures.push(`REMATCH in R${r}: ${key} (also played R${seenPairs.get(key).join(',')})`);
          seenPairs.get(key).push(r);
        } else {
          seenPairs.set(key, [r]);
        }
        colors.get(b.w).push('W');
        colors.get(b.b).push('B');
      }
    }

    if (inRound.size !== n) {
      failures.push(`R${r}: expected ${n} players in round, got ${inRound.size}`);
    }
    const expectedByes = n % 2 === 1 ? 1 : 0;
    if (byeCount !== expectedByes) {
      failures.push(`R${r}: expected ${expectedByes} bye(s), got ${byeCount}`);
    }

    // Check pts(t, r) before recording round r results
    const prePts = pts(t, r);
    if (r === 1) {
      const nonZero = Object.values(prePts).filter(v => v !== 0).length;
      if (nonZero > 0) failures.push(`R1: pts(t, 1) has ${nonZero} non-zero entries`);
    }

    t.rd[r - 1] = { no: r, status: 'done', boards: sim(t, boards, rnd) };
  }

  // Check duplicate byes
  for (const [pid, rs] of byes) {
    if (rs.length > 1) {
      failures.push(`DUPLICATE BYE: ${pid} received byes in rounds ${rs.join(', ')}`);
    }
  }

  // Check colour balance and consecutive same colours
  let colorImbalance = 0;
  let threeInARow = 0;
  for (const [pid, seq] of colors) {
    const w = seq.filter(c => c === 'W').length;
    const b = seq.filter(c => c === 'B').length;
    if (Math.abs(w - b) > 2) {
      colorImbalance++;
      failures.push(`COLOUR IMBALANCE: ${pid} had ${seq.join('')} (${w}W/${b}B)`);
    }
    for (let i = 2; i < seq.length; i++) {
      if (seq[i] === seq[i - 1] && seq[i] === seq[i - 2]) {
        threeInARow++;
        failures.push(`3 SAME COLOUR IN A ROW: ${pid} had ${seq.join('')}`);
        break;
      }
    }
  }

  // Verify pts() total against manual recalculation
  const finalPts = pts(t);
  const manualPts = Object.fromEntries(t.players.map(p => [p.id, 0]));
  for (const r of t.rd) {
    for (const b of r.boards) {
      if (b.b == null) manualPts[b.w] += 1;
      else if (b.res === '1-0') manualPts[b.w] += 1;
      else if (b.res === '0-1') manualPts[b.b] += 1;
      else if (b.res === '1/2') {
        manualPts[b.w] += 0.5;
        manualPts[b.b] += 0.5;
      }
    }
  }
  for (const p of t.players) {
    if (finalPts[p.id] !== manualPts[p.id]) {
      failures.push(`PTS MISMATCH: ${p.id} got ${finalPts[p.id]}, expected ${manualPts[p.id]}`);
    }
  }

  // Verify pts(t, upto) excludes rounds >= upto
  const upto3 = pts(t, 3);
  const manualUpto3 = Object.fromEntries(t.players.map(p => [p.id, 0]));
  for (const r of t.rd.filter(x => x.no < 3)) {
    for (const b of r.boards) {
      if (b.b == null) manualUpto3[b.w] += 1;
      else if (b.res === '1-0') manualUpto3[b.w] += 1;
      else if (b.res === '0-1') manualUpto3[b.b] += 1;
      else if (b.res === '1/2') {
        manualUpto3[b.w] += 0.5;
        manualUpto3[b.b] += 0.5;
      }
    }
  }
  for (const p of t.players) {
    if (upto3[p.id] !== manualUpto3[p.id]) {
      failures.push(`PTS UPTO MISMATCH: ${p.id} got ${upto3[p.id]}, expected ${manualUpto3[p.id]}`);
    }
  }

  // Verify stand() ordering, rank, and Buchholz TB
  const st = stand(t);
  if (st.length !== n) failures.push(`STAND LENGTH: got ${st.length}, expected ${n}`);
  for (let i = 0; i < st.length; i++) {
    if (st[i].rank !== i + 1) failures.push(`STAND RANK: index ${i} has rank ${st[i].rank}`);
    if (i > 0) {
      const a = st[i - 1], b = st[i];
      const ok = a.pts > b.pts || (a.pts === b.pts && a.tb > b.tb) || (a.pts === b.pts && a.tb === b.tb && a.rating >= b.rating);
      if (!ok) failures.push(`STAND ORDER: ${a.id}(${a.pts}/${a.tb}/${a.rating}) before ${b.id}(${b.pts}/${b.tb}/${b.rating})`);
    }
  }

  return { n, rounds, failures, colorImbalance, threeInARow };
}

const results = [5, 16, 30].map(n => runCase(n, 5));
let totalFailures = 0;
for (const res of results) {
  totalFailures += res.failures.length;
  console.log(`\n=== ${res.n} players, ${res.rounds} rounds: ${res.failures.length} failure(s) ===`);
  for (const f of res.failures) console.log('  FAIL:', f);
}
console.log(`\nTOTAL FAILURES: ${totalFailures}`);
process.exit(totalFailures > 0 ? 1 : 0);
