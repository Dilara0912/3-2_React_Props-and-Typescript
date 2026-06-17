// компонент для отображения истории, принимает атрибут:
// list — список сообщений, массив объектов, по умолчанию пустой массив.

// тут 2 компонента для раделения ответ-ти:
// MessageHistory — управляет списком
// MessageItem — показывает одно сообщение

import type { Message, MessageHistoryProps } from "./type/chat";

export function MessageItem(props: { message: Message }) {
    const { message } = props;

    // Функция возвращает CSS-класс в зависимости от типа сообщения
    // Чтобы правильно стилизовать сообщение в зависимости от его типа - условие:
    // message-own — если тип сообщения равен message (сообщения текущего пользователя);
    // message-response — если тип сообщения равен response (сообщения других пользователей);
    // message-typing — если тип сообщения равен typing (индикатор печатания).
    const getMessageClass = (type: string) => {
        switch (type) {
            case 'message':
                return 'message-own';
            case 'response':
                return 'message-response';
            case 'typing':
                return 'message-typing';
        }
    }

    // разметка карточки сообщения
    return (
        <div className={`message-item ${getMessageClass(message.type)}`}>
            <div className="message-header">
                <span className="message-author">{message.from.name}</span>
                <span className="message-time">{message.time}</span>
            </div>
            {/* Тело сообщения (условный рендеринг - показываем разное содержимое в зависимости от типа) */}
            {message.type === 'typing' ? (
                <div className="typing-indicator">
                    <span>печатает...</span>
                </div>
            ) : (
                <div className="message-bubble">{message.text}</div>
            )}
        </div>
    )
}

export function MessageHistory(props: MessageHistoryProps) {
    const { list = [] } = props;

    // условие: Если список сообщений пуст, то компонент не должен иметь какого-либо представления в DOM.
    if (list.length === 0) {
        return null;
    }

    // рендеринг списка
    return (
        <div className="chat-history">
            {list.map(msg => (
                <MessageItem key={msg.id} message={msg} />
            ))}
        </div>
    )
}
