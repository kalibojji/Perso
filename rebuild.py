import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import importlib,build;importlib.reload(build)
w=os.path.join(os.path.dirname(os.path.abspath(__file__)),'sources')+os.sep
R=lambda f:open(w+f).read()
P={
'cap.html':('Cap et valeurs',('#4f55d6','#2c2f8f','#e6e7fb','#f2f2f7','#fbfbfe','#e2e3ef','rgb(44 47 143/28%)'),lambda:R('cap.js'),'--accent:#9ea2ff;--accent-soft:#252650;--bg:#121320;--glow:#181a2b;--line:#2c2e45'),
'famille.html':('Famille et maison',('#d07a22','#9a4f0c','#fcebd9','#f7f2ec','#fdfaf6','#ecdfd1','rgb(154 79 12/26%)'),lambda:R('famille.js'),'--accent:#f4a95c;--accent-soft:#3b2814;--bg:#17130f;--glow:#1e1913;--line:#3a2e22'),
'deutsch.html':('Deutsch',('#c8352b','#7d1a14','#fbe3e1','#f6f1f0','#fdfafa','#ecdcda','rgb(125 26 20/26%)'),lambda:R('de_course.js')+R('deutsch.js'),'--accent:#ff8a80;--accent-soft:#401c1a;--bg:#171111;--glow:#1e1616;--line:#3a2726'),
'foi.html':('Foi au quotidien',('#12806a','#0a4a3d','#dcf1ec','#f0f4f2','#fafdfc','#dbe7e3','rgb(10 74 61/28%)'),lambda:R('sur.js')+R('foi_data.js')+R('foi_extra.js')+R('foi_main.js'),'--accent:#5fd4b8;--accent-soft:#163a33;--bg:#0f1715;--glow:#141f1c;--line:#24352f'),
'carriere.html':('Carrière',('#2f6f9f','#173e5c','#dceaf4','#eff3f6','#fafcfd','#dbe4eb','rgb(23 62 92/28%)'),lambda:R('carriere.js'),'--accent:#7fb6e3;--accent-soft:#16283a;--bg:#0f1418;--glow:#141b21;--line:#24323d'),
'sante.html':('Santé et énergie',('#0e9aa7','#075a63','#d9f2f4','#eef5f6','#fafdfd','#d7e8ea','rgb(7 90 99/28%)'),lambda:R('sante_pg.js')+R('sante.js'),'--accent:#5fd0da;--accent-soft:#123539;--bg:#0e1617;--glow:#131e20;--line:#223537'),
'projets.html':('Projets de vie',('#8a5a2b','#4f3014','#f3e6d8','#f5f1ec','#fcfaf7','#e7ddd2','rgb(79 48 20/28%)'),lambda:R('projets.js'),'--accent:#e0b07a;--accent-soft:#33251a;--bg:#15110d;--glow:#1c1712;--line:#362b20'),
'ecoute.html':('Écoute',('#6b46c1','#3b2477','#ebe3fb','#f3f1f8','#fbfaff','#e2ddef','rgb(59 36 119/28%)'),lambda:R('ecoute_data.js')+R('de_th.js')+R('dlg.js')+R('ecoute_main.js'),'--accent:#b49bf5;--accent-soft:#2a2045;--bg:#121019;--glow:#18151f;--line:#2d2840'),
'quiz.html':('Quiz du jour',('#d6336c','#8a1c45','#fbe2ec','#f7f0f3','#fdf9fb','#eedbe3','rgb(138 28 69/28%)'),lambda:R('quiz_data.js')+R('de_th.js')+R('quiz_q.js')+R('quiz_main.js'),'--accent:#ff8fb8;--accent-soft:#3f1c2a;--bg:#170f13;--glow:#1e1419;--line:#3a2630'),
'arene.html':('Arène',('#1f2937','#0b0f17','#e4e7ec','#f1f2f4','#fafafb','#dfe2e7','rgb(11 15 23/30%)'),lambda:R('arene2.js')+R('arene.js')+R('ch/eng_web.js')+R('ch/pz.js')+R('arene4.js')+R('arene3.js'),'--accent:#f5c542;--accent-soft:#2e2a17;--bg:#0e0f12;--glow:#14161a;--line:#2a2d34'),
'finance.html':('Liberté financière',('#1f7a4d','#0d4429','#dcefe4','#eff4f1','#fafdfb','#d9e7df','rgb(13 68 41/28%)'),lambda:R('fin_skills.js')+R('finance.js')+R('fin_extra.js'),'--accent:#6fd39b;--accent-soft:#16301f;--bg:#0e1511;--glow:#131c16;--line:#223429'),
'histoires.html':('Histoires',('#9a6b12','#5a3d05','#f6ecd6','#f6f2ea','#fdfbf6','#e9e0cc','rgb(90 61 5/28%)'),lambda:R('hist_data.js')+R('hist_main.js'),'--accent:#e8b75a;--accent-soft:#33280f;--bg:#15120b;--glow:#1c1810;--line:#372e1a'),
'conversation.html':('Conversation',('#0f766e','#064e48','#d6f0ed','#eef5f4','#fafdfc','#d5e6e3','rgb(6 78 72/28%)'),lambda:R('conv.js'),'--accent:#5fd3c4;--accent-soft:#12332f;--bg:#0e1615;--glow:#131d1c;--line:#223633'),
'offre.html':('Offres',('#6d28d9','#3b0f86','#ede5fb','#f4f1fa','#fbfaff','#e2dbf0','rgb(59 15 134/26%)'),lambda:R('offre.js'),'--accent:#b9a2f0;--accent-soft:#2a2140;--bg:#110f17;--glow:#16131d;--line:#2a2535'),
'chantier.html':('Chantier',('#475569','#1e293b','#e2e8f0','#f1f3f6','#fafbfc','#dde2e8','rgb(30 41 59/28%)'),lambda:R('chantier.js'),'--accent:#9fb4cf;--accent-soft:#222c3a;--bg:#0f1216;--glow:#14181d;--line:#262d37'),
'panne.html':('Simulateur de panne',('#e07a1f','#8f4307','#fbe9d8','#f6f1ec','#fdfaf6','#ecdfd2','rgb(143 67 7/28%)'),lambda:R('panne.js'),'--accent:#f6a55c;--accent-soft:#3a2614;--bg:#16110d;--glow:#1d1712;--line:#382b20')}
only=sys.argv[1:] or list(P)
for f in only:
    t,th,js,dk=P[f];build.build(f,t,th,js(),dk)
