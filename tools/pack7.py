#!/usr/bin/env python3
"""Pack 7 (pixel art workshop and chapel) turned into smooth cartoon furniture: python3 -I tools/pack7.py <folder of the unpacked zips>"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
A0 = sys.argv[1:]; sys.argv[1:] = ["", "", ""]; import pack as P
from smooth import smooth
D = A0[0]; G = D + '/x_craftpix-net-692491-free-glassblowers-workshop-top-down-pixel-art-asset/PNG/'; C = D + '/x_craftpix-net-477438-free-chapel-pixel-art-top-down-asset-pack/PNG/'
g, c, w, cw = (Image.open(f).convert('RGBA') for f in (G + 'Interior_objects.png', C + 'Interior_objects.png', G + 'Walls_interior.png', C + 'Walls_Interior.png'))
# name: (sheet, box, outline)
L = {'shelf1': (g, (13, 131, 47, 182), 3), 'shelf2': (g, (65, 131, 99, 182), 3), 'shelf0': (g, (13, 195, 47, 246), 3), 'coal': (g, (183, 402, 203, 428), 3), 'coalcart': (g, (139, 397, 172, 427), 3), 'logs': (g, (167, 201, 206, 243), 3),
     'cloth1': (g, (9, 331, 59, 372), 3), 'cloth2': (g, (69, 321, 103, 369), 3), 'cloth3': (g, (178, 313, 202, 346), 3), 'glass': (g, (115, 262, 173, 305), 3), 'chest1': (g, (8, 434, 25, 459), 3), 'chest2': (g, (72, 434, 89, 459), 3), 'chest3': (g, (97, 436, 111, 457), 3),
     'table1': (g, (4, 478, 53, 499), 3), 'table2': (g, (130, 477, 158, 506), 3), 'table3': (g, (71, 496, 121, 525), 3), 'table4': (g, (165, 467, 187, 490), 3), 'table5': (g, (165, 504, 187, 522), 3), 'vase1': (g, (102, 528, 122, 559), 3), 'vase2': (g, (71, 529, 89, 559), 3),
     'jar1': (g, (7, 567, 24, 584), 3), 'jar2': (g, (40, 566, 54, 584), 3), 'jar3': (g, (103, 567, 121, 583), 3), 'jar4': (g, (49, 598, 64, 618), 3), 'jar5': (g, (7, 599, 24, 616), 3), 'jar6': (g, (34, 599, 47, 616), 3),
     'statue': (c, (35, 4, 63, 75), 3), 'dragon': (c, (79, 5, 121, 76), 3), 'pew': (c, (140, 6, 187, 20), 3), 'flower': (c, (40, 84, 58, 118), 3), 'altar': (c, (262, 100, 297, 122), 3),
     'forge': (Image.open(G + 'Forge.png').convert('RGBA'), (0, 0, 64, 96), 3), 'candle': (Image.open(C + 'Animation/Candelabra.png').convert('RGBA'), (0, 0, 32, 32), 3),
     'wall': (w, (28, 128, 212, 172), 0), 'pane': (cw, (108, 347, 148, 386), 0), 'flagr': (cw, (69, 403, 80, 442), 0)}
if __name__ == '__main__':
    ims = [smooth(s.crop(b), 4, line=l, merge=22 if k == 'wall' else 16) for k, (s, b, l) in L.items()]
    o, pos = P.pack(ims, 1000); o.save(P.OUT + 'props3.webp', quality=90, method=4); A = json.load(open(P.OUT + 'art.json')); A['props'].update({'i_' + k: [*p, *i.size, 3] for k, p, i in zip(L, pos, ims)}); json.dump(A, open(P.OUT + 'art.json', 'w'), separators=(',', ':'))
    print(o.size, {k: i.size for k, i in zip(L, ims)}); b = Image.new('RGB', o.size, (110, 90, 80)); b.paste(o, (0, 0), o); b.save(A0[1])
