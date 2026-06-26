// ============================================
// TYPE GUARD В TYPESCRIPT
// ============================================

/*
TYPE GUARD - це перевірка, яка звужує тип значення.

Простою мовою:
TypeScript бачить, що змінна може бути кількома типами,
а type guard допомагає точно визначити, який тип у неї зараз.

Це потрібно, щоб:
✅ безпечно працювати з union types
✅ прибрати помилки доступу до властивостей
✅ підказати TypeScript, який тип у конкретній гілці коду
*/

// ═══════════════════════════════════════════════
// 1. НАВІЩО ПОТРІБЕН TYPE GUARD
// ═══════════════════════════════════════════════

console.log('--- TYPE GUARD: НАВІЩО ---');

type Id = string | number;

function formatId(id: Id): string {
    if (typeof id === 'string') {
        return id.toUpperCase();
    }

    return `#${id.toFixed(0)}`;
}

console.log(formatId('order-17')); // ORDER-17
console.log(formatId(17)); // #17

/*
Без перевірки TypeScript не дозволить викликати:
- toUpperCase() у number
- toFixed() у string
*/

// ═══════════════════════════════════════════════
// 2. TYPEOF GUARD
// ═══════════════════════════════════════════════

console.log('--- TYPEOF GUARD ---');

function printValue(value: string | number | boolean): void {
    if (typeof value === 'string') {
        console.log('Рядок:', value.trim().toUpperCase());
        return;
    }

    if (typeof value === 'number') {
        console.log('Число:', value.toFixed(2));
        return;
    }

    console.log('Булеве значення:', value ? 'true' : 'false');
}

printValue('  hello typescript  ');
printValue(42.678);
printValue(true);

/*
typeof добре підходить для примітивів:
- string
- number
- boolean
- undefined
- function
- bigint
- symbol

Але для масивів, null і об'єктів він обмежений:
typeof null === 'object'
typeof [] === 'object'
*/

// ═══════════════════════════════════════════════
// 3. INSTANCEOF GUARD
// ═══════════════════════════════════════════════

console.log('--- INSTANCEOF GUARD ---');

class PaymentError extends Error {
    constructor(message: string, public code: number) {
        super(message);
        this.name = 'PaymentError';
    }
}

function handleError(error: Error | PaymentError): void {
    if (error instanceof PaymentError) {
        console.log(`Payment error ${error.code}: ${error.message}`);
        return;
    }

    console.log(`Generic error: ${error.message}`);
}

handleError(new Error('Unknown failure'));
handleError(new PaymentError('Card declined', 402));

/*
instanceof перевіряє, чи об'єкт створений певним класом
або присутній у його prototype chain.
*/

// ═══════════════════════════════════════════════
// 4. IN GUARD
// ═══════════════════════════════════════════════

console.log('--- IN GUARD ---');

type AdminUser = {
    name: string;
    permissions: string[];
};

type RegularUser = {
    name: string;
    email: string;
};

type SystemUser = AdminUser | RegularUser;

function printUser(user: SystemUser): void {
    if ('permissions' in user) {
        console.log(`${user.name} is admin: ${user.permissions.join(', ')}`);
        return;
    }

    console.log(`${user.name} regular email: ${user.email}`);
}

printUser({ name: 'Олег', permissions: ['read', 'write'] });
printUser({ name: 'Марія', email: 'maria@example.com' });

/*
in корисний, коли потрібно відрізнити об'єкти
за наявністю певної властивості.
*/

// ═══════════════════════════════════════════════
// 5. USER-DEFINED TYPE GUARD
// ═══════════════════════════════════════════════

console.log('--- USER-DEFINED TYPE GUARD ---');

type Cat = {
    name: string;
    meow: () => void;
};

type Dog = {
    name: string;
    bark: () => void;
};

type Pet = Cat | Dog;

function isCat(pet: Pet): pet is Cat {
    return 'meow' in pet;
}

function makeSound(pet: Pet): void {
    if (isCat(pet)) {
        pet.meow();
        return;
    }

    pet.bark();
}

const cat: Cat = {
    name: 'Мурчик',
    meow() {
        console.log('Мяу');
    }
};

const dog: Dog = {
    name: 'Бім',
    bark() {
        console.log('Гав');
    }
};

makeSound(cat);
makeSound(dog);

/*
Ключова частина тут:
pet is Cat

Це type predicate.
Він повідомляє TypeScript, що якщо функція повернула true,
то значення треба вважати типом Cat.
*/

// ═══════════════════════════════════════════════
// 6. GUARD ДЛЯ UNKNOWN
// ═══════════════════════════════════════════════

console.log('--- UNKNOWN + TYPE GUARD ---');

type ApiUser = {
    id: number;
    name: string;
};

function isApiUser(value: unknown): value is ApiUser {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    return 'id' in value && 'name' in value;
}

function parseUser(value: unknown): void {
    if (!isApiUser(value)) {
        console.log('Некоректний користувач');
        return;
    }

    console.log(`User #${value.id}: ${value.name}`);
}

parseUser({ id: 1, name: 'Ірина' });
parseUser({ id: 'wrong', name: 'bad data' });

/*
unknown змушує нас перевіряти дані перед використанням.
Це особливо корисно для:
1. API-відповідей
2. JSON.parse
3. даних з localStorage
4. зовнішніх бібліотек
*/

// ═══════════════════════════════════════════════
// 7. DISCRIMINATED UNION
// ═══════════════════════════════════════════════

console.log('--- DISCRIMINATED UNION ---');

type LoadingState = {
    status: 'loading';
};

type SuccessState = {
    status: 'success';
    data: string[];
};

type ErrorState = {
    status: 'error';
    error: string;
};

type RequestState = LoadingState | SuccessState | ErrorState;

function renderState(state: RequestState): void {
    switch (state.status) {
        case 'loading':
            console.log('Завантаження...');
            break;
        case 'success':
            console.log('Дані:', state.data.join(', '));
            break;
        case 'error':
            console.log('Помилка:', state.error);
            break;
    }
}

renderState({ status: 'loading' });
renderState({ status: 'success', data: ['user', 'order'] });
renderState({ status: 'error', error: 'Network failed' });

/*
Це один з найзручніших підходів у TypeScript.
Маємо спільне поле-дискримінатор, наприклад status або type,
і по ньому TypeScript звужує тип автоматично.
*/

// ═══════════════════════════════════════════════
// 8. ASSERTION FUNCTION
// ═══════════════════════════════════════════════

console.log('--- ASSERTION FUNCTION ---');

function assertString(value: unknown): asserts value is string {
    if (typeof value !== 'string') {
        throw new Error('Expected a string');
    }
}

function printUpperCase(value: unknown): void {
    assertString(value);
    console.log(value.toUpperCase());
}

printUpperCase('typescript');

/*
asserts value is string означає:
якщо функція не кинула помилку,
далі value гарантовано string.
*/

// ═══════════════════════════════════════════════
// 9. КОЛИ ЩО ВИКОРИСТОВУВАТИ
// ═══════════════════════════════════════════════

/*
typeof:
- для примітивів

instanceof:
- для класів і екземплярів

in:
- для об'єктів з різними полями

user-defined guard:
- коли потрібна повторно використовувана перевірка

discriminated union:
- коли ви самі проєктуєте структуру станів або подій

asserts:
- коли треба зупинити виконання, якщо дані невалідні
*/

// ═══════════════════════════════════════════════
// 10. ВИСНОВОК
// ═══════════════════════════════════════════════

/*
Type Guard - це спосіб сказати TypeScript:
"у цій гілці коду значення має конкретний тип".

Найчастіше в реальному коді використовують:
1. typeof
2. instanceof
3. in
4. власні функції з predicate: value is SomeType
5. discriminated unions

Якщо short rule:
union type + перевірка + звуження = type guard.
*/