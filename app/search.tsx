
import { router } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";

const funnyNames = [
  "Нурлан Легенда",
  "Бекзат 3000",
  "Айгерим Online",
  "Саня Wi-Fi",
  "Мадина Turbo",
  "Ербол Boss",
];

const statuses = [
  "пишет первым только по праздникам",
  "ставит лайки быстрее тени",
  "ищет чай и хорошие новости",
  "готов дружить, если есть вай-фай",
  "пропал, но обещал вернуться",
  "главный эксперт по мемам",
];

const defaultReplies = [
  "Прикольно.",
  "Ахах, понял.",
  "Расскажи еще.",
  "Ого, интересно.",
  "Да, звучит нормально.",
  "Я тоже так думаю.",
];

const greetingReplies = [
  "Привет!",
  "Салам!",
  "Хей, как ты?",
  "Привет, рад тебя видеть.",
];

const moodReplies = [
  "Норм, а у тебя как?",
  "Отлично, просто отдыхаю.",
  "Пойдет, сегодня спокойный день.",
  "Все хорошо, настроение топ.",
];

const activityReplies = [
  "Сижу в NurlanBook.",
  "Читаю сообщения.",
  "Думаю, кого добавить в друзья.",
  "Пью чай и листаю профиль.",
];

const byeReplies = [
  "Пока!",
  "Увидимся.",
  "Давай, пиши еще.",
  "Хорошо, до связи.",
];

type Message = {
  id: number;
  text: string;
  fromMe: boolean;
};

function getRandomReply(replies: string[]) {
  return replies[Math.floor(Math.random() * replies.length)];
}

function getAutoReply(text: string) {
  const message = text.toLowerCase();

  if (message.includes("привет") || message.includes("салам")) {
    return getRandomReply(greetingReplies);
  }

  if (message.includes("как дела") || message.includes("как ты")) {
    return getRandomReply(moodReplies);
  }

  if (message.includes("что делаешь") || message.includes("чем занят")) {
    return getRandomReply(activityReplies);
  }

  if (message.includes("пока") || message.includes("увидимся")) {
    return getRandomReply(byeReplies);
  }

  return getRandomReply(defaultReplies);
}

function getFriendPower(name: string) {
  const letters = name.trim() || "NurlanBook";

  return (
    (letters.split("").reduce((sum, letter) => sum + letter.charCodeAt(0), 0) %
      91) +
    9
  );
}

export default function Search() {
  const inputRef = useRef<TextInput>(null);
  const [query, setQuery] = useState("");
  const [randomIndex, setRandomIndex] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [friendPower, setFriendPower] = useState(0.5);
  const [messages, setMessages] = useState<Message[]>([]);

  const profile = useMemo(() => {
    const name = query.trim() || funnyNames[randomIndex % funnyNames.length];
    const power = getFriendPower(name);
    const status = statuses[(power + randomIndex) % statuses.length];
    const onlineMinutes = (power % 55) + 1;

    return {
      name,
      power,
      status,
      onlineMinutes,
    };
  }, [query, randomIndex]);

  function resetChat() {
    setIsChatOpen(false);
    setMessageText("");
    setFriendPower(0.5);
    setMessages([]);
  }

  function openChat() {
    setIsChatOpen(true);
    setFriendPower(0.5);
    setMessages([
      {
        id: Date.now(),
        text: `Привет! Я ${profile.name}. Напиши мне.`,
        fromMe: false,
      },
    ]);
  }

  function sendMessage() {
    const text = messageText.trim();

    if (!text) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: Date.now(),
        text,
        fromMe: true,
      },
      {
        id: Date.now() + 1,
        text: getAutoReply(text),
        fromMe: false,
      },
    ]);
    setFriendPower((value) => Math.min(100, value + 4.5));
    setMessageText("");
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>NurlanBook Radar</Text>
      <Text style={styles.subtitle}>Найди друга и узнай его секретный вайб</Text>

      <TextInput
        ref={inputRef}
        style={styles.input}
        value={query}
        onChangeText={(text) => {
          setQuery(text);
          resetChat();
        }}
        placeholder="введи имя друга"
        placeholderTextColor="#64748b"
      />

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.82}
          onPress={() => inputRef.current?.focus()}
        >
          <Text style={styles.buttonText}>Искать</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          activeOpacity={0.82}
          onPress={() => {
            setQuery("");
            setRandomIndex((value) => value + 1);
            resetChat();
          }}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>
            Случайный
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{profile.name.slice(0, 1)}</Text>
        </View>

        <View style={styles.cardHeader}>
          <Text style={styles.profileName}>{profile.name}</Text>
          <Text style={styles.online}>онлайн {profile.onlineMinutes} мин назад</Text>
        </View>

        <Text style={styles.status}>{profile.status}</Text>

        <View style={styles.powerRow}>
          <Text style={styles.powerLabel}>дружба</Text>
          <Text style={styles.powerValue}>{friendPower.toFixed(1)}%</Text>
        </View>

        <View style={styles.meter}>
          <View style={[styles.meterFill, { width: `${friendPower}%` }]} />
        </View>
      </View>

      {!isChatOpen ? (
        <TouchableOpacity
          style={styles.chatButton}
          activeOpacity={0.82}
          onPress={openChat}
        >
          <Text style={styles.chatButtonText}>открыть чат</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.chatCard}>
          <Text style={styles.chatTitle}>чат с {profile.name}</Text>

          <View style={styles.messages}>
            {messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageBubble,
                  message.fromMe ? styles.myMessage : styles.friendMessage,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    message.fromMe && styles.myMessageText,
                  ]}
                >
                  {message.text}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.chatInputRow}>
            <TextInput
              style={styles.chatInput}
              value={messageText}
              onChangeText={setMessageText}
              placeholder="напиши сообщение"
              placeholderTextColor="#64748b"
            />

            <TouchableOpacity
              style={styles.sendButton}
              activeOpacity={0.82}
              onPress={sendMessage}
            >
              <Text style={styles.sendButtonText}>send</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <TouchableOpacity activeOpacity={0.82} onPress={() => router.push("/")}>
        <Text style={styles.homeLink}>на главную страницу</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    backgroundColor: "#22c55e",
  },
  title: {
    fontSize: 30,
    color: "white",
    fontWeight: "900",
    textAlign: "center",
  },
  subtitle: {
    color: "#ecfdf5",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    maxWidth: 420,
    borderWidth: 2,
    borderColor: "#14532d",
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 17,
    color: "#0f172a",
  },
  actions: {
    width: "100%",
    maxWidth: 420,
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#0f172a",
    paddingVertical: 13,
    borderWidth: 2,
    borderColor: "#052e16",
  },
  secondaryButton: {
    backgroundColor: "#dcfce7",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },
  secondaryButtonText: {
    color: "#14532d",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    borderWidth: 3,
    borderColor: "#14532d",
    shadowColor: "#052e16",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 8,
  },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#bbf7d0",
    borderWidth: 3,
    borderColor: "#16a34a",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 34,
    fontWeight: "900",
    color: "#14532d",
    textTransform: "uppercase",
  },
  cardHeader: {
    gap: 3,
    marginBottom: 12,
  },
  profileName: {
    fontSize: 23,
    fontWeight: "900",
    color: "#0f172a",
  },
  online: {
    color: "#16a34a",
    fontWeight: "700",
  },
  status: {
    color: "#334155",
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 18,
  },
  powerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  powerLabel: {
    color: "#475569",
    fontWeight: "700",
  },
  powerValue: {
    color: "#14532d",
    fontSize: 22,
    fontWeight: "900",
  },
  meter: {
    height: 12,
    overflow: "hidden",
    borderRadius: 999,
    backgroundColor: "#dcfce7",
  },
  meterFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#16a34a",
  },
  chatButton: {
    width: "100%",
    maxWidth: 420,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#0f172a",
    paddingVertical: 13,
    borderWidth: 2,
    borderColor: "#052e16",
  },
  chatButtonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "900",
  },
  chatCard: {
    width: "100%",
    maxWidth: 420,
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: "#14532d",
    backgroundColor: "#f8fafc",
  },
  chatTitle: {
    color: "#0f172a",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
  },
  messages: {
    gap: 8,
  },
  messageBubble: {
    maxWidth: "86%",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },
  friendMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#dcfce7",
  },
  myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#0f172a",
  },
  messageText: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
  },
  myMessageText: {
    color: "#ffffff",
  },
  chatInputRow: {
    flexDirection: "row",
    gap: 8,
  },
  chatInput: {
    flex: 1,
    minHeight: 44,
    borderWidth: 2,
    borderColor: "#14532d",
    borderRadius: 12,
    paddingHorizontal: 12,
    color: "#0f172a",
    backgroundColor: "#ffffff",
  },
  sendButton: {
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#16a34a",
  },
  sendButtonText: {
    color: "#ffffff",
    fontWeight: "900",
  },
  homeLink: {
    color: "white",
    borderWidth: 2,
    borderColor: "#1d4ed8",
    backgroundColor: "#2563eb",
    borderRadius: 12,
    width: 220,
    textAlign: "center",
    padding: 10,
    fontWeight: "800",
  },
});
