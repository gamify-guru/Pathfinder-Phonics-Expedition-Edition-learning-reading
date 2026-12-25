/* Original, controlled practice texts for Pathfinder Phonics. */
(function(g){
const choice=(q,opts,answer,why)=>({type:'choice',q,opts,answer,why});
const tf=(q,answer,why)=>({type:'tf',q,opts:['True','False'],answer:answer?'True':'False',why});
const short=(q,answers,why)=>({type:'short',q,answers,why});
const word=(w,segments,rule)=>({w,segments,rule});
const t=(id,title,focus,sentences,targets,sight,qs)=>({id,title,focus,sentences,targets,sight,qs});
const data={
'explorers-backpack':[
t('steps','The Red Bag','Закрытые и открытые слоги',[
'Sam has a red bag.','A cat sits on a mat.','He can get a map.','We can go.','Sam and the cat go.'
],[
word('sam',['a'],'closed'),word('red',['e'],'closed'),word('bag',['a'],'closed'),word('cat',['a'],'closed'),word('sits',['i'],'closed'),word('mat',['a'],'closed'),word('can',['a'],'closed'),word('get',['e'],'closed'),word('map',['a'],'closed'),word('he',['e'],'open'),word('we',['e'],'open'),word('go',['o'],'open')
],['a','has','the','and'],[
choice('What colour is the bag?',['Blue','Red','Green'],'Red','Sam has a red bag.'),tf('The cat sits on a mat.',true,'A cat sits on a mat.'),choice('What can Sam get?',['A hat','A cup','A map'],'A map','He can get a map.')
]),
t('mission','The Fox by the Lake','R-controlled & magic E',[
'The boy rides his bike.','He has a map and a rope.','A bird sits by a car.','The boy stops at a lake.','A fox is in a cave.','The boy has a rope.','The fox is safe at last.'
],[
word('rides',['i','e'],'magic e'),word('bike',['i','e'],'magic e'),word('rope',['o','e'],'magic e'),word('bird',['ir'],'R-controlled'),word('car',['ar'],'R-controlled'),word('lake',['a','e'],'magic e'),word('cave',['a','e'],'magic e'),word('safe',['a','e'],'magic e')
],['the','boy','his','by','at','last'],[
choice('What is the boy riding?',['A boat','A bike','A bus'],'A bike','The boy rides his bike.'),tf('The fox is in a cave.',true,'A fox is in a cave.'),short('What does the boy have to help the fox?',['rope','a rope','the rope'],'The boy has a rope.')
])
],
'forest-fairies':[
t('steps','Bees in the Tree','EE, EA, AI, AY',[
'We see a green tree.','Three bees sit on a leaf.','It is a wet day.','We see rain.','The bees stay in the tree.'
],[
word('see',['ee'],'EE'),word('green',['ee'],'EE'),word('tree',['ee'],'EE'),word('three',['ee'],'EE'),word('bees',['ee'],'EE'),word('leaf',['ea'],'EA'),word('day',['ay'],'AY'),word('rain',['ai'],'AI'),word('stay',['ay'],'AY')
],['we','the','it','is'],[
choice('What colour is the tree?',['Green','Red','Blue'],'Green','We see a green tree.'),tf('It is a dry day.',false,'It is a wet day.'),choice('Where do the bees stay?',['In a boat','In a bag','In the tree'],'In the tree','The bees stay in the tree.')
]),
t('mission','The Fairy and the Coin','OA, OO, OU, OI + повторение EE/EA',[
'A fairy sits in a small boat.','The boat floats on a pond.','A cloud hides the moon.','A boy sees a coin on a leaf.','He hears a loud sound.','The fairy points to the coin.','The boy looks at the coin.','The boy puts the coin in a bag.'
],[
word('boat',['oa'],'OA'),word('floats',['oa'],'OA'),word('cloud',['ou'],'OU'),word('moon',['oo'],'OO /uː/'),word('looks',['oo'],'OO /ʊ/'),word('coin',['oi'],'OI'),word('sees',['ee'],'EE'),word('leaf',['ea'],'EA'),word('loud',['ou'],'OU'),word('sound',['ou'],'OU'),word('points',['oi'],'OI')
],['fairy','the','boy','he','hears'],[
choice('Where is the fairy at first?',['In a tree','In a boat','In a cave'],'In a boat','A fairy sits in a small boat.'),tf('The cloud hides the sun.',false,'A cloud hides the moon.'),short('What does the boy put in his bag?',['coin','a coin','the coin'],'The boy puts the coin in a bag.')
])
],
'dragon-gorge':[
t('steps','A Chick and a Duck','CH, SH, TH, CK, TCH',[
'A chick sits on a ship.','A thin fish is in a tank.','A duck is on a rock.','The chick can catch a fish.','The duck can swim.'
],[
word('chick',['ch','ck'],'CH / CK'),word('ship',['sh'],'SH'),word('fish',['sh'],'SH'),word('thin',['th'],'TH'),word('duck',['ck'],'CK'),word('rock',['ck'],'CK'),word('the',['th'],'TH'),word('catch',['tch'],'TCH')
],['a','is','the','on'],[
choice('Where does the chick sit?',['On a ship','On a rock','On a mat'],'On a ship','A chick sits on a ship.'),tf('The duck is on a rock.',true,'A duck is on a rock.'),choice('What can the chick catch?',['A ring','A fish','A cat'],'A fish','The chick can catch a fish.')
]),
t('mission','The King’s Photo','NG, PH, QU + повторение CH/SH/CK/TH',[
'A king has a photo of a ship.','He puts the photo on a rock.','A dragon sees a quick chick.','The chick has a ring.','It jumps on the ship.','The dragon hears a song.','He brings the photo to the king.'
],[
word('king',['ng'],'NG'),word('photo',['ph'],'PH'),word('ship',['sh'],'SH'),word('rock',['ck'],'CK'),word('quick',['qu','ck'],'QU / CK'),word('chick',['ch','ck'],'CH / CK'),word('ring',['ng'],'NG'),word('song',['ng'],'NG'),word('brings',['ng'],'NG'),word('the',['th'],'TH')
],['dragon','photo','he','it','to'],[
choice('What does the king have?',['A photo','A rope','A cup'],'A photo','A king has a photo of a ship.'),tf('The chick has a coin.',false,'The chick has a ring.'),short('What does the dragon bring to the king?',['photo','a photo','the photo'],'He brings the photo to the king.')
])
],
'sleeping-giants':[
t('steps','The Lamb on the Hill','Silent K, W, B · WHO',[
'A lamb is on a hill.','The lamb has a hurt knee.','The boy wraps the knee.','He writes a note.','Who can help?'
],[
word('lamb',['mb'],'silent B'),word('knee',['kn'],'silent K'),word('wraps',['wr'],'silent W'),word('writes',['wr'],'silent W'),word('who',['wh'],'silent W in WHO')
],['the','boy','he','who','hurt'],[
choice('Where is the lamb?',['By a boat','On a hill','In a cave'],'On a hill','A lamb is on a hill.'),tf('The lamb has a hurt knee.',true,'The lamb has a hurt knee.'),choice('What does the boy write?',['A song','A map','A note'],'A note','He writes a note.')
]),
t('mission','Wake the Giant','KN, WR, MB, WH · whistle',[
'The boy climbs a hill.','He knocks on a big door.','A giant has a knife.','The boy wraps a rope.','He writes a note for the giant.','He blows a whistle.','The giant wakes up.','The giant gives the boy a comb.'
],[
word('climbs',['mb'],'silent B'),word('knocks',['kn'],'silent K'),word('knife',['kn'],'silent K'),word('wraps',['wr'],'silent W'),word('writes',['wr'],'silent W'),word('whistle',['wh','t'],'WH; silent T'),word('comb',['mb'],'silent B')
],['the','boy','giant','gives','he'],[
choice('What does the boy knock on?',['A big door','A tree','A rock'],'A big door','He knocks on a big door.'),tf('The giant wakes up.',true,'The giant wakes up.'),short('What does the giant give the boy?',['comb','a comb','the comb'],'The giant gives the boy a comb.')
])
],
'goblin-tricks':[
t('steps','The Cat and the Gem','Hard C/G & soft G',[
'A cat sits by a cup.','A goat is on a rock.','A giant has a gem.','The cat sees the gem.','The giant puts it in a bag.'
],[
word('cat',['c'],'hard C'),word('cup',['c'],'hard C'),word('goat',['g'],'hard G'),word('rock',['ck'],'/k/'),word('giant',['g'],'soft G'),word('gem',['g'],'soft G'),word('bag',['g'],'hard G')
],['the','by','giant','it'],[
choice('Who has a gem?',['The goat','The cat','The giant'],'The giant','A giant has a gem.'),tf('The cat sits by a cup.',true,'A cat sits by a cup.'),choice('Where does the giant put the gem?',['In a bag','In a cup','On a rock'],'In a bag','The giant puts it in a bag.')
]),
t('mission','The Goblin in the City','Soft & hard C/G · C before I/E, G before E/I',[
'A gentle giant walks into a city.','He has a gold coin and a red gem.','A goblin wants the gem.','The giant puts the gem in a cup.','A cat sits by the cup.','The goblin has a nice voice.','The goblin drops his coin.','The giant takes the gem home.'
],[
word('gentle',['g'],'soft G'),word('giant',['g'],'soft G'),word('city',['c'],'soft C'),word('gold',['g'],'hard G'),word('coin',['c'],'hard C'),word('gem',['g'],'soft G'),word('goblin',['g'],'hard G'),word('nice',['c'],'soft C'),word('voice',['c'],'soft C'),word('cup',['c'],'hard C'),word('cat',['c'],'hard C')
],['gentle','giant','goblin','the','his','wants'],[
choice('Who wants the gem?',['A fairy','A goblin','A dragon'],'A goblin','A goblin wants the gem.'),tf('The goblin drops a cup.',false,'The goblin drops his coin.'),short('What does the giant take home?',['gem','a gem','the gem'],'The giant takes the gem home.')
])
]};
if(typeof module!=='undefined')module.exports=data;else g.PFReadingTrail=data;
})(typeof window==='undefined'?globalThis:window);
