const { gql } = require('apollo-server');

const typeDefs = gql`

    type User {
        id: ID!
        name: String!
        username: String!
        age: Int!
        nationality: Nationality!
        friends: [User]
        favoriteMovies: [Movie]
    }

    type Movie {
        id: ID!
        name: String!
        yearOfPublication: Int!
        isInTheaters: Boolean!
    }

    type Query {
        users: UserResult!
        user(id: ID!) : User
        movies: [Movie!]!
        movie(name: String!) : Movie
    }

    input CreateUserInput {
        name: String!
        username: String!
        age: Int = 18  # can default to 18 when it is in an input model
        nationality: Nationality = BRAZIL
    }

    input UpdateUserInput {
        id: ID!
        newUsername: String!
    }

    type Mutation {
        createUser(input: CreateUserInput!) : User
        updateUser(input: UpdateUserInput!) : User
        deleteUser(id: ID!): User
    }

    enum Nationality {
        CANADA
        BRAZIL
        INDIA
        GERMANY
        CHILE
        UKRAINE
    }

    type UserSuccessfulRes {
        users: [User!]!
    }

    type UserFailureRes {
        message: String!
    }

    union UserResult = UserSuccessfulRes | UserFailureRes
`;

module.exports = { typeDefs };