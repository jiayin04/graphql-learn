const { UserList, MovieList } = require("./FakeData");
const _ = require("lodash");

const resolvers = {
    Query: {
        users: () => {
            if (UserList)
                return { users: UserList };

            return { message: "Yo, there is errorr!" };
        },
        // _ = parent, args = arguments {id, name, etc}
        user: (parent, args) => {
            const id = args.id;
            const user = _.find(UserList, { id: Number(id) });
            return user;
        },

        movies: () => {
            return MovieList;
        },

        movie: (parent, args) => {
            const movie_name = args.name;
            const movie = _.find(MovieList, { name: movie_name });
            return movie;
        }
    },

    User: {
        favoriteMovies: () => {
            return _.filter(
                MovieList,
                (movie) => movie.yearOfPublication >= 2000 && movie.yearOfPublication <= 2010
            )
        }
    },

    Mutation: {
        createUser: (parent, args) => {
            const user = args.input;
            const lastId = UserList[UserList.length - 1].id;
            user.id = lastId + 1;
            UserList.push(user);
            return user;
        },

        updateUser: (parent, args) => {
            const { id, newUsername } = args.input;
            let userUpdated;
            let user = _.find(UserList, { id: Number(id) });
            if (user) {
                user.username = newUsername;
                userUpdated = user;
            }
            return userUpdated;
        },

        deleteUser: (parent, args) => {
            const id = args.id;
            _.remove(UserList, (user) => user.id === Number(id));
            return null;
        }
    },

    UserResult: {
        __resolveType(obj) {
            if (obj.users) {
                return "UserSuccessfulRes";
            }

            if (obj.message) {
                return "UserFailureRes";
            }

            return null;

        }
    }
};

module.exports = { resolvers };