# Umoja Community: Design Document

Umoja Community is a platform where people join communities, share posts,
and organise events.

## 1. User Stories

1. As a visitor, I can register an account so I can join communities.
2. As a member, I can browse and search communities by name so I can find ones that interest me.
3. As a member, I can view a community's details so I can decide whether to join.
4. As a member, I can join or leave a community so I control what I follow.
5. As a member, I can post updates inside a community I belong to so I can share with others.
6. As a member, I can create a community so people can gather around a topic.
7. As a community admin, I can remove posts and members so the space stays safe.
8. As a community admin, I can create events so members can meet and attend.
9. As a platform admin, I can suspend users or communities that break the rules.

## 2. Roles

**Platform level**

- **Admin**: manages all users and communities; can suspend or delete anything.
- **Member**: a registered user; can create, join and leave communities and post.

**Community level**

- **Community Admin**: created or was promoted in a community; manages members, posts and events in it.
- **Community Member**: belongs to a community; can read, post and join events in it.

## 3. Entities

| Entity | Fields |
|---|---|
| User | id, name, email, passwordHash, role (admin \| member), createdAt |
| Community | id, name, description, type (public \| private), createdAt |
| Membership | id, userId, communityId, role (admin \| member), joinedAt |
| Post | id, communityId, authorId, title, content, createdAt |
| Event | id, communityId, title, description, location, startsAt, createdBy |

Relationships: a User has many Memberships; a Community has many Memberships,
Posts and Events; a Post belongs to one Community and one User (author).

## 4. API

All routes are prefixed with `/api`.

| Method | Endpoint | Description | Access | Status codes |
|---|---|---|---|---|
| POST | /auth/register | Register a user | Public | 201, 400 |
| POST | /auth/login | Log in, receive token | Public | 200, 401 |
| GET | /communities?search= | List communities, optionally filter by name | Member | 200 |
| GET | /communities/:id | Get one community | Member | 200, 404 |
| POST | /communities | Create a community | Member | 201, 400 |
| POST | /communities/:id/join | Join a community | Member | 201, 404 |
| DELETE | /communities/:id/leave | Leave a community | Member | 204, 404 |
| GET | /communities/:id/posts | List posts in a community | Community Member | 200, 404 |
| POST | /communities/:id/posts | Create a post | Community Member | 201, 400 |
| POST | /communities/:id/events | Create an event | Community Admin | 201, 403 |
| DELETE | /users/:id | Suspend or delete a user | Admin | 204, 403 |

**Week 1 implements only the three `/communities` endpoints (list, get one, create).**
Storage is an in-memory array inside `CommunitiesService`; it resets on restart and
is replaced by MongoDB next week without changing the controller.
