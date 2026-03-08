import { useState } from 'react';
import { gql } from "@apollo/client";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client/react";

const QUERY_ALL_USERS = gql`
    query getAllUsers {
    users {
    ... on UserSuccessfulRes {
      users {
        id
        name
        username
        age
        nationality
      }
    }

    ...on UserFailureRes {
      message
    }
  }
}`;

const MUTATE_CREATE_USERS = gql`
    mutation CreateUser($input: CreateUserInput!) {
        createUser(input: $input) {
            name
            username
            age
            nationality
        }
    }
`;

const QUERY_ALL_MOVIES = gql`
    query getAllMovies {
        movies {
            name
            isInTheaters
            yearOfPublication
        }
    }
`;

const GET_MOVIE_BY_NAME = gql`
    query Movie($name: String!) {
        movie(name: $name) {
            name
            isInTheaters
            yearOfPublication
        }
    }
`;

export default function DisplayData() {
    const [movieSearched, setmovieSearched] = useState("");

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [age, setAge] = useState(0);
    const [nationality, setNationality] = useState("");

    const { loading, error, data, refetch } = useQuery(QUERY_ALL_USERS);
    const { data: movieData } = useQuery(QUERY_ALL_MOVIES);
    const [createUser] = useMutation(MUTATE_CREATE_USERS);
    // useLazyQuery - will query the data when we trigger it/ when we need
    const [fetchMovie, { data: movieSearchedData, error: movieError }] = useLazyQuery(GET_MOVIE_BY_NAME);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Something wrong: {error.message}</p>;

    return (
        <div>
            <h1>
                List of Users
            </h1>
            <div>
                <input
                    type="text"
                    placeholder="Name..."
                    onChange={(event) => {
                        setName(event.target.value);
                    }}
                />
                <input
                    type="text"
                    placeholder="Username..."
                    onChange={(event) => {
                        setUsername(event.target.value);
                    }}
                />
                <input
                    type="number"
                    placeholder="Age..."
                    onChange={(event) => {
                        setAge(event.target.value);
                    }}
                />
                <input
                    type="text"
                    placeholder="Nationality..."
                    onChange={(event) => {
                        setNationality(event.target.value.toUpperCase());
                    }}
                />
                <button
                    onClick={() => {
                        createUser({
                            variables: {
                                input: { name, username, age: Number(age), nationality },
                            },
                        });

                        refetch();
                    }}
                >
                    Create User
                </button>
            </div>
            {data?.users?.users?.map((user) => {
                return (
                    <div key={user.id}>
                        <p>Name: {user.name}</p>
                        <p>Username: {user.username}</p>
                        <p>Age: {user.age}</p>
                        <p>Nationality: {user.nationality}</p>
                    </div>
                );
            })}

            {
                data.users.message && (
                    <p>{data.users.message}</p>
                )
            }

            <hr />

            {
                movieData && movieData.movies.map((mv) => {
                    return (
                        <div>
                            <p>Movie name: {mv.name}</p>
                            <p>Live: {mv.isInTheaters ? "Yes" : "No"}</p>
                            <p>Publication Year: {mv.yearOfPublication}</p>
                        </div>
                    );
                })
            }

            <div>
                <input type='text' placeholder='Interstellar' onChange={(event) => {
                    setmovieSearched(event.target.value);
                }} />
                <button onClick={() => {
                    fetchMovie({
                        variables: {
                            name: movieSearched
                        }
                    })
                }}>
                    Fetch Data
                </button>
            </div>

            <div>
                {movieSearchedData && (
                    <div>
                        <h1>MovieName: {movieSearchedData.movie.name}</h1>
                        <h1>In Theaters: {movieSearchedData.movie.isInTheaters ? "Yes" : "No"}</h1>
                        <h1>
                            Year Of Publication: {movieSearchedData.movie.yearOfPublication}
                        </h1>{" "}
                    </div>
                )}
                {movieError && <p>There is some errors occured: {movieError}</p>}
            </div>
        </div>
    )
}
