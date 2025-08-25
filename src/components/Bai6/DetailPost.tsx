import React, { Component } from 'react'

interface IPost {
    id: number,
    title: string,
    content: string,
    author: string
}

interface IProps {
    post: IPost;
}


export default class DetailPost extends Component<IProps> {
  render() {
    const { post } = this.props;
    return (
      <div>
        <p><b>Id:</b> {post.id}</p>
        <p><b>Title:</b> {post.title}</p>
        <p><b>Content:</b> {post.content}</p>
        <p><b>Author:</b> {post.author}</p>
        <hr />
      </div>
    );
  }
}