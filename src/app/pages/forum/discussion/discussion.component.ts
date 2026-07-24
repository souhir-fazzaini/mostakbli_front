import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-discussion',
  templateUrl: './discussion.component.html',
  styleUrls: ['./discussion.component.scss']
})
export class DiscussionComponent implements OnInit {
  discussions: any[] = [];
  newTitle: string = '';
  newContent: string = '';
  newComment: string = '';
  authorName: string = '';

  constructor() {}

  ngOnInit() {
  }

  addDiscussion() {
    if (this.newTitle && this.newContent) {
      this.newTitle = '';
      this.newContent = '';
    }
  }

  addComment(discussionId: number) {
    if (this.newComment && this.authorName) {
      this.newComment = '';
      this.authorName = '';
    }
  }


}
