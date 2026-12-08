/* Banco de questões — todo o conteúdo pedagógico em inglês. */

export type ImageKey =
	| 'keyboard'
	| 'mouse'
	| 'monitor'
	| 'printer'
	| 'laptop'
	| 'wifi'
	| 'book'
	| 'pencil'
	| 'backpack'
	| 'apple'
	| 'egg'
	| 'milk'
	| 'bus'
	| 'coffee'
	| 'bed';

interface BaseQuestion {
	id: string;
	topic: string;
	explanation?: string;
}

export interface MCQuestion extends BaseQuestion {
	type: 'mc';
	instruction?: string;
	prompt: string;
	options: string[];
	answer: string;
}

export interface ImageQuestion extends BaseQuestion {
	type: 'image';
	image: ImageKey;
	prompt: string;
	options: string[];
	answer: string;
}

export interface FillQuestion extends BaseQuestion {
	type: 'fill';
	prompt: string;
	answers: string[];
}

export interface OrderQuestion extends BaseQuestion {
	type: 'order';
	words: string[];
	answer: string;
}

export interface MatchQuestion extends BaseQuestion {
	type: 'match';
	pairs: [string, string][];
}

export type Question = MCQuestion | ImageQuestion | FillQuestion | OrderQuestion | MatchQuestion;

const mc = (
	id: string,
	topic: string,
	prompt: string,
	options: string[],
	answer: string,
	explanation?: string,
	instruction?: string,
): MCQuestion => ({ type: 'mc', id, topic, prompt, options, answer, explanation, instruction });

const img = (id: string, topic: string, image: ImageKey, options: string[], answer: string, prompt = 'What is this?'): ImageQuestion => ({
	type: 'image',
	id,
	topic,
	image,
	prompt,
	options,
	answer,
});

const fill = (id: string, topic: string, prompt: string, answers: string[], explanation?: string): FillQuestion => ({
	type: 'fill',
	id,
	topic,
	prompt,
	answers,
	explanation,
});

const order = (id: string, topic: string, words: string[], answer: string): OrderQuestion => ({
	type: 'order',
	id,
	topic,
	words,
	answer,
});

const match = (id: string, topic: string, pairs: [string, string][]): MatchQuestion => ({ type: 'match', id, topic, pairs });

const CORRECT = 'Which sentence is correct?';
const CORRECT_PT = 'Qual frase está correta?';

export const QUESTIONS: Question[] = [
	/* ---------- Verb to Be ---------- */
	mc('tb1', 'verb-to-be', 'She ___ a student.', ['am', 'is', 'are', 'be'], 'is', 'Com he, she e it usamos "is".'),
	mc('tb2', 'verb-to-be', 'I ___ from Brazil.', ['am', 'is', 'are', 'be'], 'am', 'Com "I" usamos sempre "am".'),
	mc('tb3', 'verb-to-be', 'They ___ my friends.', ['am', 'is', 'are', 'be'], 'are', 'Com we, you e they usamos "are".'),
	fill('tb4', 'verb-to-be', 'They ___ from Brazil.', ['are'], '"They" pede a forma "are".'),
	fill('tb5', 'verb-to-be', 'I ___ a teacher.', ['am'], '"I" pede a forma "am".'),
	order('tb6', 'verb-to-be', ['student', 'is', 'He', 'a'], 'He is a student'),
	mc(
		'tb7',
		'verb-to-be',
		CORRECT,
		['She are happy.', 'She is happy.', 'She am happy.', 'She be happy.'],
		'She is happy.',
		'Com "she" a forma correta é "is".',
		CORRECT_PT,
	),
	mc('tb8', 'verb-to-be', 'We ___ in the classroom.', ['am', 'is', 'are', 'be'], 'are', 'Com "we" usamos "are".'),
	mc('tb9', 'verb-to-be', '___ you ready?', ['Am', 'Is', 'Are', 'Be'], 'Are', 'Na pergunta, o verbo vem antes do sujeito: "Are you...?"'),
	fill('tb10', 'verb-to-be', 'The computer ___ new.', ['is'], '"The computer" equivale a "it", então usamos "is".'),
	order('tb11', 'verb-to-be', ['not', 'I', 'tired', 'am'], 'I am not tired'),
	mc('tb12', 'verb-to-be', 'It ___ a cat.', ['am', 'is', 'are', 'be'], 'is', 'Com "it" usamos "is".'),
	mc(
		'tb13',
		'verb-to-be',
		'He ___ at school today. (negative)',
		["isn't", "aren't", 'am not', 'not is'],
		"isn't",
		'A negativa de "he is" é "he is not" ou "he isn\'t".',
	),

	/* ---------- Comparatives ---------- */
	mc('cp1', 'comparatives', 'My brother is ___ than me.', ['tall', 'taller', 'tallest', 'more tall'], 'taller', 'Adjetivo curto: tall + er.'),
	mc(
		'cp2',
		'comparatives',
		'This phone is ___ than that one.',
		['expensiver', 'more expensive', 'most expensive', 'expensive'],
		'more expensive',
		'Adjetivo longo: more + adjetivo.',
	),
	mc('cp3', 'comparatives', 'Today is ___ than yesterday.', ['hot', 'hoter', 'hotter', 'hottest'], 'hotter', '"Hot" dobra o t: hotter.'),
	mc('cp4', 'comparatives', 'Her English is ___ than mine.', ['good', 'gooder', 'better', 'best'], 'better', '"Good" é irregular: better.'),
	fill('cp5', 'comparatives', 'A car is ___ than a bike. (fast)', ['faster'], 'Fast + er = faster.'),
	fill('cp6', 'comparatives', 'This exam is ___ than the last one. (easy)', ['easier'], 'Terminado em -y: easy → easier.'),
	order('cp7', 'comparatives', ['is', 'bigger', 'Brazil', 'than', 'Chile'], 'Brazil is bigger than Chile'),
	mc(
		'cp8',
		'comparatives',
		CORRECT,
		['My bag is heavier than yours.', 'My bag is more heavy than yours.', 'My bag is heavyer than yours.', 'My bag is heaviest than yours.'],
		'My bag is heavier than yours.',
		'Heavy termina em -y: heavier.',
		CORRECT_PT,
	),
	mc('cp9', 'comparatives', 'A laptop is ___ than a desktop computer. (small)', ['smaller', 'more small', 'smallest', 'smaler'], 'smaller'),
	match('cp10', 'comparatives', [
		['tall', 'taller'],
		['big', 'bigger'],
		['good', 'better'],
		['bad', 'worse'],
	]),

	/* ---------- Superlatives ---------- */
	mc('sp1', 'superlatives', 'She is ___ girl in the class.', ['the taller', 'the tallest', 'tallest', 'the most tall'], 'the tallest'),
	mc(
		'sp2',
		'superlatives',
		'This is ___ phone in the store.',
		['the most expensive', 'the expensivest', 'more expensive', 'most expensive than'],
		'the most expensive',
		'Adjetivo longo: the most + adjetivo.',
	),
	mc('sp3', 'superlatives', 'It is ___ day of my life.', ['the goodest', 'the better', 'the best', 'best'], 'the best', '"Good" é irregular: the best.'),
	mc(
		'sp4',
		'superlatives',
		'Mount Everest is ___ mountain in the world.',
		['the highest', 'the higher', 'highest', 'the most high'],
		'the highest',
	),
	fill('sp5', 'superlatives', 'This is the ___ movie of the year. (bad)', ['worst'], '"Bad" é irregular: the worst.'),
	fill('sp6', 'superlatives', 'Python is the ___ language for me. (easy)', ['easiest'], 'Terminado em -y: easy → easiest.'),
	order('sp7', 'superlatives', ['the', 'is', 'He', 'oldest', 'student'], 'He is the oldest student'),
	mc(
		'sp8',
		'superlatives',
		CORRECT,
		['This is the biggest room.', 'This is the most big room.', 'This is the bigest room.', 'This is biggest room.'],
		'This is the biggest room.',
		'"Big" dobra o g e precisa de "the": the biggest.',
		CORRECT_PT,
	),
	match('sp9', 'superlatives', [
		['big', 'the biggest'],
		['happy', 'the happiest'],
		['good', 'the best'],
		['bad', 'the worst'],
	]),

	/* ---------- Basic Grammar ---------- */
	mc('bg1', 'basic-grammar', 'I have ___ apple.', ['a', 'an', 'some', 'two'], 'an', '"Apple" começa com som de vogal: an apple.'),
	mc('bg2', 'basic-grammar', 'She ___ in a bank.', ['work', 'works', 'working', 'is work'], 'works', 'Com she, o verbo ganha -s: works.'),
	mc('bg3', 'basic-grammar', 'There ___ two pens on the desk.', ['is', 'are', 'am', 'be'], 'are', 'Plural: there are.'),
	mc('bg4', 'basic-grammar', 'There ___ a book on the table.', ['is', 'are', 'am', 'be'], 'is', 'Singular: there is.'),
	fill('bg5', 'basic-grammar', 'He ___ coffee every morning. (drink)', ['drinks'], 'Com he, o verbo ganha -s: drinks.'),
	fill('bg6', 'basic-grammar', 'I have two ___. (cat)', ['cats'], 'Plural regular: cat + s.'),
	order('bg7', 'basic-grammar', ['play', 'We', 'soccer', 'on', 'Sundays'], 'We play soccer on Sundays'),
	mc('bg8', 'basic-grammar', 'This is ___ book. (o meu livro)', ['my', 'me', 'I', 'mine'], 'my', '"My" vem antes do substantivo: my book.'),
	mc('bg9', 'basic-grammar', 'They ___ like pizza.', ["don't", "doesn't", "isn't", 'not'], "don't", 'Com they, a negativa é don\'t.'),
	mc(
		'bg10',
		'basic-grammar',
		CORRECT,
		["He doesn't like milk.", "He don't like milk.", 'He not like milk.', "He doesn't likes milk."],
		"He doesn't like milk.",
		'Com he usamos doesn\'t + verbo na forma base.',
		CORRECT_PT,
	),
	mc('bg11', 'basic-grammar', 'I need ___ umbrella.', ['a', 'an', 'many', 'two'], 'an', '"Umbrella" começa com som de vogal: an umbrella.'),

	/* ---------- School ---------- */
	mc('sc1', 'school', 'What does "teacher" mean?', ['Professor', 'Aluno', 'Escola', 'Caderno'], 'Professor', undefined, 'Escolha a tradução correta:'),
	img('sc2', 'school', 'book', ['Book', 'Pen', 'Desk', 'Eraser'], 'Book'),
	img('sc3', 'school', 'pencil', ['Pencil', 'Ruler', 'Book', 'Desk'], 'Pencil'),
	match('sc4', 'school', [
		['Book', 'Livro'],
		['School', 'Escola'],
		['Teacher', 'Professor'],
		['Pen', 'Caneta'],
	]),
	fill('sc5', 'school', 'I write with a ___. (caneta)', ['pen']),
	mc('sc6', 'school', 'How do you say "mochila" in English?', ['Backpack', 'Notebook', 'Classroom', 'Eraser'], 'Backpack', undefined, 'Escolha a palavra correta:'),
	order('sc7', 'school', ['is', 'The', 'in', 'teacher', 'the', 'classroom'], 'The teacher is in the classroom'),
	img('sc8', 'school', 'backpack', ['Backpack', 'Notebook', 'Pencil', 'Chair'], 'Backpack'),

	/* ---------- Technology ---------- */
	img('te1', 'technology', 'keyboard', ['Keyboard', 'Mouse', 'Screen', 'Chair'], 'Keyboard'),
	img('te2', 'technology', 'mouse', ['Mouse', 'Keyboard', 'Printer', 'Cable'], 'Mouse'),
	img('te3', 'technology', 'monitor', ['Screen', 'Keyboard', 'Mouse', 'Phone'], 'Screen'),
	img('te4', 'technology', 'printer', ['Printer', 'Screen', 'Router', 'Speaker'], 'Printer'),
	mc('te5', 'technology', 'What does "password" mean?', ['Senha', 'Usuário', 'Arquivo', 'Rede'], 'Senha', undefined, 'Escolha a tradução correta:'),
	fill('te6', 'technology', 'Save your work in a ___. (arquivo)', ['file']),
	match('te7', 'technology', [
		['Keyboard', 'Teclado'],
		['Screen', 'Tela'],
		['Network', 'Rede'],
		['File', 'Arquivo'],
	]),
	order('te8', 'technology', ['my', 'forgot', 'I', 'password'], 'I forgot my password'),
	mc('te9', 'technology', 'You use a ___ to type.', ['keyboard', 'mouse', 'printer', 'screen'], 'keyboard'),
	img('te10', 'technology', 'laptop', ['Laptop', 'Printer', 'Keyboard', 'Mouse'], 'Laptop'),
	img('te11', 'technology', 'wifi', ['Wi-Fi', 'Battery', 'Volume', 'Camera'], 'Wi-Fi', 'What does this symbol mean?'),

	/* ---------- Family ---------- */
	mc('fa1', 'family', 'What does "grandmother" mean?', ['Avó', 'Avô', 'Tia', 'Mãe'], 'Avó', undefined, 'Escolha a tradução correta:'),
	mc('fa2', 'family', "My father's sister is my ___.", ['aunt', 'uncle', 'cousin', 'grandmother'], 'aunt', 'A irmã do seu pai é sua tia: aunt.'),
	fill('fa3', 'family', 'My mother and father are my ___. (pais)', ['parents']),
	match('fa4', 'family', [
		['Mother', 'Mãe'],
		['Brother', 'Irmão'],
		['Uncle', 'Tio'],
		['Cousin', 'Primo'],
	]),
	order('fa5', 'family', ['sister', 'My', 'is', 'a', 'doctor'], 'My sister is a doctor'),
	mc('fa6', 'family', "My mother's father is my ___.", ['grandfather', 'uncle', 'brother', 'cousin'], 'grandfather', 'O pai da sua mãe é seu avô: grandfather.'),

	/* ---------- Food ---------- */
	img('fo1', 'food', 'apple', ['Apple', 'Bread', 'Egg', 'Cheese'], 'Apple'),
	img('fo2', 'food', 'egg', ['Egg', 'Milk', 'Rice', 'Apple'], 'Egg'),
	img('fo3', 'food', 'milk', ['Milk', 'Bread', 'Rice', 'Cheese'], 'Milk'),
	mc('fo4', 'food', 'What does "bread" mean?', ['Pão', 'Arroz', 'Queijo', 'Feijão'], 'Pão', undefined, 'Escolha a tradução correta:'),
	fill('fo5', 'food', 'I drink ___ every day. (água)', ['water']),
	match('fo6', 'food', [
		['Rice', 'Arroz'],
		['Cheese', 'Queijo'],
		['Chicken', 'Frango'],
		['Juice', 'Suco'],
	]),
	order('fo7', 'food', ['eat', 'I', 'for', 'rice', 'lunch'], 'I eat rice for lunch'),

	/* ---------- Colors ---------- */
	mc('co1', 'colors', 'What color is the sky on a sunny day?', ['Blue', 'Red', 'Black', 'Pink'], 'Blue'),
	mc('co2', 'colors', 'What does "yellow" mean?', ['Amarelo', 'Verde', 'Roxo', 'Laranja'], 'Amarelo', undefined, 'Escolha a tradução correta:'),
	match('co3', 'colors', [
		['Red', 'Vermelho'],
		['Green', 'Verde'],
		['Purple', 'Roxo'],
		['Gray', 'Cinza'],
	]),
	fill('co4', 'colors', 'Grass is ___. (verde)', ['green']),
	mc('co5', 'colors', 'Snow is ___.', ['white', 'black', 'orange', 'purple'], 'white'),

	/* ---------- Numbers ---------- */
	mc('nu1', 'numbers', 'What is 3 + 4?', ['seven', 'six', 'eight', 'five'], 'seven'),
	mc('nu2', 'numbers', 'How do you write 10?', ['ten', 'tin', 'then', 'teen'], 'ten'),
	fill('nu3', 'numbers', 'Two plus two is ___.', ['four']),
	match('nu4', 'numbers', [
		['One', '1'],
		['Five', '5'],
		['Eight', '8'],
		['Nine', '9'],
	]),
	mc('nu5', 'numbers', 'Which number comes after "six"?', ['seven', 'five', 'eight', 'nine'], 'seven'),

	/* ---------- Daily Life ---------- */
	img('dl1', 'daily-life', 'bus', ['Bus', 'Car', 'Train', 'Bike'], 'Bus'),
	img('dl2', 'daily-life', 'coffee', ['Coffee', 'Bread', 'Soup', 'Rice'], 'Coffee'),
	img('dl3', 'daily-life', 'bed', ['Bed', 'Chair', 'Table', 'Door'], 'Bed'),
	mc('dl4', 'daily-life', 'What does "wake up" mean?', ['Acordar', 'Dormir', 'Trabalhar', 'Almoçar'], 'Acordar', undefined, 'Escolha a tradução correta:'),
	fill('dl5', 'daily-life', 'I take a ___ every morning. (banho)', ['shower']),
	order('dl6', 'daily-life', ['up', 'I', 'at', 'wake', 'seven'], 'I wake up at seven'),
	match('dl7', 'daily-life', [
		['Breakfast', 'Café da manhã'],
		['Lunch', 'Almoço'],
		['Dinner', 'Jantar'],
		['Weekend', 'Fim de semana'],
	]),
];

export function getQuestionsByTopic(topicId: string): Question[] {
	return QUESTIONS.filter((question) => question.topic === topicId);
}

/** Questões que funcionam no formato quiz (uma alternativa por vez). */
export function getQuizPool(): (MCQuestion | ImageQuestion)[] {
	return QUESTIONS.filter((question): question is MCQuestion | ImageQuestion => question.type === 'mc' || question.type === 'image');
}
