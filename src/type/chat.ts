// ТИПЫ ДАННЫХ
// Тип для автора сообщения
export interface From {
    name: string;        // объект с полем name (имя пользователя) - условие
}

// Тип для сообщения
export interface Message {
    id: string;         // уникальный id сообщения, строка - условие
    from: From;      // кто написал - условие
    type: 'response' | 'message' | 'typing';  // тип сообщения, строка, варианты значений: response, message, typing - условие
    time: string;        // время публикации сообщения, строка - условие
    text?: string;       // текст сообщения, строка, может отсутствовать для типа typing - условие
}

export interface MessageHistoryProps {
    list?: Message[];   // список сообщений, список сообщений, массив объектов, по умолчанию пустой массив - условие/ list — это массив объектов типа Message
}

