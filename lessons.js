// Each lesson explains a concept, applies it on guitar, and offers an unscored check.
const check=(q,opts,a,why)=>({q,opts,a,why});
const lesson=(title,goal,explain,examples,tryIt,c)=>({title,goal,explain,examples,tryIt,check:c});
const chordExample=(label,root,frets,detail)=>({label,kind:'chord',root,frets,detail});
const shapeExample=(label,root,shape,detail,minor=false)=>({label,kind:'shape',root,shape,detail,minor});
const stripExample=(label,string,start,end,detail)=>({label,kind:'strip',string,start,end,detail});
const scaleExample=(label,root,scale,detail)=>({label,kind:'scale',root,scale,detail});
const pentExample=(label,root,scale,detail)=>({label,kind:'pentatonic',root,scale,detail});
const tableExample=(label,headers,rows,detail)=>({label,kind:'table',headers,rows,detail});
const mapExample=(label,points,detail)=>({label,kind:'map',points,detail});
const LESSONS={
notes:[
lesson('Read the guitar neck','Understand exactly what a fret and string represent.',[
'A guitar has six strings. We number them from the thinnest (1) to the thickest (6), but chord diagrams usually show low E on the left and high e on the right. An open string is fret 0: no left-hand finger is needed.',
'Every fret raises a string by one semitone. Two frets equal a whole step. The note at fret 12 has the same name as the open string, but is an octave higher. The fret number is not the note name.'],
[tableExample('Standard tuning',['String','Open note','12th fret'],[['6 (thickest)','E','E'],['5','A','A'],['4','D','D'],['3','G','G'],['2','B','B'],['1 (thinnest)','E','E']],'The two E strings have the same note name but are two octaves apart.'),
stripExample('Low E string',0,0,12,'Follow the notes from open E to E at fret 12.')],
'On your guitar, play open low E and then fret 12. Say E both times, and listen to the change in pitch.',check('What note is the A string at fret 12?',['G','B','A','D'],'A','The octave repeats the note name of the open string.')),
lesson('Learn the musical alphabet','Find any note by counting semitones.',[
'The natural notes are A B C D E F G. Most neighboring natural notes are two frets apart, but B to C and E to F are only one fret apart. Sharps and flats fill the remaining spaces. There are twelve different pitch classes.',
'A sharp raises a note one semitone; a flat lowers it one semitone. C♯ and D♭ are the same pitch on a guitar. The app uses one common spelling per pitch; in particular keys, the theoretical spelling can differ.'],
[stripExample('A string',1,0,12,'Start at A. Notice B at fret 2, C at fret 3, E at fret 7 and F at fret 8.'),
stripExample('Low E string',0,0,12,'E to F is one fret. F to G is two frets.')],
'Find every natural note on your A string without looking at the chart. Then check the positions.',check('Starting on B, how many frets higher is C?',['1','2','3','4'],'1','B–C is one of the two natural half steps (the other is E–F).')),
lesson('Memorize the bass strings','Use fret markers as landmarks for chord roots.',[
'The low E and A strings are especially useful because movable E- and A-shape barre chords use roots on them. Start with the open strings and the notes at frets 3, 5, 7, 9 and 12.',
'Rather than trying to memorize all 72 positions at once, learn these anchors. To find a note between anchors, move one fret to sharpen or flatten the nearest note.'],
[stripExample('Low E landmarks',0,0,12,'E, G, A, B, C♯, E at the landmark frets 0, 3, 5, 7, 9, 12.'),
stripExample('A landmarks',1,0,12,'A, C, D, E, F♯, A at the same landmarks.')],
'Call out a random note, such as G or D. Find it first on low E and then on A.',check('Where is C on the A string?',['Fret 2','Fret 3','Fret 5','Fret 8'],'Fret 3','A to B is two frets; B to C is one more.')),
lesson('Find octaves across strings','Connect a known bass note with higher locations.',[
'An octave is twelve semitones. An easy octave shape starts on low E or A: move two strings toward the thinner strings and two frets toward the body. For example, low E fret 3 and D fret 5 are both G.',
'When the shape crosses the G-to-B tuning gap, add another fret. From D to B or G to high e, the octave is two strings across and three frets higher.'],
[mapExample('G octave',[[0,3,'G'],[2,5,'G']],'Low E fret 3 → D fret 5.'),
mapExample('C octave',[[1,3,'C'],[3,5,'C']],'A fret 3 → G fret 5.'),
mapExample('F octave (G–B gap)',[[2,3,'F'],[4,6,'F']],'D fret 3 → B fret 6.')],
'Pick a bass note, locate its octave using the shape, then check by counting note names.',check('A string fret 3 is C. Where is its higher octave on G?',['Fret 3','Fret 4','Fret 5','Fret 7'],'Fret 5','Across two strings, from A to G, the tuning difference is 10 semitones; two more frets complete the octave.'))
],
chords:[
lesson('Build a major chord','See why 1, 3 and 5 create a major triad.',[
'Start with the root. A major third is four semitones above it; a perfect fifth is seven. In C major, these pitches are C, E and G. The chord formula is 1–3–5 because they are degrees 1, 3 and 5 of C major.',
'A guitar chord often plays more than three strings, but those strings can repeat the same three pitch classes. The C open shape contains two Cs, two Es and a G. Every dot in the diagram has a job.'],
[chordExample('C major',0,[-1,3,2,0,1,0],'Low to high: C E G C E. Notice the two thirds on the D and high e strings.'),
chordExample('G major',7,[3,2,0,0,0,3],'Low to high: G B D G B G. The same interval formula, different fingers.')],
'Play C and G. Identify every root, third and fifth using the interval display, then switch to note names.',check('Which notes form C major?',['C D G','C E G','C E♭ G','C F G'],'C E G','C is 1, E is the major third (4 semitones), and G is 5 (7 semitones).')),
lesson('Change major into minor','Find the exact third that controls chord quality.',[
'Minor chords use 1–♭3–5. Lower the major third by one fret while keeping the root and fifth. The minor third is three semitones above the root, not four.',
'In an E shape the third is on G. In a D shape it is on high e. If a chord voicing repeats its third, change or omit every copy of that third to make a true minor chord.'],
[chordExample('E major',4,[0,2,2,1,0,0],'G string fret 1 is G♯, the major third.'),
chordExample('E minor',4,[0,2,2,0,0,0],'Open G lowers G♯ to G.'),
chordExample('D major',2,[-1,-1,0,2,3,2],'F♯ at high e fret 2 is the third.'),
chordExample('D minor',2,[-1,-1,0,2,3,1],'F at high e fret 1 is the minor third.')],
'Alternate E and Em, then D and Dm. Say “third down one” as you change the finger.',check('What changes when a major chord becomes minor?',['Root down one','Fifth down one','Third down one','Third up one'],'Third down one','The major third is 4 semitones; the minor third is 3.')),
lesson('Make suspended chords','Replace the third instead of adding another note.',[
'Sus2 uses 1–2–5. Sus4 uses 1–4–5. Both remove the third, so neither says whether it is major or minor. The second is two semitones above the root and the fourth is five.',
'The D shape is particularly convenient: the high e string contains the only third. Move that finger down two frets for sus2, or up one for sus4. Resolve back to D major to hear the tension release.'],
[chordExample('D major',2,[-1,-1,0,2,3,2],'1–3–5: the F♯ on the high e string is the third.'),
chordExample('Dsus2',2,[-1,-1,0,2,3,0],'1–2–5: open high e supplies E.'),
chordExample('Dsus4',2,[-1,-1,0,2,3,3],'1–4–5: high e fret 3 supplies G.')],
'Try D → Dsus4 → D → Dsus2 → D. Watch the high e string change.',check('Which interval disappears in a sus4 chord?',['1','3','4','5'],'3','A suspended fourth replaces the third with the fourth.')),
lesson('Add a ninth or seventh','Distinguish adding a note from replacing one.',[
'An add9 chord keeps the major triad and adds the ninth. A ninth is an octave plus a major second, so it has the same pitch class as degree 2. In Cadd9 the extra note is D; the E third remains.',
'A dominant seventh adds ♭7 (ten semitones), while a major seventh adds 7 (eleven). These are four-note formulas, even if your guitar repeats some notes. Diminished and augmented triads instead alter the fifth.'],
[chordExample('Cadd9',0,[-1,3,2,0,3,3],'C E G D G: D (degree 2/9) is added without removing E.'),
chordExample('C7',0,[-1,3,2,3,1,0],'C E B♭ C E: the ♭7 gives dominant color; this voicing omits the fifth.'),
chordExample('Cmaj7',0,[-1,3,2,0,0,0],'C E G B E: B is the major seventh.'),
tableExample('Other triads',['Quality','Formula'],[['Diminished','1 · ♭3 · ♭5'],['Augmented','1 · 3 · ♯5']],'Alter the fifth relative to the major triad; diminished also has the minor third.')],
'Compare C and Cadd9. Find the D and verify the E is still present.',check('Which formula is Cadd9?',['1–2–5','1–3–5–9','1–3–5–♭7','1–4–5'],'1–3–5–9','Add9 contains the major third; sus2 replaces it.'))
],
barre:[
lesson('Move the E shape','Use the low E string as a movable root.',[
'An open E major chord uses the nut as the zero fret. To move the entire shape up, your index finger replaces the nut with a barre. Shift all the notes by the same number of frets; the intervals remain unchanged.',
'The root is the note on low E under the barre. At fret 3 it is G, at fret 5 it is A, and at fret 8 it is C. You do not need to memorize separate shapes for each major chord.'],
[shapeExample('G major',7,'E','Barre fret 3; low E fret 3 = G.'),
shapeExample('A major',9,'E','Barre fret 5; low E fret 5 = A.'),
shapeExample('C major',0,'E','Barre fret 8; low E fret 8 = C.')],
'Place an E-shape barre at fret 3, then slide the whole shape to fret 5.',check('An E-shape barre at fret 5 makes which major chord?',['E','G','A','C'],'A','The low E string at fret 5 is A.')),
lesson('Move the A shape','Use the A string as a second root system.',[
'The open A major shape has its root on the fifth string. Move all played notes up together. The low E string is normally muted so that A-string root is the lowest note.',
'At fret 3, the A-string root is C. At fret 5 it is D. You can move between E and A shapes to play nearby chords instead of jumping up and down the entire neck.'],
[shapeExample('C major',0,'A','Barre fret 3; D, G and B strings at fret 5.'),
shapeExample('D major',2,'A','Barre fret 5; D, G and B strings at fret 7.'),
shapeExample('E major',4,'A','Barre fret 7; D, G and B strings at fret 9.')],
'Compare C major A-shape at fret 3 with C major E-shape at fret 8.',check('Where do you barre an A-shape D major chord?',['2','3','5','7'],'5','The A string at fret 5 is D.')),
lesson('Switch major and minor','Locate the 3 in both movable shapes.',[
'For the E shape, the major third is on the G string one fret above the barre. Lower it to the barre fret for minor. For A shape, the major third is on the B string two frets above the barre; lower it one fret.',
'The root and fifth do not change. This means you can find a new minor chord by finding the root on E or A and using the matching minor shape.'],
[shapeExample('G major',7,'E','The B on G fret 4 is the third.'),
shapeExample('G minor',7,'E','G fret 3 = B♭, the minor third.',true),
shapeExample('C major',0,'A','E on B fret 5 is the major third.'),
shapeExample('C minor',0,'A','E♭ on B fret 4 is the minor third.',true)],
'Make G major, then G minor. Repeat with C major and C minor using A shape.',check('Which string changes when an A-shape major chord becomes minor?',['Low E','D','G','B'],'B','Lower the note on the B string by one fret.')),
lesson('Choose the nearest shape','Use root locations instead of guessing fret positions.',[
'Every major chord has both an E-shape and A-shape option. For instance, C is at low E fret 8 and A fret 3. The shapes share their chord tones, but the register and repeated notes are different.',
'When changing chords, first find the next root close to where you are. Choose the shape that requires less movement. Practice small fragments if a full barre is uncomfortable; press only as hard as needed.'],
[shapeExample('C: A shape',0,'A','C major near fret 3.'),
shapeExample('F: E shape',5,'E','F major at fret 1.'),
shapeExample('G: E shape',7,'E','G major at fret 3.')],
'Try C → F → G → C using these shapes. Stay near the first three frets.',check('You are playing C in A shape at fret 3. Which G shape is closest?',['E shape, fret 3','A shape, fret 10','E shape, fret 8'],'E shape, fret 3','G is on low E fret 3, so the E shape avoids a large jump.'))
],
caged:[
lesson('Five shapes, one system','Separate a chord name from its shape name.',[
'CAGED stands for five familiar open major shapes: C, A, G, E and D. A shape name describes a fingering pattern, not the pitch of the chord you are playing.',
'Move every note of a shape up by the same number of frets and the chord changes root while retaining 1–3–5. The E shape moved to fret 3 is G major, not E major. Some shapes are awkward in full; learn their smaller triads first.'],
[shapeExample('Open C',0,'C','The root is C on A fret 3 and B fret 1.'),
shapeExample('Open A',9,'A','The root is open A and G fret 2.'),
shapeExample('Open G',7,'G','The root occurs on both E strings and open G.'),
shapeExample('Open E',4,'E','The root occurs on both E strings and D fret 2.'),
shapeExample('Open D',2,'D','The roots are open D and B fret 3.')],
'Play the five open shapes and identify their root dots.',check('An E shape shifted three frets is what chord?',['E major','F major','G major','A major'],'G major','The low E root moves three semitones to G.')),
lesson('Find the roots inside shapes','Use roots as the anchors of your CAGED map.',[
'Before memorizing whole shapes, memorize where their roots are. C and A shapes share an A-string root. G and E shapes use low E roots. D shape has its lowest root on D.',
'These anchors let you find the right location for a chord name. Once anchored, the 3 and 5 are in predictable positions relative to the root. Toggle note names to connect the pattern to the actual pitches.'],
[shapeExample('C-shape D',2,'C','The A-string root is D at fret 5; another D is on B fret 3.'),
shapeExample('A-shape D',2,'A','Same A-string root, different arrangement of 1–3–5.'),
shapeExample('E-shape D',2,'E','Low E fret 10 is D.'),
shapeExample('D-shape D',2,'D','Open D is the root.')],
'Find every D in each diagram, then touch those exact locations on your guitar.',check('Which two shapes normally have their lowest root on the A string?',['C and A','G and E','E and D','A and G'],'C and A','Both shapes anchor the chord on the fifth string.')),
lesson('Connect C major up the neck','See how the five positions overlap.',[
'The five shapes appear in repeating C–A–G–E–D order for the same major chord. C major starts with open C shape, then A around fret 3, G around fret 5, E around fret 8 and D around fret 10.',
'The shapes overlap in shared notes. A shape has C on A fret 3; C shape contains that exact same C. A higher shape is not a different chord—it is a different voicing of the same C–E–G notes.'],
[shapeExample('C shape · open',0,'C','C E G near the nut.'),
shapeExample('A shape · 3',0,'A','C E G around frets 3–5.'),
shapeExample('G shape · 5',0,'G','C E G around frets 5–8.'),
shapeExample('E shape · 8',0,'E','C E G around frets 8–10.'),
shapeExample('D shape · 10',0,'D','C E G around frets 10–13.')],
'Play just the three highest strings of each position if the full shape is hard. Identify how many unique note names you hear.',check('All five CAGED positions for C major contain which pitch classes?',['C D G','C E G','C F A','C E♭ G'],'C E G','The chord remains C major throughout; only the voicing changes.')),
lesson('Use CAGED for embellishments','Find the third, then change it without losing the root.',[
'When you know where 1, 3 and 5 sit inside a shape, you can change individual notes deliberately. For example the E shape has its third on G; the D shape has its third on the high e string.',
'Try restricting yourself to three- or four-note fragments where there is only one third. Move it down one fret for minor, down two for sus2 or up one for sus4, provided the resulting voicing is playable.'],
[chordExample('A · E-shape fragment',9,[-1,-1,7,6,5,-1],'D7, G6, B5 give A, C♯, E — 1, 3, 5.'),
chordExample('A minor fragment',9,[-1,-1,7,5,5,-1],'Lower G6 to G5: A, C, E.'),
chordExample('Asus4 fragment',9,[-1,-1,7,7,5,-1],'Raise G6 to G7: A, D, E.')],
'Keep your root and fifth fixed, and change only the G-string note in the example.',check('Which note of A major would you replace to make Asus4?',['A','C♯','E','D'],'C♯','C♯ is the major third. Replace it with D, the fourth.'))
],
triads:[
lesson('Strip a chord down to three notes','Understand triads as unique pitch classes.',[
'A major triad contains 1, 3 and 5. A minor triad contains 1, ♭3 and 5. You can play these three notes on just three strings instead of playing the full six-string chord.',
'These smaller shapes are useful for rhythm playing, improvisation and moving between voicings without jumping around the neck. The lowest note in a voicing is its bass; it is not always the root.'],
[chordExample('Full D major',2,[-1,-1,0,2,3,2],'D A D F♯: D is repeated.'),
chordExample('D major triad',2,[-1,-1,-1,2,3,2],'A D F♯: one of each pitch class, with the fifth in the bass.')],
'Play the full D chord, then play only G, B and high e. The same chord quality stays.',check('How many different pitch classes are in a major triad?',['2','3','4','6'],'3','Root, major third and perfect fifth. Repeated notes do not add pitch classes.')),
lesson('Understand inversions','Identify chord inversions by the lowest sounding note.',[
'A root-position triad has the root in the bass (1–3–5). First inversion has the third in the bass (3–5–1). Second inversion has the fifth in the bass (5–1–3). The upper notes can be arranged in different orders.',
'Inversion describes the bass, not which string the root is on or which note is highest. All three C major inversions below are still C major.'],
[chordExample('Root position',0,[-1,-1,-1,5,5,3],'C E G; C (1) is the lowest note.'),
chordExample('First inversion',0,[-1,-1,-1,9,8,8],'E G C; E (3) is lowest.'),
chordExample('Second inversion',0,[-1,-1,-1,0,1,0],'G C E; G (5) is lowest.')],
'Play the three examples slowly on G, B and high e. Say the bass interval first.',check('A C major voicing has E as its lowest note. Which inversion?',['Root position','First inversion','Second inversion'],'First inversion','E is the third of C major.')),
lesson('Learn triads on different string sets','Recognize how the tuning gap changes shapes.',[
'Guitar triads can be played on any neighboring set of three strings. The intervals stay the same but the fingering can change when the shape crosses G to B, because those strings are four semitones apart instead of five.',
'Start on G–B–e and D–G–B. Name the notes individually, recognize the chord formula, then identify the inversion by its bass.'],
[chordExample('C · G B e',0,[-1,-1,-1,5,5,3],'C E G, root position.'),
chordExample('C · D G B',0,[-1,-1,10,9,8,-1],'C E G, root position on a different string set.'),
chordExample('C · A D G',0,[-1,3,2,0,-1,-1],'C E G, root position near the nut.')],
'Play each set and look for the root. Transpose each pattern two frets higher for D major.',check('What makes shapes change when crossing G and B?',['The strings are tuned 4 semitones apart','The guitar has no B string','The root changes automatically','The fret size changes'],'The strings are tuned 4 semitones apart','Most adjacent strings differ by five semitones, but G–B differs by four.')),
lesson('Connect chords with small movements','Move between triads using nearby notes.',[
'When chords change, you do not have to move every finger. Look for common tones and move the other notes to the nearest chord tones. This is a simple form of voice leading.',
'C major (C E G) and F major (F A C) share C. G major (G B D) and C major share G. Use inversions so the three strings can stay in roughly the same region.'],
[chordExample('C major',0,[-1,-1,-1,5,5,3],'C E G.'),
chordExample('F major',5,[-1,-1,-1,5,6,5],'C F A. Keep G-string fret 5 (C); move the others.'),
chordExample('G major',7,[-1,-1,-1,4,3,3],'B D G. Keep near frets 3–5.')],
'Loop C → F → G → C slowly without moving away from this area.',check('Which note is shared by C major and F major?',['C','E','G','B'],'C','C is the root of C and the fifth of F.'))
],
scales:[
lesson('Build the major scale','Understand the whole-step and half-step pattern.',[
'A scale is an ordered set of pitches relative to a root. The major scale uses W–W–H–W–W–W–H, where a whole step is two frets and a half step is one. That creates 1 2 3 4 5 6 7.',
'The same interval pattern works in every key. C major contains only natural notes, but G major needs F♯ to keep the correct spacing. The notes 1, 3 and 5 form the major tonic chord.'],
[scaleExample('C major',0,'Major','C D E F G A B. 1, 3 and 5 are C, E, G.'),
scaleExample('G major',7,'Major','G A B C D E F♯. F♯ is needed for degree 7.')],
'Play a major scale along one string, counting 2, 2, 1, 2, 2, 2, 1.',check('Which step follows degree 3 of a major scale?',['Whole step','Half step','Three frets','Octave'],'Half step','Degrees 3 and 4 are a semitone apart.')),
lesson('Compare major and natural minor','Learn which intervals change the mood.',[
'Natural minor uses 1 2 ♭3 4 5 ♭6 ♭7. Relative to the parallel major scale, the third, sixth and seventh are each one semitone lower. The root is unchanged.',
'A natural minor and C major use the same seven pitches, but have different roots and tonal centers. Compare A major with A minor to see the changed degrees clearly.'],
[scaleExample('A major',9,'Major','A B C♯ D E F♯ G♯.'),
scaleExample('A natural minor',9,'Natural minor','A B C D E F G. The third, sixth and seventh are lowered.'),
scaleExample('C major',0,'Major','Same pitch classes as A natural minor, different root.')],
'Play A major and A minor. Compare C♯ to C and F♯ to F.',check('What is the third of A natural minor?',['B','C','C♯','D'],'C','A to C is three semitones, the minor third.')),
lesson('Memorize the pentatonic shapes','Learn the formula, recognize it on the guitar, then use it to make melodies.',[
'1. Memorize the intervals. Minor pentatonic = 1 – ♭3 – 4 – 5 – ♭7. These mean 0, 3, 5, 7 and 10 semitones from the root. In A that gives A, C, D, E and G. The next A is the octave (12 semitones).',
'2. Learn one position first. Start on low E fret 5 for A minor. Play two notes per string. As you ascend, say each interval aloud; as you descend, say them in reverse. The same shape moves with the root.',
'3. Connect it to chords. A minor contains 1, ♭3 and 5 (A, C, E). Those are the roots, thirds and fifths highlighted in the diagram. The other two notes, 4 (D) and ♭7 (G), add melodic color.',
'4. Improvise. Let the open A ring or use an A minor backing track. Play short phrases, pause, and try ending on the root, third or fifth. Slide or hammer on between scale notes instead of simply running the pattern.',
'5. Learn positions 1 through 5 separately. Then connect 1 + 2, 2 + 3, 3 + 4, and 4 + 5. The outlined shared notes belong to both neighboring shapes; slide through them without changing key. Finally combine positions 1–3, then 1–4, and then all five. Major pentatonic follows 1 – 2 – 3 – 5 – 6 (0, 2, 4, 7, 9 semitones).'],
[pentExample('A minor pentatonic',9,'Minor pentatonic','Start with position 1 at fret 5. Follow the highlighted note from the low E string to the high e, then reverse.'),
pentExample('C major pentatonic',0,'Major pentatonic','C D E G A shares notes with A minor, but the root and chord tones are different. Start by finding C.'),
scaleExample('A blues scale',9,'Blues','Minor pentatonic plus E♭ (♭5). Use it as a passing color.')],
'Practice each box slowly in both directions. Say the intervals and find the roots. Then select a neighboring pair and follow the shared notes along one string. Work through all four connections before trying the full neck. Repeat in a new key when comfortable.',check('Which degree is not in minor pentatonic?',['♭3','4','5','2'],'2','The five degrees are 1, ♭3, 4, 5 and ♭7.')),
lesson('Apply modes to chord sounds','Use small formula changes rather than memorizing unrelated patterns.',[
'Dorian sounds like natural minor with a major sixth. Its formula is 1 2 ♭3 4 5 6 ♭7. Compare A Dorian with A natural minor: F becomes F♯.',
'Mixolydian sounds like major with a lowered seventh. It fits a dominant seventh sound because the scale includes 1, 3, 5 and ♭7. Compare A major with A Mixolydian: G♯ becomes G.'],
[scaleExample('A natural minor',9,'Natural minor','Contains F (♭6).'),
scaleExample('A Dorian',9,'Dorian','Contains F♯ (6), but keeps the minor third.'),
scaleExample('A major',9,'Major','Contains G♯ (7).'),
scaleExample('A Mixolydian',9,'Mixolydian','Contains G (♭7), matching A7.')],
'Play A minor pentatonic then add F♯ to explore Dorian color; add D and G to A major chord tones for Mixolydian color.',check('What changes from major to Mixolydian?',['Lower the third','Lower the seventh','Raise the fourth','Lower the fifth'],'Lower the seventh','Mixolydian retains the major third but uses ♭7.'))
],
harmony:[
lesson('Build chords from a key','Stack thirds on the notes of a major scale.',[
'In a major key, each scale note can become the root of a triad made only from that scale. Starting with C, skip D to E, then skip F to G: C E G forms C major. Starting with D gives D F A, D minor.',
'Repeat the process for each scale degree. The quality pattern is always major, minor, minor, major, major, minor, diminished. Roman numerals use uppercase for major, lowercase for minor, and ° for diminished.'],
[tableExample('C major key',['Degree','Chord','Notes'],[['I','C','C E G'],['ii','Dm','D F A'],['iii','Em','E G B'],['IV','F','F A C'],['V','G','G B D'],['vi','Am','A C E'],['vii°','Bdim','B D F']],'The roots follow the C major scale; quality follows the pattern.'),
tableExample('G major key',['Degree','Chord','Notes'],[['I','G','G B D'],['ii','Am','A C E'],['iii','Bm','B D F♯'],['IV','C','C E G'],['V','D','D F♯ A'],['vi','Em','E G B'],['vii°','F♯dim','F♯ A C']],'Same Roman numerals, different root notes.')],
'Take any major scale, write out its seven notes, then build I and ii by skipping every other note.',check('What is the ii chord in C major?',['D major','D minor','E minor','F major'],'D minor','D–F–A uses only C major scale notes and contains a minor third.')),
lesson('Understand chord progressions','Translate a pattern to any key.',[
'Roman numerals refer to chords by scale degree, independent of key. I is the home chord, IV often moves away from home, and V commonly creates tension that resolves to I. The vi is the relative minor chord.',
'A I–V–vi–IV progression in C is C–G–Am–F. In G it becomes G–D–Em–C. Memorize the relationship rather than a single set of chord names.'],
[tableExample('Key of C',['I','V','vi','IV'],[['C','G','Am','F']],'Start from C major; fifth degree is G.'),
tableExample('Key of G',['I','V','vi','IV'],[['G','D','Em','C']],'The same functional pattern transposed.'),
tableExample('Key of D',['I','V','vi','IV'],[['D','A','Bm','G']],'Bm is the sixth-degree minor chord.')],
'Play I–IV–V–I in C, then transpose it to G without looking at the reference.',check('What is V in D major?',['G','A','Bm','C'],'A','The fifth note of the D major scale is A; its triad is major.')),
lesson('Target chord tones while playing','Connect your pentatonic playing with the chord underneath.',[
'Notes from the key can work across a progression, but the current chord determines which notes sound settled. Target the root, third or fifth of that chord, especially on a strong beat or when changing chords.',
'Over C major, C E G are chord tones. When the music moves to F major, F A C become chord tones. C stays common; E can move to F. This technique makes simple picking and improvising sound connected to the chords.'],
[chordExample('C major',0,[-1,3,2,0,1,0],'Target C, E or G.'),
chordExample('F major',5,[-1,-1,3,2,1,1],'Target F, A or C.'),
chordExample('G major',7,[3,2,0,0,0,3],'Target G, B or D.')],
'Play a C chord, then pluck its E. Move to F and pluck F. Try the same idea on a different string.',check('When the chord changes from C to F, which new target is the third of F?',['E','G','A','B'],'A','F–A–C forms F major; A is four semitones above F.')),
lesson('Learn the 12-bar blues','Follow I, IV and V dominant seventh chords.',[
'A common 12-bar blues repeats a twelve-measure pattern of I7, IV7 and V7. These dominant seventh chords use 1–3–5–♭7. In A blues the three chords are A7, D7 and E7.',
'Unlike ordinary major-key diatonic harmony, the blues commonly uses dominant sevenths on I and IV as well as V. A minor pentatonic or blues scale can provide a blues sound over all three; learn to resolve to each chord’s tones.'],
[tableExample('12 bars in A',['Bars','Chords'],[['1–4','A7 · A7 · A7 · A7'],['5–8','D7 · D7 · A7 · A7'],['9–12','E7 · D7 · A7 · E7']],'This is one common turnaround variation. Each listed chord occupies one bar.'),
tableExample('12 bars in E',['Bars','Chords'],[['1–4','E7 · E7 · E7 · E7'],['5–8','A7 · A7 · E7 · E7'],['9–12','B7 · A7 · E7 · B7']],'Same I–IV–V pattern in E.')],
'Count four beats per bar while strumming the A blues pattern. Then play a short A minor pentatonic exercise and resolve on A or another current chord tone.',check('Which chord is IV7 in A blues?',['A7','B7','D7','E7'],'D7','D is scale degree 4 of A, so IV7 is D7.'))
]
};

// Rendering and navigation are shared by the seven guided units.
const guided={step:0,example:0,display:'intervals'};
function lessonAnswers(id){return P.lessonAnswers?.[id]||{}}
function readCount(id){
 const answers=lessonAnswers(id),items=id==='intervals'?INTERVAL_CHECKS:LESSONS[id].map(x=>x.check);
 return items.filter((c,i)=>answers[i]===c.a).length;
}
function saveLessonAnswer(id,i,value){
 P.lessonAnswers ||= {}; P.lessonAnswers[id] ||= {}; P.lessonAnswers[id][i]=value; const check=id==='intervals'?INTERVAL_CHECKS[i]:LESSONS[id]?.[i]?.check;if(check&&value===check.a)recordCompletedLesson(id+':'+i);syncRewards();save();
}
function rememberLesson(id,i){P.lessonPositions ||= {};P.lessonPositions[id]=i;save()}
function startGuided(id){
 unitId=id;
 const count=id==='intervals'?INTERVAL_LESSONS.length:LESSONS[id].length;
 const resume=Math.min(count-1,Math.max(0,Number(P.lessonPositions?.[id])||0));
 if(id==='intervals'){intervalLearn.step=resume;intervalLearn.checks={...lessonAnswers(id)};if(resume>0&&!CORE_INTERVALS.includes(intervalLearn.distance))intervalLearn.distance=4}
 else {guided.step=resume;guided.example=0;guided.display='intervals';resetPentatonic()}
 nav('unit');
}
function changeGuidedStep(i){guided.step=i;guided.example=0;resetPentatonic();rememberLesson(unitId,i);render();scrollTo(0,0)}
function guideTabs(examples,selected){
 return '<div class="guide-examples" role="group" aria-label="Choose a worked example">'+examples.map((x,i)=>'<button data-guide-example="'+i+'" aria-pressed="'+(i===selected)+'" class="'+(i===selected?'selected':'')+'">'+safe(x.label)+'</button>').join('')+'</div>';
}
function guideDisplay(){return '<div class="segmented guide-display"><button data-guide-display="intervals" class="'+(guided.display==='intervals'?'selected':'')+'">Intervals</button><button data-guide-display="notes" class="'+(guided.display==='notes'?'selected':'')+'">Note names</button></div>'}
function studyNeck(points,first,last,strings=[5,4,3,2,1,0]){
 const grid=(lo,hi)=>{
 let h='<div class="pair-neck study-neck" style="--pair-cols:'+(hi-lo+1)+'"><span></span>'+range(hi-lo+1).map(i=>'<span class="pair-fret-num">'+(lo+i)+'</span>').join('');
 for(const s of strings){
  h+='<span class="pair-label">'+S[s]+'</span>';
  for(let f=lo;f<=hi;f++){let point=points.find(p=>p[0]===s&&p[1]===f);h+='<div class="pair-cell '+(f===0?'study-open':'')+'">'+(point?'<span class="neck-dot '+(point[3]||'other')+(point[4]?' pent-current':'')+(point[5]?' scale-shared':'')+'">'+safe(point[2])+'</span>':'')+'</div>'}
 }
 return h+'</div>';
 };
 return range(Math.ceil((last-first+1)/7)).map(i=>grid(first+7*i,Math.min(last,first+7*i+6))).join('');
}
function studyExample(e){
 let visual='';
 if(e.kind==='chord'||e.kind==='shape'){
  let d=e.kind==='chord'?{root:e.root,frets:[...e.frets]}:shapeAt(e.shape,e.root);
  if(e.minor)d.frets[e.shape==='E'?3:4]--;
  const tones=[...new Set(d.frets.flatMap((f,s)=>f<0?[]:[mod(noteAt(s,f)-d.root)]))].sort((a,b)=>a-b);
  visual='<div class="worked-math"><strong>'+safe(e.label)+'</strong><span>'+(e.label==='Cadd9'?'1 · 3 · 5 · 9':e.label==='C7'?'1 · 3 · ♭7 (5 omitted)':tones.map(x=>DEG[x]).join(' · '))+'</span></div>'+guideDisplay()+shapeView(d,undefined,true,false,guided.display)+legend();
 }else if(e.kind==='strip'){
  const points=range(e.end-e.start+1).map(i=>{let f=e.start+i,n=noteAt(e.string,f);return [e.string,f,N[n],([0,3,5,7,9,12].includes(f)?'root':'other')]});
  visual=studyNeck(points,e.start,e.end,[e.string])+'<p class="board-caption">Gold dots mark common fret landmarks (0, 3, 5, 7, 9, 12).</p>';
 }else if(e.kind==='map'){
  const frets=e.points.map(x=>x[1]),lo=Math.max(0,Math.min(...frets)-1),hi=Math.max(...frets)+1;
  visual=studyNeck(e.points.map(x=>[...x,'root']),lo,hi);
 }else if(e.kind==='pentatonic'){
  visual=renderPentatonicExample(e);
 }else if(e.kind==='scale'){
  visual=renderPentatonicExample(e);
 }else if(e.kind==='table'){
  visual='<div class="guide-table-wrap"><table class="guide-table"><thead><tr>'+e.headers.map(x=>'<th scope="col">'+safe(x)+'</th>').join('')+'</tr></thead><tbody>'+e.rows.map(row=>'<tr>'+row.map(x=>'<td>'+safe(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 return visual+'<p class="teaching-note">'+((e.kind==='scale'||e.kind==='pentatonic')&&pentLearn.root!==null&&pentLearn.root!==e.root?'Original example ('+safe(e.label)+'): ':'')+safe(e.detail)+'</p>'+(unitId==='caged'&&e.kind==='shape'&&!e.minor?'<details class="detail-panel" data-caged-lesson '+(atlas.cagedOpen?'open':'')+'><summary>Connect all five shapes</summary>'+cagedExplorer(e.root,guided.display,true)+'</details>':'')+(unitId==='chords'&&e.kind==='chord'?'<details class="detail-panel" data-builder-open '+(builder.open?'open':'')+'><summary>Build a chord</summary>'+chordBuilder(e.root,lessonBuilderType())+'</details>':'');
}
function renderGuidedLesson(){
 const unit=UNITS.find(u=>u.id===unitId),items=LESSONS[unitId],i=guided.step,l=items[i],c=l.check,v=lessonAnswers(unitId)[i],example=l.examples[guided.example];
 app.innerHTML='<button class="back" data-page="learn">‹ Learning path</button><div class="lesson-progress"><span>'+safe(unit.title)+'</span><span>Lesson '+(i+1)+' of '+items.length+'</span></div><div class="meter lesson-meter"><i style="width:'+((i+1)/items.length*100)+'%"></i></div><h1>'+safe(l.title)+'</h1>'+favoriteButton({kind:'lesson',key:unitId+':'+i})+'<p class="guide-goal">'+safe(l.goal)+'</p><div class="lesson-steps">'+items.map((x,j)=>'<button data-guide-step="'+j+'" class="'+(j===i?'current':'')+'" aria-label="Lesson '+(j+1)+': '+safe(x.title)+'">'+(lessonAnswers(unitId)[j]===x.check.a&&j!==i?'✓ ': '')+'<span class="step-number">'+(j+1)+'</span><span class="step-title">'+safe(x.title)+'</span></button>').join('')+'</div><div class="guided-layout"><div class="card lesson-panel guide-explanation"><h2>What you need to know</h2>'+l.explain.map(p=>'<p>'+safe(p)+'</p>').join('')+'</div><div class="card lesson-panel guide-worked"><h2>See it on the guitar'+(l.examples.length>1?'s':'')+'</h2>'+(l.examples.length>1?guideTabs(l.examples,guided.example):'')+studyExample(example)+'</div><div class="card guitar-task"><h2>Try it on your guitar</h2><p>'+safe(l.tryIt)+'</p></div><div class="card lesson-check"><div class="kicker">Check your understanding</div><h3>'+safe(c.q)+'</h3><div class="choices '+(c.opts.some(x=>x.length>20)?'one':'')+'">'+c.opts.map((x,j)=>'<button class="choice '+(v===x?(v===c.a?'correct':'wrong'):'')+'" data-guide-check="'+j+'">'+safe(x)+'</button>').join('')+'</div>'+(v===undefined?'':'<div class="feedback '+(v===c.a?'good':'bad')+'" role="status"><b>'+(v===c.a?'Correct!':'Not quite — try again.')+'</b>'+safe(c.why)+'</div>')+'</div></div>'+lessonAction(unitId+':'+i)+lessonQuizButton(unitId+':'+i)+'<div class="stack lesson-actions">'+(i<items.length-1?'<button class="primary" data-guide-step="'+(i+1)+'">Next: '+safe(items[i+1].title)+'</button>':'<button class="primary" data-start="unit" data-id="'+unitId+'">Practice '+safe(unit.title.toLowerCase())+'</button>')+(i>0?'<button class="secondary" data-guide-step="'+(i-1)+'">Previous lesson</button>':'<button class="secondary" data-start="unit" data-id="'+unitId+'">Skip to practice</button>')+'</div>';
}

// Standard five two-note-per-string minor pentatonic boxes, relative to low-E root.
const PENT_BOXES=[
 [[0,3],[0,2],[0,2],[0,2],[0,3],[0,3]],
 [[3,5],[2,5],[2,5],[2,4],[3,5],[3,5]],
 [[5,7],[5,7],[5,7],[4,7],[5,8],[5,7]],
 [[7,10],[7,10],[7,9],[7,9],[8,10],[7,10]],
 [[10,12],[10,12],[9,12],[9,12],[10,12],[10,12]]
];
const PENT_STAGES=[
 ...Array.from({length:5},(_,i)=>i).map(i=>({title:'Position '+(i+1),positions:[i]})),
 ...Array.from({length:4},(_,i)=>i).map(i=>({title:(i+1)+' + '+(i+2),positions:[i,i+1]})),
 {title:'1–3',positions:[0,1,2]},
 {title:'1–4',positions:[0,1,2,3]},
 {title:'All five',positions:[0,1,2,3,4]}
];
const pentLearn={position:0,step:0,direction:'up',display:'intervals',stage:0,root:null,string:0,length:12};
function resetPentatonic(){Object.assign(pentLearn,{position:0,step:0,direction:'up',display:'intervals',stage:0,root:null,string:0,length:12})}
function pentBox(root,scale,position){
 // Major boxes use the relative minor shapes, rotated so position 1 starts on the major root.
 const major=scale==='Major pentatonic',base=mod(root-T[0]-(major?3:0)),idx=(position+(major?1:0))%5,wrap=major&&position===4?12:0;
 return PENT_BOXES[idx].flatMap((pair,s)=>pair.map(offset=>{let f=base+offset+wrap;return {s,f,d:mod(noteAt(s,f)-root)}}));
}

// Five linked regions derived from the matching major/minor pentatonic skeleton.
// For seven-note scales and blues, fill in the additional tones between the endpoints.
function scalePositionBox(root,scale,position){
 const skeleton=SCALES[scale].includes(3)?'Minor pentatonic':'Major pentatonic';
 const raw=pentBox(root,skeleton,position);
 // Some major shapes start at the next octave because of the relative minor.
 // Fold the entire set down together when position 1 starts above fret 11.
 const shift=pentBox(root,skeleton,0)[0].f>=12?12:0;
 const result=[];
 for(let s=0;s<6;s++){
  const endpoints=raw.filter(p=>p.s===s).map(p=>p.f-shift);
  for(let f=Math.max(0,endpoints[0]);f<=endpoints[1];f++){
   const d=mod(noteAt(s,f)-root);
   if(SCALES[scale].includes(d))result.push({s,f,d});
  }
 }
 return result;
}
function scaleStage(root,scale,positions){
 const map=new Map();
 for(const position of positions)for(const p of scalePositionBox(root,scale,position)){
  const id=p.s+','+p.f;
  if(map.has(id))map.get(id).positions.push(position);
  else map.set(id,{...p,positions:[position]});
 }
 return [...map.values()].sort((a,b)=>a.s-b.s||a.f-b.f);
}
function pentDirection(direction){pentLearn.direction=direction;pentLearn.step=0;render()}
function pentPosition(position){pentLearn.position=position;pentLearn.stage=position;pentLearn.step=0;render()}
function pentStage(stage){if(!PENT_STAGES[stage])return;pentLearn.stage=stage;if(stage<5)pentLearn.position=stage;pentLearn.step=0;render()}
function pentMove(delta){pentLearn.step=Math.max(0,Math.min(pentLearn.length-1,pentLearn.step+delta));render()}
function renderPentatonicExample(e){
 const root=pentLearn.root===null||page==='explore'?e.root:pentLearn.root,scale=SCALES[e.scale],up=pentLearn.direction==='up';
 // position remains compatible with the original single-box practice controls.
 const stage=pentLearn.stage<5?pentLearn.position:pentLearn.stage,def=PENT_STAGES[stage],connected=def.positions.length>1;
 const box=scaleStage(root,e.scale,def.positions);
 const drill=connected?box.filter(p=>p.s===pentLearn.string):box,ordered=up?drill:[...drill].reverse();
 pentLearn.length=ordered.length;pentLearn.step=Math.min(pentLearn.step,ordered.length-1);
 const current=ordered[pentLearn.step],minor=scale.includes(3),chord=[0,minor?3:4,7];
 const labels=[...scale,12],sequence=up?labels:[...labels].reverse(),lo=Math.min(...box.map(x=>x.f)),hi=Math.max(...box.map(x=>x.f));
 const points=box.map(x=>[x.s,x.f,pentLearn.display==='frets'?String(x.f):pentLearn.display==='notes'?spellScaleTone(root,e.scale,x.d):DEG[x.d],dotStyle(x.d),x.s===current.s&&x.f===current.f,x.positions.length>1]);
 const name=N[root]+' '+e.scale.toLowerCase();
 const stageText=connected?(stage===11?'All five positions linked. Follow a scale across one string, then try the same path on another string.':def.positions.length>2?'Combine these regions one string at a time. The dashed rings mark the overlapping notes between each pair.':'Both shapes share the outlined notes. Follow one string from one position into the next without changing key.'):'Learn this region by itself. Play the notes slowly, then reverse; locate every root (1) before moving on.';
 const stageButtons=(indices)=>indices.map(i=>'<button data-pent-stage="'+i+'" aria-pressed="'+(i===stage)+'" class="'+(i===stage?'selected':'')+'">'+(i<5?i+1:PENT_STAGES[i].title)+'</button>').join('');
 const nextLabel=stage<4?'Learn position '+(stage+2):stage===4?'Connect positions 1 + 2':stage<8?'Connect '+PENT_STAGES[stage+1].title:stage<10?'Combine positions '+PENT_STAGES[stage+1].title:'Combine all five positions';
 return '<div class="scale-course"><div class="scale-course-head"><h3>'+safe(name)+'</h3>'+(page==='explore'?'':'<label>Key<select data-pent-root>'+opts(N.map((n,i)=>({value:i,label:n})),root)+'</select></label>')+'</div><div class="formula guide-formula">'+form(scale)+'</div><details class="scale-formula"><summary>Interval sequence · '+(up?'ascending':'descending')+'</summary><div class="pent-sequence" style="--scale-count:'+sequence.length+'">'+sequence.map((d,i)=>'<div class="pent-degree '+(chord.includes(mod(d))?'chord-degree':'')+'"><strong>'+DEG[mod(d)]+'</strong><span>'+(d===12?N[root]:spellScaleTone(root,e.scale,d))+'</span><small>'+d+' st</small>'+(i>0?'<span class="pent-spacing">'+(up?'+':'−')+Math.abs(d-sequence[i-1])+'</span>':'')+'</div>').join('')+'</div><p class="board-caption">st = semitones from the root. Small numbers show the step size.</p></details><div class="pent-controls"><h3>1. Learn each position</h3><div class="segmented scale-stage-tabs" role="group" aria-label="Individual scale positions">'+stageButtons([0,1,2,3,4])+'</div><h3>2. Connect neighboring positions</h3><div class="segmented scale-stage-tabs" role="group" aria-label="Connect neighboring scale positions">'+stageButtons([5,6,7,8])+'</div><h3>3. Combine the shapes</h3><div class="segmented scale-stage-tabs" role="group" aria-label="Combine three, four or five scale positions">'+stageButtons([9,10,11])+'</div></div><div class="scale-stage-info"><strong>'+safe(def.title)+' · Frets '+lo+'–'+hi+'</strong><p>'+stageText+'</p></div><div class="segmented" role="group" aria-label="Fretboard labels">'+[['intervals','Intervals'],['notes','Notes'],['frets','Frets']].map(([d,title])=>'<button data-pent-display="'+d+'" aria-pressed="'+(d===pentLearn.display)+'" class="'+(d===pentLearn.display?'selected':'')+'">'+title+'</button>').join('')+'</div>'+studyNeck(points,lo,hi)+legend()+(connected?'<p class="board-caption scale-join-key"><span></span> Dashed ring = shared location between positions. Solid ring = current note.</p><label class="scale-string-select">Practice along one string<select data-pent-string>'+opts(range(6).map(s=>({value:s,label:stringTitle(s)})),pentLearn.string)+'</select></label>':'<p class="board-caption">The outlined dot is your current note. The same interval pattern moves with the key.</p>')+'<div class="segmented" role="group" aria-label="Scale direction"><button data-pent-direction="up" aria-pressed="'+up+'" class="'+(up?'selected':'')+'">↑ Ascending</button><button data-pent-direction="down" aria-pressed="'+(!up)+'" class="'+(!up?'selected':'')+'">↓ Descending</button></div><div class="pent-step" aria-live="polite"><div><small>Note '+(pentLearn.step+1)+' / '+ordered.length+'</small><strong>'+DEG[current.d]+' · '+spellScaleTone(root,e.scale,current.d)+'</strong></div><div><small>'+stringTitle(current.s)+' string</small><strong>Fret '+current.f+'</strong></div></div><div class="pent-steps"><button class="secondary" data-pent-move="-1" '+(pentLearn.step===0?'disabled':'')+'>Previous</button><button class="primary" data-pent-move="1" '+(pentLearn.step===ordered.length-1?'disabled':'')+'>Next note</button></div>'+(stage<11?'<button class="secondary scale-next" data-pent-stage="'+(stage+1)+'">Next exercise: '+nextLabel+' ›</button>':'<button class="secondary scale-next" data-pent-stage="0">Repeat from position 1</button>')+'<div class="pent-chord"><h3>Connect it to a chord</h3><p>'+N[root]+(minor?' minor':' major')+' chord: '+chord.map(d=>DEG[d]+' ('+spellChordTone(root,minor?'Minor':'Major',d)+')').join(' · ')+'</p><p class="board-caption">Try ending your phrases on these three chord tones. '+(e.scale.includes('pentatonic')?'':'The five regions use the matching pentatonic shapes plus the extra notes of this scale.')+'</p></div></div>';
}
