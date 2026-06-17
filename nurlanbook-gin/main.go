package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type Profile struct {
	Name          string
	Status        string
	FriendsFound  int
	AvatarLetter string
}

type Person struct {
	Name          string
	Status        string
	OnlineMinutes int
	Power         int
	AvatarLetter  string
}

func main() {
	r := gin.Default()

	r.LoadHTMLGlob("templates/*")

	r.GET("/", func(c *gin.Context) {
		profile := Profile{
			Name:          "Нурлан",
			Status:        "всегда онлайн",
			FriendsFound:  0,
			AvatarLetter: "Н",
		}

		c.HTML(http.StatusOK, "index.html", gin.H{
			"title":   "ДОБРО ПОЖАЛОВАТЬ В NurlanBook",
			"profile": profile,
		})
	})

	r.GET("/search", func(c *gin.Context) {
		query := c.Query("name")

		person := makePerson(query)

		c.HTML(http.StatusOK, "search.html", gin.H{
			"title":  "искать друга/знакомого",
			"query":  query,
			"person": person,
		})
	})

	r.Run(":8080")
}

func makePerson(query string) Person {
	names := []string{
		"Нурлан Легенда",
		"Бекзат 3000",
		"Айгерим Online",
		"Саня Wi-Fi",
		"Мадина Turbo",
		"Ербол Boss",
	}

	statuses := []string{
		"пишет первым только по праздникам",
		"ставит лайки быстрее тени",
		"ищет чай и хорошие новости",
		"готов дружить, если есть вай-фай",
		"пропал, но обещал вернуться",
		"главный эксперт по мемам",
	}

	name := query
	if name == "" {
		name = names[0]
	}

	power := getFriendPower(name)

	return Person{
		Name:          name,
		Status:        statuses[power%len(statuses)],
		OnlineMinutes: power%55 + 1,
		Power:         power,
		AvatarLetter:  string([]rune(name)[0]),
	}
}

func getFriendPower(name string) int {
	sum := 0

	for _, letter := range name {
		sum += int(letter)
	}

	return sum%91 + 9
}