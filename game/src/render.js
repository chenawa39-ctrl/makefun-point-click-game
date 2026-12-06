import { WIDTH, HEIGHT, CODE, TARGETS } from './config.js';
import { PHASE } from './state.js';
import { targetName } from './world.js';

function shape(ctx, color, draw) {
  ctx.beginPath();
  draw(ctx);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function polygon(ctx, color, ...points) {
  shape(ctx, color, p => {
    p.moveTo(...points[0]);
    for (const point of points.slice(1)) p.lineTo(...point);
  });
}

function stroke(ctx, color, width, draw) {
  ctx.beginPath();
  draw(ctx);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function line(ctx, color, width, ...points) {
  stroke(ctx, color, width, p => {
    p.moveTo(...points[0]);
    for (const point of points.slice(1)) p.lineTo(...point);
  });
}

function oval(ctx, color, x, y, rx, ry, angle = 0) {
  shape(ctx, color, p => p.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2));
}

function linear(ctx, x, y, toX, toY, stops) {
  const gradient = ctx.createLinearGradient(x, y, toX, toY);
  for (const [position, color] of stops) gradient.addColorStop(position, color);
  return gradient;
}

function radial(ctx, x, y, radius, stops) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  for (const [position, color] of stops) gradient.addColorStop(position, color);
  return gradient;
}

function grain(seed) {
  const value = Math.sin(seed * 91.713 + 39.11) * 43758.5453;
  return value - Math.floor(value);
}

function wallCourse(ctx, y, color, width) {
  stroke(ctx, color, width, p => {
    p.moveTo(-40, y - 59);
    p.bezierCurveTo(255, y + 24, 857, y + 42, 1240, y - 49);
  });
}

function paintRoom(ctx) {
  ctx.fillStyle = linear(ctx, 0, 0, 1150, 520, [[0, '#17272b'], [.46, '#435657'], [.71, '#3c4947'], [1, '#26292b']]);
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = radial(ctx, 621, 186, 415, [[0, '#9eb4ae60'], [.65, '#6e8b7c26'], [1, '#6e8b7c00']]);
  ctx.fillRect(0, 0, WIDTH, 485);

  for (let row = 0; row < 10; row++) {
    const y = row * 51 - 1;
    wallCourse(ctx, y + 3, '#8a97902d', 2);
    wallCourse(ctx, y, '#15282987', 3);
    for (let column = 0; column < 13; column++) {
      const seed = row * 19 + column;
      const x = column * 102 + (row % 2) * 54 + grain(seed) * 24 - 59;
      const bend = 74 * (1 - ((x - 608) / 660) ** 2) - 56;
      line(ctx, '#1a2c2a73', 2, [x, y + bend], [x + 4, y + bend + 24], [x - 2, y + bend + 52]);
      line(ctx, '#c2bcb01f', 1, [x + 5, y + bend + 7], [x + 8, y + bend + 22], [x + 2, y + bend + 43]);
    }
  }
  for (let i = 0; i < 460; i++) {
    const x = grain(i + 13) * WIDTH;
    const y = grain(i + 587) * 503;
    oval(ctx, i % 3 === 0 ? '#a9ad8a14' : '#142a281c', x, y, 3 + grain(i + 4) * 25, .5 + grain(i + 7) * 4, -.12);
  }

  shape(ctx, '#182324', p => {
    p.moveTo(0, 435);
    p.bezierCurveTo(255, 506, 882, 513, 1200, 426);
    p.lineTo(1200, 620);
    p.lineTo(0, 620);
  });
  shape(ctx, linear(ctx, 0, 455, 0, 620, [[0, '#4c4b42'], [.58, '#615347'], [1, '#352d2d']]), p => {
    p.moveTo(0, 448);
    p.bezierCurveTo(255, 516, 882, 523, 1200, 439);
    p.lineTo(1200, 620);
    p.lineTo(0, 620);
  });
  stroke(ctx, '#8a827069', 2, p => {
    p.moveTo(0, 447);
    p.bezierCurveTo(255, 516, 882, 523, 1200, 439);
  });
  for (let i = -9; i <= 9; i++) {
    const x = 620 + i * 66;
    const y = 499 - 61 * ((x - 620) / 620) ** 2;
    line(ctx, '#271f21ad', 3, [x, y], [610 + i * 124, 620]);
    line(ctx, '#b2916e52', 1, [x + 3, y + 1], [614 + i * 124, 620]);
  }
  for (let i = 0; i < 155; i++) {
    const x = grain(i + 218) * WIDTH;
    const y = 512 + grain(i + 874) * 110 - 33 * ((x - 620) / 620) ** 2;
    line(ctx, i % 2 ? '#362b2968' : '#ad89643d', 1, [x, y], [x + (x - 620) * .035, y + 3 + grain(i) * 12]);
  }

  shape(ctx, '#172628', p => {
    p.moveTo(0, 425);
    p.lineTo(0, 170);
    p.bezierCurveTo(25, 108, 82, 102, 104, 176);
    p.lineTo(104, 457);
  });
  shape(ctx, linear(ctx, 0, 180, 106, 220, [[0, '#292a29'], [1, '#424139']]), p => {
    p.moveTo(0, 425);
    p.lineTo(0, 184);
    p.bezierCurveTo(37, 123, 73, 130, 88, 184);
    p.lineTo(88, 454);
  });
  for (const x of [16, 39, 63]) line(ctx, '#1c2827', 2, [x, 156 + x * .15], [x - 2, 440]);
  oval(ctx, '#8c7952', 69, 330, 5, 8);
  oval(ctx, '#322e27', 69, 330, 2.7, 5);
  paintChart(ctx);
}

function paintChart(ctx) {
  ctx.save();
  ctx.translate(247, 219);
  ctx.rotate(-.105);
  ctx.fillStyle = '#121c1d66';
  ctx.fillRect(-65, -48, 139, 108);
  polygon(ctx, linear(ctx, -60, -50, 60, 55, [[0, '#9c8e6d'], [1, '#625e49']]), [-70, -53], [66, -55], [66, 48], [-58, 58], [-67, 47]);
  for (let x = -55; x < 64; x += 18) line(ctx, '#514c3c68', 1, [x, -50], [x + 5, 50]);
  for (let y = -41; y < 48; y += 14) line(ctx, '#514c3c68', 1, [-64, y], [63, y - 2]);
  polygon(ctx, '#575d4e', [-67, -51], [-34, -49], [-22, -28], [-44, -19], [-30, -8], [-19, -11], [2, 0], [-15, 13], [-6, 26], [-31, 36], [-48, 24], [-62, 37]);
  polygon(ctx, '#575d4e', [15, -25], [24, -33], [32, -25], [27, -21]);
  line(ctx, '#734b3b', 2, [-22, 24], [4, 18], [27, 5], [45, -11]);
  oval(ctx, '#bfa578', 46, -12, 3, 3);
  line(ctx, '#514c3d', 1, [48, 16], [48, 42]);
  line(ctx, '#514c3d', 1, [35, 29], [61, 29]);
  polygon(ctx, '#5c4c3d', [48, 18], [51, 29], [48, 40], [45, 29]);
  for (const x of [-54, 54]) oval(ctx, '#c4a477', x, -46, 2, 2);
  ctx.restore();
}

function paintWindow(ctx, time, signaling) {
  const x = 622;
  const y = 209;
  oval(ctx, '#1f2c2d', x + 2, y + 9, 161, 159);
  oval(ctx, linear(ctx, 480, 55, 751, 346, [[0, '#99937d'], [.4, '#515d55'], [.68, '#1d2e32'], [1, '#798075']]), x, y, 151, 151);
  oval(ctx, '#293a3b', x, y, 137, 137);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 126, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, 84, 0, 333, [[0, '#435863'], [.40, '#778d90'], [.51, '#b2aaa0'], [.59, '#4b6970'], [1, '#203941']]);
  ctx.fillRect(490, 78, 265, 265);
  for (let i = 0; i < 19; i++) {
    const cx = 479 + grain(i + 22) * 293;
    const cy = 90 + grain(i + 65) * 109;
    oval(ctx, i % 3 ? '#31465431' : '#c3aaa13b', cx, cy, 17 + grain(i) * 106, 3 + grain(i + 12) * 11, -.035);
  }

  polygon(ctx, '#526466', [487, 220], [513, 208], [546, 206], [580, 219], [600, 222], [487, 228]);
  line(ctx, '#d8c0a279', 1, [540, 225], [606, 223], [681, 224], [752, 220]);
  for (let i = 0; i < 87; i++) {
    const depth = grain(i + 91);
    const sx = 480 + grain(i + 71) * 280 + Math.sin(time * 1.3 + i) * 5 * depth;
    const sy = 226 + depth ** 1.5 * 130;
    line(ctx, i % 4 ? '#a8afaa66' : '#14303b99', .6 + depth * 1.5, [sx, sy], [sx + 5 + depth * grain(i + 7) * 52, sy - depth * 3]);
  }

  polygon(ctx, '#203638', [654, 229], [693, 227], [681, 235], [662, 235]);
  polygon(ctx, '#34484a', [676, 195], [676, 226], [654, 224]);
  polygon(ctx, '#5e6261', [679, 197], [689, 222], [679, 223]);
  line(ctx, '#2b3d3d', 1.5, [677, 193], [677, 228]);
  const pulse = .45 + .55 * Math.max(0, Math.sin(time * 5));
  if (signaling || pulse > .79) {
    oval(ctx, radial(ctx, 678, 218, 16, [[0, '#fcd583bf'], [1, '#fcd58300']]), 678, 218, 16, 16);
    oval(ctx, signaling ? '#ffe0a1' : '#dca466', 678, 218, 2.4, 2.4);
  }
  for (let i = 0; i < 62; i++) {
    const sx = 480 + grain(i + 319) * 287;
    const sy = 55 + (grain(i + 675) * 302 + time * (67 + grain(i) * 85)) % 302;
    const length = 7 + grain(i + 77) * 27;
    line(ctx, i % 3 ? '#dbe5d650' : '#d5ded22e', .65 + grain(i) * .7, [sx, sy], [sx - length * .44, sy + length]);
  }
  ctx.restore();
  stroke(ctx, '#a1977c83', 3, p => p.arc(x, y, 144, 3.57, 5.72));
  stroke(ctx, '#0e2229b0', 4, p => p.arc(x, y, 129, .07, 3.28));
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * Math.PI * 2;
    const bx = x + Math.cos(angle) * 142;
    const by = y + Math.sin(angle) * 142;
    oval(ctx, '#303a37', bx, by, 3.1, 3.1);
    oval(ctx, '#ada18287', bx - .6, by - .8, 1.2, 1);
  }
  shape(ctx, '#252e2c', p => {
    p.moveTo(480, 344);
    p.quadraticCurveTo(623, 361, 764, 343);
    p.lineTo(746, 360);
    p.quadraticCurveTo(623, 378, 487, 360);
  });
  stroke(ctx, '#aba18c69', 2, p => {
    p.moveTo(483, 345);
    p.quadraticCurveTo(618, 363, 759, 344);
  });
}

function paintTelescope(ctx) {
  oval(ctx, '#201e1c72', 515, 507, 87, 13);
  for (const [x, y] of [[452, 505], [512, 523], [567, 502]]) {
    line(ctx, '#1a2627', 10, [512, 363], [x, y]);
    line(ctx, '#7a6244', 3, [511, 368], [x - 1, y - 4]);
    oval(ctx, '#b18b56', x, y, 5, 3);
  }
  line(ctx, '#b38d53', 5, [512, 347], [512, 391]);
  oval(ctx, '#322c25', 512, 369, 13, 8);
  oval(ctx, '#a68350', 512, 367, 10, 5);
  ctx.save();
  ctx.translate(510, 342);
  ctx.rotate(-.43);
  const brass = linear(ctx, 0, -17, 0, 18, [[0, '#6a543a'], [.24, '#bc965f'], [.45, '#887349'], [.67, '#534731'], [1, '#302e25']]);
  polygon(ctx, '#352c25', [-65, -5], [-38, -9], [51, -18], [68, -17], [68, 16], [54, 18], [-38, 10], [-65, 6]);
  polygon(ctx, brass, [-64, -5], [-43, -7], [54, -16], [66, -15], [66, 15], [54, 16], [-43, 8], [-64, 5]);
  for (const [x, size] of [[-53, 9], [-24, 11], [47, 16], [65, 18]]) {
    ctx.fillStyle = brass;
    ctx.fillRect(x - 3, -size, 6, size * 2);
    line(ctx, '#d6b67f80', 1.5, [x - 3, -size], [x - 3, size]);
  }
  oval(ctx, '#2f4140', 66, 0, 4, 14);
  line(ctx, '#edc4848a', 1, [-28, -6], [45, -11]);
  ctx.restore();
}

function lampGlow(ctx, time) {
  const radius = 284 + Math.sin(time * 7) * 7 + Math.cos(time * 11) * 4;
  const glow = radial(ctx, 942, 310, radius, [[0, '#ffd18c93'], [.28, '#f6ad5d52'], [.57, '#dc934f26'], [1, '#dc934f00']]);
  ctx.fillStyle = glow;
  ctx.fillRect(610, 36, 590, 564);
  shape(ctx, linear(ctx, 945, 312, 794, 221, [[0, '#efb47329'], [1, '#eab16e05']]), p => {
    p.moveTo(942, 319);
    p.lineTo(778, 190);
    p.lineTo(896, 201);
    p.lineTo(948, 319);
  });
}

function paintDesk(ctx, state, time) {
  const lit = state.phase >= PHASE.LIGHT;
  oval(ctx, '#221e20a0', 959, 522, 148, 18);
  polygon(ctx, '#372d28', [861, 381], [874, 387], [857, 520], [847, 519]);
  polygon(ctx, '#352d29', [1057, 379], [1072, 374], [1073, 521], [1062, 525]);
  polygon(ctx, '#514036', [896, 397], [910, 394], [898, 511], [889, 512]);
  polygon(ctx, '#41332c', [1021, 395], [1034, 394], [1040, 502], [1031, 502]);
  line(ctx, '#876a496a', 2, [866, 397], [854, 516]);
  line(ctx, '#9c754c61', 2, [1063, 403], [1066, 518]);
  polygon(ctx, '#312a25', [853, 377], [1074, 375], [1065, 421], [864, 426]);
  polygon(ctx, linear(ctx, 855, 386, 1065, 421, [[0, '#4e3f33'], [.5, '#79543a'], [1, '#49382f']]), [868, 390], [1067, 387], [1060, 418], [874, 422]);
  polygon(ctx, '#2d2824', [896, 394], [1028, 391], [1025, 418], [898, 421]);
  polygon(ctx, '#67503c', [899, 396], [1025, 394], [1022, 415], [901, 418]);
  line(ctx, '#a97e51', 1, [904, 398], [1021, 396]);
  stroke(ctx, '#b18c60', 2, p => p.arc(963, 402, 7, 0, Math.PI));
  polygon(ctx, linear(ctx, 849, 354, 1074, 384, [[0, '#685447'], [.42, lit ? '#a7794e' : '#79624c'], [1, '#574538']]), [876, 350], [1043, 348], [1091, 376], [829, 380]);
  polygon(ctx, '#584131', [829, 380], [1091, 376], [1085, 387], [835, 390]);
  line(ctx, '#bc94675f', 2, [832, 380], [1086, 376]);
  for (let i = 0; i < 7; i++) {
    const y = 353 + i * 3;
    line(ctx, '#3e342d5c', 1, [881 - i * 6, y], [1040 + i * 5, y - 2]);
  }
  polygon(ctx, '#b7a180', [982, 355], [1032, 352], [1054, 366], [995, 372]);
  polygon(ctx, '#c3aa82', [986, 354], [1030, 350], [1051, 364], [993, 370]);
  for (let i = 0; i < 4; i++) line(ctx, '#665846', 1, [998 + i * 2, 356 + i * 3], [1031 + i * 2, 353 + i * 3]);
  line(ctx, '#343b37', 2, [1008, 366], [1038, 346]);

  oval(ctx, '#30261e83', 944, 367, 35, 7);
  oval(ctx, '#4b392a', 943, 361, 27, 8);
  oval(ctx, lit ? '#c59959' : '#98784f', 943, 357, 25, 7);
  oval(ctx, '#4c392a', 943, 354, 15, 6);
  const glass = linear(ctx, 924, 294, 961, 336, [[0, '#96a9a252'], [.4, '#607d7b39'], [.68, lit ? '#d68e5a48' : '#344c4780'], [1, '#9fa59830']]);
  shape(ctx, glass, p => {
    p.moveTo(937, 279);
    p.lineTo(949, 279);
    p.bezierCurveTo(945, 306, 970, 320, 958, 343);
    p.quadraticCurveTo(942, 353, 928, 343);
    p.bezierCurveTo(916, 320, 941, 305, 937, 279);
  });
  stroke(ctx, '#b7b59c90', 1.2, p => {
    p.moveTo(937, 280);
    p.bezierCurveTo(942, 303, 919, 322, 928, 341);
  });
  stroke(ctx, '#b7b59c5b', 1.2, p => {
    p.moveTo(950, 281);
    p.bezierCurveTo(944, 303, 968, 322, 959, 341);
  });
  oval(ctx, '#65523e', 943, 279, 9, 2);
  line(ctx, '#473527', 3, [942, 345], [943, 335]);
  if (lit) {
    oval(ctx, radial(ctx, 943, 328, 39, [[0, '#ffe5aab3'], [.4, '#ff9b5358'], [1, '#ff9b5300']]), 943, 328, 39, 39);
    const bend = Math.sin(time * 9) * 3;
    shape(ctx, '#f6a351', p => {
      p.moveTo(943, 343);
      p.bezierCurveTo(929, 335, 945 + bend, 329, 943 + bend, 309);
      p.bezierCurveTo(962, 330, 951, 340, 943, 343);
    });
    shape(ctx, '#fff1ba', p => {
      p.moveTo(943, 342);
      p.quadraticCurveTo(936, 337, 945 + bend, 323);
      p.quadraticCurveTo(951, 336, 943, 342);
    });
  }
  oval(ctx, '#af8a54', 943, 347, 15, 4);
  if (lit && !state.inventory.key) oval(ctx, '#ffe1a0', 959, 359, 3, 1.8);
}

function paintChest(ctx, open, lit) {
  oval(ctx, '#241d1ec0', 810, 565, 114, 20);
  polygon(ctx, '#3a3029', [896, 494], [915, 484], [912, 543], [894, 555]);
  polygon(ctx, linear(ctx, 722, 486, 737, 563, [[0, lit ? '#78553b' : '#55483a'], [.62, '#594232'], [1, '#3b2d2a']]), [719, 493], [897, 493], [894, 555], [731, 560]);
  for (let i = 0; i < 5; i++) {
    const y = 505 + i * 10;
    line(ctx, '#322a238b', 1.5, [724, y + 3], [892, y]);
    line(ctx, '#bd87575e', 1, [733, y + 6], [890, y + 2]);
  }
  if (open) {
    shape(ctx, '#4e392e', p => {
      p.moveTo(724, 486);
      p.lineTo(714, 443);
      p.quadraticCurveTo(787, 415, 896, 432);
      p.lineTo(912, 480);
    });
    polygon(ctx, '#271f20', [727, 481], [717, 447], [889, 437], [907, 479]);
    polygon(ctx, '#322621', [719, 493], [739, 479], [907, 477], [897, 500]);
    polygon(ctx, '#8a6344', [722, 497], [896, 502], [910, 480], [913, 485], [896, 507], [722, 503]);
    oval(ctx, radial(ctx, 812, 482, 51, [[0, '#ffd79a60'], [1, '#ffd79a00']]), 812, 482, 51, 36);
    polygon(ctx, '#e4c9a1', [781, 481], [829, 469], [847, 488], [800, 499]);
    line(ctx, '#987856', 1, [781, 482], [819, 486], [829, 470]);
    oval(ctx, '#973f36', 819, 486, 5, 3);
  } else {
    shape(ctx, linear(ctx, 716, 456, 717, 501, [[0, lit ? '#946a46' : '#786049'], [.55, '#6c5037'], [1, '#453627']]), p => {
      p.moveTo(719, 497);
      p.lineTo(720, 476);
      p.quadraticCurveTo(724, 455, 753, 452);
      p.lineTo(890, 450);
      p.quadraticCurveTo(909, 453, 915, 484);
      p.lineTo(897, 501);
    });
    line(ctx, '#b58b5b9c', 2, [725, 475], [898, 468]);
    line(ctx, '#2e2b24', 3, [721, 497], [896, 500], [915, 484]);
  }
  for (const x of [744, 872]) {
    const top = open ? 509 : 469;
    polygon(ctx, '#564d3a', [x, top], [x + 12, top - 1], [x + 11, 556], [x + 1, 556]);
    line(ctx, '#b1915e75', 1.5, [x + 1, top], [x + 2, 554]);
    for (const y of [515, 546]) oval(ctx, '#ab8b56', x + 6, y, 2, 2);
  }
  shape(ctx, '#a5804e', p => {
    p.roundRect(790, 500, 43, 28, 4);
  });
  for (let i = 0; i < 3; i++) oval(ctx, '#4c4130', 799 + i * 12, 507, 4, 4.5);
  oval(ctx, '#332a22', 812, 520, 3, 3);
  line(ctx, '#332a22', 1.7, [812, 520], [812, 524]);
}

function paintMara(ctx, time) {
  ctx.save();
  ctx.translate(312, 522);
  oval(ctx, '#221f216f', -2, 4, 71, 12);
  polygon(ctx, '#242728', [-23, -68], [-1, -66], [-7, -14], [-6, 0], [-14, 4], [-36, 3], [-39, 0], [-24, -12]);
  polygon(ctx, '#302a27', [0, -66], [19, -63], [19, -15], [34, -4], [32, 1], [14, 3], [5, 0], [3, -15]);
  line(ctx, '#9a755b65', 2, [20, -12], [28, -6]);
  const coat = linear(ctx, -40, -130, 25, -50, [[0, '#4f6361'], [.47, '#314a4e'], [1, '#1b3039']]);
  shape(ctx, coat, p => {
    p.moveTo(-15, -144);
    p.bezierCurveTo(-36, -138, -35, -113, -34, -95);
    p.lineTo(-42, -60);
    p.quadraticCurveTo(-10, -47, 25, -62);
    p.lineTo(19, -101);
    p.quadraticCurveTo(27, -128, 12, -142);
  });
  stroke(ctx, '#9ba49880', 2, p => {
    p.moveTo(-19, -141);
    p.bezierCurveTo(-34, -132, -33, -111, -34, -96);
    p.lineTo(-41, -63);
  });
  line(ctx, '#78908359', 2, [12, -123], [10, -87], [14, -62]);
  for (const y of [-107, -92, -77]) oval(ctx, '#ad9e7a', 8, y, 2, 2);
  shape(ctx, '#415b5d', p => {
    p.moveTo(11, -130);
    p.quadraticCurveTo(23, -138, 27, -119);
    p.lineTo(35, -89);
    p.lineTo(26, -83);
    p.quadraticCurveTo(15, -104, 11, -130);
  });
  oval(ctx, '#ba9a80', 31, -82, 4, 6, -.35);
  shape(ctx, '#9c7650', p => {
    p.moveTo(16, -139);
    p.quadraticCurveTo(7, -104, -26, -85);
    p.lineTo(-31, -89);
    p.quadraticCurveTo(3, -113, 12, -142);
  });
  shape(ctx, '#695143', p => {
    p.moveTo(-42, -94);
    p.lineTo(-17, -91);
    p.lineTo(-15, -66);
    p.quadraticCurveTo(-27, -57, -47, -67);
    p.lineTo(-48, -83);
  });
  shape(ctx, '#9b7652', p => {
    p.moveTo(-42, -95);
    p.quadraticCurveTo(-28, -92, -15, -92);
    p.lineTo(-19, -78);
    p.quadraticCurveTo(-37, -73, -48, -83);
  });
  oval(ctx, '#d1ab68', -30, -79, 2.8, 2.1);
  const drift = Math.sin(time * 2.7) * 3;
  shape(ctx, '#a94c42', p => {
    p.moveTo(-16, -145);
    p.quadraticCurveTo(-48, -144 + drift, -66, -123 + drift);
    p.lineTo(-58, -116 + drift);
    p.quadraticCurveTo(-37, -130 + drift, -12, -131);
  });
  shape(ctx, '#d1725b', p => {
    p.moveTo(-22, -145);
    p.quadraticCurveTo(-6, -149, 14, -142);
    p.lineTo(15, -134);
    p.quadraticCurveTo(-1, -127, -24, -135);
  });
  line(ctx, '#f3a378a1', 1.5, [-21, -144], [-4, -144], [12, -140]);
  shape(ctx, linear(ctx, -14, -182, 20, -151, [[0, '#8f6456'], [1, '#e1bc96']]), p => {
    p.moveTo(-10, -183);
    p.quadraticCurveTo(17, -187, 18, -166);
    p.lineTo(24, -159);
    p.lineTo(18, -155);
    p.quadraticCurveTo(17, -145, 10, -144);
    p.lineTo(-9, -147);
    p.quadraticCurveTo(-19, -166, -10, -183);
  });
  shape(ctx, '#2d292a', p => {
    p.moveTo(18, -174);
    p.quadraticCurveTo(10, -193, -6, -191);
    p.bezierCurveTo(-24, -191, -35, -178, -30, -157);
    p.lineTo(-35, -145);
    p.quadraticCurveTo(-19, -146, -15, -155);
    p.lineTo(-7, -164);
    p.quadraticCurveTo(8, -164, 18, -174);
  });
  stroke(ctx, '#ad79647b', 2, p => {
    p.moveTo(-30, -169);
    p.quadraticCurveTo(-19, -193, 4, -186);
  });
  oval(ctx, '#48332e', 14, -164, 2.1, 1.4);
  oval(ctx, '#e1ad7d', -8, -151, 2, 2.5);
  ctx.restore();
}

function paintTomas(ctx, state, time) {
  if (state.phase === PHASE.END) {
    for (let i = 0; i < 17; i++) {
      const x = 1012 + grain(i + 102) * 107;
      const y = 238 + grain(i + 159) * 142;
      oval(ctx, '#e9e0bc46', x, y + Math.sin(time + i) * 4, 1.1, 1.1);
    }
    return;
  }
  const visible = state.metTomas;
  ctx.save();
  ctx.translate(1060, 359 + Math.sin(time * 1.7) * 3);
  ctx.globalAlpha = visible ? .91 : .24;
  oval(ctx, radial(ctx, 0, -61, 96, [[0, '#adc8bd47'], [1, '#adc8bd00']]), 0, -61, 96, 96);
  const cloth = linear(ctx, 0, -86, 0, 37, [[0, '#b1c4b9'], [.41, '#879f99'], [1, '#9cb7af00']]);
  shape(ctx, cloth, p => {
    p.moveTo(-14, -82);
    p.bezierCurveTo(-38, -77, -49, -44, -45, -21);
    p.quadraticCurveTo(-36, 1, -51, 22);
    p.quadraticCurveTo(-7, -4, 9, 27);
    p.quadraticCurveTo(6, 3, 38, 14);
    p.quadraticCurveTo(43, -43, 24, -72);
    p.quadraticCurveTo(17, -82, 10, -84);
  });
  polygon(ctx, '#536e6d9e', [-18, -71], [0, -56], [-8, -19], [3, -26], [14, -63], [13, -76], [20, -57], [11, -38], [10, -17], [-11, -7], [-15, -52]);
  stroke(ctx, '#e0e0c69e', 2, p => {
    p.moveTo(-21, -76);
    p.bezierCurveTo(-38, -71, -42, -49, -43, -33);
  });
  shape(ctx, '#becbc0', p => {
    p.moveTo(-22, -115);
    p.quadraticCurveTo(-12, -133, 10, -119);
    p.quadraticCurveTo(23, -106, 14, -91);
    p.quadraticCurveTo(-1, -72, -16, -88);
    p.lineTo(-22, -97);
    p.lineTo(-30, -98);
  });
  shape(ctx, '#e1ded0', p => {
    p.moveTo(-25, -99);
    p.quadraticCurveTo(-20, -95, -10, -100);
    p.quadraticCurveTo(-5, -84, 13, -97);
    p.quadraticCurveTo(11, -86, 4, -80);
    p.quadraticCurveTo(-19, -77, -25, -99);
  });
  line(ctx, '#7d928a', 1.5, [-19, -102], [-13, -102]);
  shape(ctx, '#567475', p => {
    p.moveTo(-29, -114);
    p.quadraticCurveTo(-20, -119, -20, -127);
    p.quadraticCurveTo(-4, -142, 17, -125);
    p.lineTo(20, -114);
    p.quadraticCurveTo(-10, -118, -32, -109);
  });
  line(ctx, '#bacbc2', 1.5, [-24, -116], [-5, -119], [17, -116]);
  ctx.restore();
}

function paintHotspots(ctx, state, focus, time) {
  for (const target of TARGETS) {
    if (state.phase === PHASE.END && (target.id === 'drawer' || target.id === 'tomas')) continue;
    const active = target.id === focus;
    const primary = target.id !== 'drawer' && target.id !== 'tomas';
    const [x, y] = target.pin;
    const pulse = .50 + Math.sin(time * 3.15 + target.x) * .17;
    ctx.save();
    if (active || primary) {
      ctx.globalAlpha = active ? .94 : pulse;
      ctx.strokeStyle = active ? '#ffdda0' : '#d5ac73';
      ctx.lineWidth = active ? 1.8 : 1.2;
      for (let segment = 0; segment < 4; segment++) {
        const start = segment * Math.PI / 2 + .17;
        ctx.beginPath();
        ctx.ellipse(target.x, target.y, target.rx, target.ry, 0, start, start + (active ? 1.23 : .49));
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    oval(ctx, radial(ctx, x, y, 19, [[0, '#ffd49865'], [1, '#ffd49800']]), x, y, 19, 19);
    polygon(ctx, '#433c34', [x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]);
    polygon(ctx, active ? '#ffe1a8' : '#dcb582', [x, y - 5], [x + 5, y], [x, y + 5], [x - 5, y]);
    if (active) {
      const label = targetName(target, state);
      ctx.font = 'bold 13px system-ui';
      const width = ctx.measureText(label).width + 24;
      const left = Math.max(12, Math.min(WIDTH - 12 - width, x - width / 2));
      const top = y - 43;
      shape(ctx, '#171d1cff', p => p.roundRect(left, top, width, 27, 3));
      stroke(ctx, '#caab738c', 1, p => p.roundRect(left, top, width, 27, 3));
      ctx.fillStyle = '#ffe8bf';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, left + 12, top + 14);
    }
    ctx.restore();
  }
}

export function paint(ctx, state, focus, time) {
  paintRoom(ctx);
  paintWindow(ctx, time, state.phase >= PHASE.SIGNAL);
  paintTelescope(ctx);
  const lit = state.phase >= PHASE.LIGHT;
  if (lit) lampGlow(ctx, time);
  paintTomas(ctx, state, time);
  paintDesk(ctx, state, time);
  paintChest(ctx, state.phase >= PHASE.CHEST, lit);
  paintMara(ctx, time);

  const vignette = radial(ctx, 612, 288, 691, [[0, '#12191b00'], [.57, '#12191b00'], [1, '#111317a0']]);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  if (lit) {
    ctx.save();
    ctx.translate(834, 255);
    ctx.rotate(-.08);
    ctx.font = '32px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffdf9dd5';
    ctx.shadowColor = '#fbb36a';
    ctx.shadowBlur = 14;
    ctx.fillText(CODE, 0, 0);
    ctx.restore();
  }
  paintHotspots(ctx, state, focus, time);
}
