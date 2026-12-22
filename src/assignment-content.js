/**
 * Separately reviewed public assignment content; never import private scan bodies.
 * Each record is bound to {assignmentId: approved feed ID, version: feed version,
 * subject, topic, reviewed:true, reviewed_on:'YYYY-MM-DD', prompt,
 * steps?: string[], solution?: {paragraphs?:string[],steps?:string[]},
 * solutions?: course-notes solution[],
 * source_refs: actual approved public document ID/SHA references}.
 * Prompt-only / text-only solutions may have source_refs:[]: the reviewed exact
 * assignment ID + version is their provenance, never a fabricated file hash.
 * A changed feed version requires a fresh review. References must belong to the
 * exact topic's published materials. An assignment version is not a file SHA.
 */
// Reviewed JSON sources: modules/course-notes/assignments/*.json.
// Keep the browser registry equal to their records, sorted by assignmentId.
export const reviewedAssignmentContent = Object.freeze([
  {
    "assignmentId": "2e7f82d0ff06467fea05cd06bbf62825d6c3f03f47d786e1c90d738b7242782c",
    "prompt": "As promised, please find the article attached that we started to read today during class on one native student's take on the history of Thanksgiving. Read it and answer the questions on the second attached document as well. Once finished, please bring the document with the answers to the questions to our next class so I can give you credit.\n\nAs usual, just let me know if you have any questions!\n\nAttached worksheet\n1) Why did the author feel uncomfortable during Thanksgiving celebrations at elementary school?\n2) What was the significance of the first Thanksgiving in 1621, according to the article?\n3) How did the Wampanoag people help the Pilgrims survive?\n4) Why did the relationship between Indigenous peoples and European settlers eventually deteriorate?\n5) What does the author suggest people should do to make Thanksgiving more meaningful?\n6) Do you think schools should change the way they teach children about Thanksgiving? Why or why not?\n7) How important is it for modern societies to acknowledge historical injustices, even when they happened hundreds of years ago?",
    "reviewed": true,
    "reviewed_on": "2026-11-30",
    "solution": {
      "paragraphs": [
        "Explained model study answers to the complete seven-question worksheet. Questions 1–5 interpret Jeremy Harley’s guest opinion It’s Time to Move Past the Thanksgiving Myth (27 November 2024); this is not a separate historical fact check or an official teacher key. Read the article yourself. The positions in questions 6–7 are examples to adapt, not statements of your personal opinion. Article attribution and publisher link: https://nativenewsonline.net/opinion/it-s-time-to-move-past-the-thanksgiving-myth/ .",
        "1) Why did the author feel uncomfortable during Thanksgiving celebrations at elementary school?",
        "He felt excluded: classmates performed simplified Indigenous stereotypes, while the lesson presented peaceful cooperation and ignored his community’s suffering. Nobody asked for his perspective.",
        "Explanation: Connect the classroom activities with the missing Indigenous voice; it was more than disliking a holiday.",
        "2) What was the significance of the first Thanksgiving in 1621, according to the article?",
        "The article presents the 1621 meal as a temporary accommodation between the Wampanoag and the Pilgrims, rather than evidence of lasting equality or harmony.",
        "Explanation: This is the author’s interpretation. A shared meal should not be treated as proof that later colonial relationships were peaceful.",
        "3) How did the Wampanoag people help the Pilgrims survive?",
        "They shared practical knowledge about obtaining food and living in the local environment, including farming, hunting and finding their way around.",
        "Explanation: Name the concrete help described, rather than merely saying that they were friendly.",
        "4) Why did the relationship between Indigenous peoples and European settlers eventually deteriorate?",
        "According to the author, settlers increasingly wanted Indigenous land and ignored agreements once Indigenous assistance was less useful to them. Dispossession and violence undermined cooperation.",
        "Explanation: Explain the change from mutual dependence to unequal power; avoid presenting all Indigenous communities as one interchangeable group.",
        "5) What does the author suggest people should do to make Thanksgiving more meaningful?",
        "He recommends learning from Indigenous communities, investigating local history and reflecting on continuing harms. He still celebrates with his family, so his proposal is informed reflection rather than simply abolishing Thanksgiving.",
        "Explanation: Include both historical learning and listening to living communities; notice the final paragraphs’ distinction between changing understanding and abandoning family traditions.",
        "6) Do you think schools should change the way they teach children about Thanksgiving? Why or why not?",
        "One possible response: yes. Lessons should include Indigenous accounts alongside familiar traditions, explain the later conflicts and avoid costume stereotypes. Children can discuss gratitude while also asking whose experiences a story leaves out.",
        "Explanation: This is an example argument, not the learner’s personal opinion or a uniquely correct answer. Support your own view with a specific example from the article.",
        "7) How important is it for modern societies to acknowledge historical injustices, even when they happened hundreds of years ago?",
        "One possible response: acknowledging past injustice matters because it can explain present relationships and challenge misleading public stories. Recognition should involve listening to affected communities and examining evidence, rather than assuming that an apology alone resolves every harm.",
        "Explanation: This is a model position open to reasoned disagreement. Distinguish historical responsibility from blaming every person alive today, and explain your reasoning."
      ],
      "steps": [
        "Read the complete article, keeping track of the author’s perspective.",
        "Answer all five comprehension questions using the article.",
        "Review the two model discussion positions and develop your own supported answers.",
        "Bring the document with your answers to the next class. Nothing has been submitted to Moodle."
      ]
    },
    "solutions": [
      {
        "id": "thanksgiving-article-study-answers",
        "title": "Thanksgiving original worksheet — completed model answers",
        "format": "docx",
        "sha256": "5c91ac80e103784c4e98ff30c0c1dc59f078efe53dd39e03d59ee58a86f7a599",
        "size": 7697,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/5c91ac80e103784c4e98ff30c0c1dc59f078efe53dd39e03d59ee58a86f7a599.docx",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 1"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 2"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 3"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 4"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 5"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 1"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 2"
          }
        ]
      }
    ],
    "source_refs": [
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 1",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 2",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 3",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 4",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 5",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 1",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 2",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
      }
    ],
    "subject": "area-studies",
    "topic": "section-57ebae4359c71a17acb53e96ea8717bd",
    "version": "55c17cd319a95f522eaa427aedde98c163ae9cbffd30943dc5b40010ea893fc8",
    "language": "en",
    "items": [
      {
        "id": "thanksgiving-question-1",
        "prompt": "Why did the author feel uncomfortable during Thanksgiving celebrations at elementary school?",
        "answer": "He felt excluded: classmates performed simplified Indigenous stereotypes, while the lesson presented peaceful cooperation and ignored his community’s suffering. Nobody asked for his perspective.",
        "explanation": "Connect the classroom activities with the missing Indigenous voice; it was more than disliking a holiday.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 1",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      },
      {
        "id": "thanksgiving-question-2",
        "prompt": "What was the significance of the first Thanksgiving in 1621, according to the article?",
        "answer": "The article presents the 1621 meal as a temporary accommodation between the Wampanoag and the Pilgrims, rather than evidence of lasting equality or harmony.",
        "explanation": "This is the author’s interpretation. A shared meal should not be treated as proof that later colonial relationships were peaceful.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 2",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      },
      {
        "id": "thanksgiving-question-3",
        "prompt": "How did the Wampanoag people help the Pilgrims survive?",
        "answer": "They shared practical knowledge about obtaining food and living in the local environment, including farming, hunting and finding their way around.",
        "explanation": "Name the concrete help described, rather than merely saying that they were friendly.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 3",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      },
      {
        "id": "thanksgiving-question-4",
        "prompt": "Why did the relationship between Indigenous peoples and European settlers eventually deteriorate?",
        "answer": "According to the author, settlers increasingly wanted Indigenous land and ignored agreements once Indigenous assistance was less useful to them. Dispossession and violence undermined cooperation.",
        "explanation": "Explain the change from mutual dependence to unequal power; avoid presenting all Indigenous communities as one interchangeable group.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 4",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      },
      {
        "id": "thanksgiving-question-5",
        "prompt": "What does the author suggest people should do to make Thanksgiving more meaningful?",
        "answer": "He recommends learning from Indigenous communities, investigating local history and reflecting on continuing harms. He still celebrates with his family, so his proposal is informed reflection rather than simply abolishing Thanksgiving.",
        "explanation": "Include both historical learning and listening to living communities; notice the final paragraphs’ distinction between changing understanding and abandoning family traditions.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 5",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      },
      {
        "id": "thanksgiving-question-6",
        "prompt": "Do you think schools should change the way they teach children about Thanksgiving? Why or why not?",
        "answer": "One possible response: yes. Lessons should include Indigenous accounts alongside familiar traditions, explain the later conflicts and avoid costume stereotypes. Children can discuss gratitude while also asking whose experiences a story leaves out.",
        "explanation": "This is an example argument, not the learner’s personal opinion or a uniquely correct answer. Support your own view with a specific example from the article.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 1",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      },
      {
        "id": "thanksgiving-question-7",
        "prompt": "How important is it for modern societies to acknowledge historical injustices, even when they happened hundreds of years ago?",
        "answer": "One possible response: acknowledging past injustice matters because it can explain present relationships and challenge misleading public stories. Recognition should involve listening to affected communities and examining evidence, rather than assuming that an apology alone resolves every harm.",
        "explanation": "This is a model position open to reasoned disagreement. Distinguish historical responsibility from blaming every person alive today, and explain your reasoning.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 2",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "388c23412e6d71ff7777c0e5c560c07bb8eed4b4f1b0f993b6ca6a01ea928f99",
    "version": "11ad4ee7ac33de19f3cb52e2b1b56d0d7b4337b3e191ac3a39cea239cea94e90",
    "subject": "area-studies",
    "topic": "section-57ebae4359c71a17acb53e96ea8717bd",
    "reviewed": true,
    "reviewed_on": "2026-11-30",
    "prompt": "As promised, please find the article attached that we started to read today during class on one native student's take on the history of Thanksgiving. Read it and answer the questions on the second attached document as well. Once finished, please bring the document with the answers to the questions to our next class so I can give you credit.\n\nAs usual, just let me know if you have any questions!\n\nAttached worksheet\n1) Why did the author feel uncomfortable during Thanksgiving celebrations at elementary school?\n2) What was the significance of the first Thanksgiving in 1621, according to the article?\n3) How did the Wampanoag people help the Pilgrims survive?\n4) Why did the relationship between Indigenous peoples and European settlers eventually deteriorate?\n5) What does the author suggest people should do to make Thanksgiving more meaningful?\n6) Do you think schools should change the way they teach children about Thanksgiving? Why or why not?\n7) How important is it for modern societies to acknowledge historical injustices, even when they happened hundreds of years ago?",
    "solution": {
      "paragraphs": [
        "Explained model study answers to the complete seven-question worksheet. Questions 1–5 interpret Jeremy Harley’s guest opinion It’s Time to Move Past the Thanksgiving Myth (27 November 2024); this is not a separate historical fact check or an official teacher key. Read the article yourself. The positions in questions 6–7 are examples to adapt, not statements of your personal opinion. Article attribution and publisher link: https://nativenewsonline.net/opinion/it-s-time-to-move-past-the-thanksgiving-myth/ .",
        "1) Why did the author feel uncomfortable during Thanksgiving celebrations at elementary school?",
        "He felt excluded: classmates performed simplified Indigenous stereotypes, while the lesson presented peaceful cooperation and ignored his community’s suffering. Nobody asked for his perspective.",
        "Explanation: Connect the classroom activities with the missing Indigenous voice; it was more than disliking a holiday.",
        "2) What was the significance of the first Thanksgiving in 1621, according to the article?",
        "The article presents the 1621 meal as a temporary accommodation between the Wampanoag and the Pilgrims, rather than evidence of lasting equality or harmony.",
        "Explanation: This is the author’s interpretation. A shared meal should not be treated as proof that later colonial relationships were peaceful.",
        "3) How did the Wampanoag people help the Pilgrims survive?",
        "They shared practical knowledge about obtaining food and living in the local environment, including farming, hunting and finding their way around.",
        "Explanation: Name the concrete help described, rather than merely saying that they were friendly.",
        "4) Why did the relationship between Indigenous peoples and European settlers eventually deteriorate?",
        "According to the author, settlers increasingly wanted Indigenous land and ignored agreements once Indigenous assistance was less useful to them. Dispossession and violence undermined cooperation.",
        "Explanation: Explain the change from mutual dependence to unequal power; avoid presenting all Indigenous communities as one interchangeable group.",
        "5) What does the author suggest people should do to make Thanksgiving more meaningful?",
        "He recommends learning from Indigenous communities, investigating local history and reflecting on continuing harms. He still celebrates with his family, so his proposal is informed reflection rather than simply abolishing Thanksgiving.",
        "Explanation: Include both historical learning and listening to living communities; notice the final paragraphs’ distinction between changing understanding and abandoning family traditions.",
        "6) Do you think schools should change the way they teach children about Thanksgiving? Why or why not?",
        "One possible response: yes. Lessons should include Indigenous accounts alongside familiar traditions, explain the later conflicts and avoid costume stereotypes. Children can discuss gratitude while also asking whose experiences a story leaves out.",
        "Explanation: This is an example argument, not the learner’s personal opinion or a uniquely correct answer. Support your own view with a specific example from the article.",
        "7) How important is it for modern societies to acknowledge historical injustices, even when they happened hundreds of years ago?",
        "One possible response: acknowledging past injustice matters because it can explain present relationships and challenge misleading public stories. Recognition should involve listening to affected communities and examining evidence, rather than assuming that an apology alone resolves every harm.",
        "Explanation: This is a model position open to reasoned disagreement. Distinguish historical responsibility from blaming every person alive today, and explain your reasoning."
      ],
      "steps": [
        "Read the complete article, keeping track of the author’s perspective.",
        "Answer all five comprehension questions using the article.",
        "Review the two model discussion positions and develop your own supported answers.",
        "Bring the document with your answers to the next class. Nothing has been submitted to Moodle."
      ]
    },
    "source_refs": [
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 1"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 2"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 3"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 4"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 5"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 1"
      },
      {
        "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
        "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
        "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 2"
      }
    ],
    "solutions": [
      {
        "id": "thanksgiving-article-study-answers",
        "title": "Thanksgiving original worksheet — completed model answers",
        "format": "docx",
        "sha256": "5c91ac80e103784c4e98ff30c0c1dc59f078efe53dd39e03d59ee58a86f7a599",
        "size": 7697,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/5c91ac80e103784c4e98ff30c0c1dc59f078efe53dd39e03d59ee58a86f7a599.docx",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 1"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 2"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 3"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 4"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 5"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 1"
          },
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 2"
          }
        ]
      }
    ],
    "language": "en",
    "items": [
      {
        "id": "thanksgiving-question-1",
        "prompt": "Why did the author feel uncomfortable during Thanksgiving celebrations at elementary school?",
        "answer": "He felt excluded: classmates performed simplified Indigenous stereotypes, while the lesson presented peaceful cooperation and ignored his community’s suffering. Nobody asked for his perspective.",
        "explanation": "Connect the classroom activities with the missing Indigenous voice; it was more than disliking a holiday.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 1"
          }
        ]
      },
      {
        "id": "thanksgiving-question-2",
        "prompt": "What was the significance of the first Thanksgiving in 1621, according to the article?",
        "answer": "The article presents the 1621 meal as a temporary accommodation between the Wampanoag and the Pilgrims, rather than evidence of lasting equality or harmony.",
        "explanation": "This is the author’s interpretation. A shared meal should not be treated as proof that later colonial relationships were peaceful.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 2"
          }
        ]
      },
      {
        "id": "thanksgiving-question-3",
        "prompt": "How did the Wampanoag people help the Pilgrims survive?",
        "answer": "They shared practical knowledge about obtaining food and living in the local environment, including farming, hunting and finding their way around.",
        "explanation": "Name the concrete help described, rather than merely saying that they were friendly.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 3"
          }
        ]
      },
      {
        "id": "thanksgiving-question-4",
        "prompt": "Why did the relationship between Indigenous peoples and European settlers eventually deteriorate?",
        "answer": "According to the author, settlers increasingly wanted Indigenous land and ignored agreements once Indigenous assistance was less useful to them. Dispossession and violence undermined cooperation.",
        "explanation": "Explain the change from mutual dependence to unequal power; avoid presenting all Indigenous communities as one interchangeable group.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 4"
          }
        ]
      },
      {
        "id": "thanksgiving-question-5",
        "prompt": "What does the author suggest people should do to make Thanksgiving more meaningful?",
        "answer": "He recommends learning from Indigenous communities, investigating local history and reflecting on continuing harms. He still celebrates with his family, so his proposal is informed reflection rather than simply abolishing Thanksgiving.",
        "explanation": "Include both historical learning and listening to living communities; notice the final paragraphs’ distinction between changing understanding and abandoning family traditions.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 1, question 5"
          }
        ]
      },
      {
        "id": "thanksgiving-question-6",
        "prompt": "Do you think schools should change the way they teach children about Thanksgiving? Why or why not?",
        "answer": "One possible response: yes. Lessons should include Indigenous accounts alongside familiar traditions, explain the later conflicts and avoid costume stereotypes. Children can discuss gratitude while also asking whose experiences a story leaves out.",
        "explanation": "This is an example argument, not the learner’s personal opinion or a uniquely correct answer. Support your own view with a specific example from the article.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 1"
          }
        ]
      },
      {
        "id": "thanksgiving-question-7",
        "prompt": "How important is it for modern societies to acknowledge historical injustices, even when they happened hundreds of years ago?",
        "answer": "One possible response: acknowledging past injustice matters because it can explain present relationships and challenge misleading public stories. Recognition should involve listening to affected communities and examining evidence, rather than assuming that an apology alone resolves every harm.",
        "explanation": "This is a model position open to reasoned disagreement. Distinguish historical responsibility from blaming every person alive today, and explain your reasoning.",
        "source_refs": [
          {
            "id": "59198fe8b258a8ad4b2bb27a78ce52b581b6de10bf809bda5f9a2484e4366226",
            "sha256": "0f6f6b99cc019ff6da097caf99045de9d61ae7074618e480842b080e42d91105",
            "locator": "THANKSGIVING ARTICLE QUESTIONS, Part 2, question 2"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "39591decae9c518bee2de885978d533162b0a696dcff776cbff69a6747770d4f",
    "prompt": "Your homework is to read the rest of Flannery O'Conner's short story \"A Good Man Is Hard to Find\". We will have a basic reading check on the entire story in class on May 5th.",
    "reviewed": true,
    "reviewed_on": "2026-11-28",
    "solution": {
      "paragraphs": [
        "Study preparation for the reading, not an official answer key to the actual reading check. The assignment requires you to finish reading the whole story yourself; it contains no questions or file to complete. The practice questions below are newly written study exercises. Nothing is submitted to Moodle.",
        "Reading check date: The original description announces a reading check on May 5 without a year. This does not establish a new test date. The separate activity deadline in the metadata was changed to 20 November 2026 at 10:20 Prague time. That date is historical; it does not indicate whether you personally read or submitted anything.",
        "From the family trip to the crash: The family travels from Atlanta towards Florida, although the grandmother would prefer Tennessee. She secretly brings her cat. Later, her story about hidden silver excites the children and persuades Bailey to take a detour towards an old house.",
        "From the family trip to the crash: The house she remembers is in Tennessee, not Georgia. Her sudden realization makes her move the luggage; the cat jumps onto Bailey’s shoulder and the car crashes. Her manipulation causes the detour, while the cat immediately triggers the crash.",
        "Help turns into danger: After the crash, three armed men arrive. The grandmother recognizes their leader as the Misfit, whom she has read about in the newspaper. His companions take the family members into the woods; gunshots and subsequent events indicate their deaths. The grandmother is eventually left alone with the Misfit.",
        "Help turns into danger: She tries to persuade him by appealing to respectable origins, good manners, prayer and money. At the end, she addresses him as one of her own children and touches his shoulder; he shoots her. Polite manners sharply contrast with violence in this scene.",
        "What does being good mean? The grandmother repeatedly associates goodness with social standing and the past, yet she lies and her nostalgia includes racial prejudice. The story tests her assessment of herself: pleasant manners are not evidence of goodness.",
        "What does being good mean? The Misfit explains his nickname through the mismatch between his wrongdoing and his punishment. His disputed account of his past is not an independently verified narrative fact.",
        "What does being good mean? The grandmother’s final touch can be read as a moment of compassion and recognition of shared humanity. This interpretation rests on her sudden change in address; it does not establish that the Misfit accepts religious conversion. His final response to his companion challenges his earlier idea that cruelty brings pleasure."
      ],
      "steps": [
        "Original practice question 1 — Where does the family intend to go, and where would the grandmother prefer to travel? Answer: The planned destination is Florida; the grandmother would prefer east Tennessee. Explanation: Distinguish the family’s original plan from her preference and the later detour.",
        "Original practice question 2 — How does the grandmother persuade the children to support the detour? Answer: She invents a secret-panel story suggesting that hidden family silver could still be in the old house. Explanation: The narrator explicitly identifies this claim as untrue; the prospect of a discovery excites the children.",
        "Original practice question 3 — What mistake does she realize just before the crash? Answer: The remembered house is in Tennessee, not Georgia. Explanation: Her startled movement upsets the luggage; the concealed cat escapes and jumps on Bailey.",
        "Original practice question 4 — Why is identifying the arriving driver as the Misfit dangerous? Answer: The grandmother reveals that she recognizes the escaped criminal, and he indicates that this recognition worsens the family’s position. Explanation: Do not confuse the three armed men with ordinary rescuers.",
        "Original practice question 5 — Which two companions act with the Misfit? Answer: Bobby Lee and Hiram. Explanation: They take family members into the woods while the Misfit remains with the grandmother.",
        "Original practice question 6 — Why does he call himself the Misfit? Answer: He believes that his wrongdoing and the punishment he has suffered do not correspond. Explanation: This is his explanation of himself, not proof that he is innocent or that his account of the past is reliable.",
        "Original practice question 7 — What happens when the grandmother touches his shoulder? Answer: He recoils and shoots her. Explanation: The touch may suggest a sudden recognition of shared humanity, but the violent response is the stated event. Keep interpretation separate from action.",
        "Original practice question 8 — Does the ending establish that the Misfit has become a good man? Answer: No. His final response complicates his earlier connection between cruelty and pleasure, but the story does not establish redemption or lasting reform. Explanation: A change in tone is evidence for discussion, not proof of moral transformation."
      ]
    },
    "source_refs": [],
    "steps": [
      "Finish reading the story in an authorised school source.",
      "Without looking back, recall the main events and the causes of the detour and crash.",
      "Support each interpretation with specific events and distinguish it from the characters’ claims."
    ],
    "subject": "american-literature",
    "topic": "section-b1211e24ac753b629e528c0fc039f0ca",
    "version": "2659bcfb685c3b7b3315d2f9ecd04f28b2ddf4de86cf2b9e393574f137c1db32",
    "language": "en"
  },
  {
    "assignmentId": "46ff78e508d382da32b50287e51e16fb3e7220b49bca233ec81f0615c4dd86e9",
    "version": "0240a8a1a25621ff573719ebe4b0fafed9a5bc7b3e5e73be6538e496b82754f6",
    "subject": "chemistry",
    "topic": "section-edb6d4d4a4196dfa9657c0a8a0e93029",
    "reviewed": true,
    "reviewed_on": "2026-11-30",
    "prompt": "Zopakujte si chemickou reakci aminokyselin - vznik peptidové vazby.\n\n1) Do sešitu zapište reakci fenylalaninu s alaninem, glycinem, valinem a cysteinem. Výsledkem je peptid Phe-Ala-Gly-Val-Cys. Zapište celou rovnici, určete druh peptidu, pojmenujte jej. Označte N a C konec a peptidovou vazbu.\n\n2) Do sešitu zapište reakci serinu s alaninem a glycinem. Výsledkem je peptid Ser-Ala-Gly. Zapište celou rovnici, určete druh peptidu, pojmenujte jej. Označte N a C konec a peptidovou vazbu.\n\n3) Vysvětlete amfion, izoelektrický bod, podobu peptidové vazby a mezi jakými skupinami vzniká.",
    "solution": {
      "paragraphs": [
        "Vzorové studijní řešení. Pořadí aminokyselin čteme od N-konce k C-konci zleva doprava. Ve vzorcích je C₆H₅ fenylový kruh, C(=O) karbonylová skupina; hranaté závorky [C(=O)–NH] pouze vyznačují peptidovou skupinu, nejsou další částí molekuly.",
        "1) Phe–Ala–Gly–Val–Cys: úplná školní kondenzační rovnice v neiontové formě: H₂N–CH(CH₂–C₆H₅)–C(=O)–OH + H₂N–CH(CH₃)–C(=O)–OH + H₂N–CH₂–C(=O)–OH + H₂N–CH[CH(CH₃)₂]–C(=O)–OH + H₂N–CH(CH₂–SH)–C(=O)–OH → H₂N–CH(CH₂–C₆H₅)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–[C(=O)–NH]–CH[CH(CH₃)₂]–[C(=O)–NH]–CH(CH₂–SH)–C(=O)–OH + 4 H₂O.",
        "Postranní řetězce v daném pořadí jsou Phe: –CH₂–C₆H₅; Ala: –CH₃; Gly: –H, proto je v páteři –CH₂–; Val: –CH(CH₃)₂; Cys: –CH₂–SH. Při tvorbě peptidu je zachováme. Cysteinová skupina –SH zde nevytváří peptidovou vazbu.",
        "Výsledkem je lineární pentapeptid, tedy oligopeptid z pěti aminokyselinových zbytků. Název: fenylalanylalanylglycylvalylcystein. Pro čitelnost rozděleno: fenylalanyl–alanyl–glycyl–valyl–cystein. První čtyři zbytky mají zakončení -yl, poslední zůstává cystein.",
        "N-konec pentapeptidu je vlevo: volná aminová skupina H₂N– u fenylalaninového zbytku. C-konec je vpravo: volná karboxylová skupina –C(=O)–OH cysteinového zbytku. Čtyři peptidové vazby jsou mezi Phe/Ala, Ala/Gly, Gly/Val a Val/Cys. U každé vyznačené skupiny [C(=O)–NH] je vlastní peptidovou vazbou spojení karbonylového uhlíku s dusíkem, C–N.",
        "2) Ser–Ala–Gly: úplná školní kondenzační rovnice v neiontové formě: H₂N–CH(CH₂–OH)–C(=O)–OH + H₂N–CH(CH₃)–C(=O)–OH + H₂N–CH₂–C(=O)–OH → H₂N–CH(CH₂–OH)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–C(=O)–OH + 2 H₂O.",
        "Postranní řetězce jsou Ser: –CH₂–OH; Ala: –CH₃; Gly: –H. Hydroxyl postranního řetězce serinu zůstává zachován; spojení v zadaném peptidu vznikají mezi hlavními aminovými a karboxylovými skupinami.",
        "Výsledkem je lineární tripeptid, tedy oligopeptid ze tří aminokyselinových zbytků. Název: serylalanylglycin, pro čitelnost seryl–alanyl–glycin. N-konec je volná H₂N– skupina serinového zbytku vlevo, C-konec volná –C(=O)–OH glycinového zbytku vpravo. Dvě peptidové vazby leží mezi Ser/Ala a Ala/Gly; v obou [C(=O)–NH] označ spojení C–N.",
        "Kontrola vody: otevřený řetězec z n aminokyselinových zbytků obsahuje n − 1 spojení. Pět zbytků proto dává čtyři peptidové vazby a 4 H₂O, tři zbytky dvě vazby a 2 H₂O. V neiontovém školním zápisu se na každém spojení formálně odebere OH z karboxylu a H z aminové skupiny.",
        "Připojené řešení používá amfiontové zápisy. Stejné produkty tedy můžeš zapsat jako H₃N⁺–CH(CH₂–C₆H₅)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–[C(=O)–NH]–CH[CH(CH₃)₂]–[C(=O)–NH]–CH(CH₂–SH)–COO⁻ a H₃N⁺–CH(CH₂–OH)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–COO⁻. Označení N- a C-konce ani počet peptidových vazeb se tím nemění. Protonace závisí na pH; tento zápis nepředstavuje jedinou formu za všech podmínek.",
        "3) Amfion neboli zwitterion je částice nesoucí současně kladný a záporný náboj, které dávají celkově nulový náboj. Jednoduchý zápis aminokyseliny bez další nabité postranní skupiny je H₃N⁺–CH(R)–COO⁻. Není to molekula bez nábojů: NH₃⁺ a COO⁻ jsou nabité současně.",
        "Izoelektrický bod pI je hodnota pH, při níž má daná aminokyselina nebo peptid nulový průměrný výsledný elektrický náboj. Neznamená to nepřítomnost lokálních nábojů ani univerzálně pH 7. Různé aminokyseliny a peptidy mají různé pI. V zadání se pI nevypočítává a nepřebíráme jednu číselnou hodnotu pro všechny látky.",
        "Peptidová skupina má podobu –C(=O)–NH–. V tomto úkolu vzniká mezi karboxylovou skupinou jedné α-aminokyseliny a aminovou skupinou následující α-aminokyseliny. Vlastní peptidová vazba je amidové spojení C–N, nikoli vodíková vazba nebo spojení dvou postranních řetězců.",
        "Rovnice vyjadřují školní formální kondenzační model. Neznamenají, že pouhé smíchání volných aminokyselin ve vodě samo vytvoří právě zadanou sekvenci. Pro tento úkol zapisujeme předepsané pořadí a bilanci odštěpené vody."
      ],
      "steps": [
        "Zapiš aminokyseliny v pořadí od N-konce k C-konci a doplň všechny postranní řetězce.",
        "Spoj sousední hlavní karboxylové a aminové skupiny; každé nové –C(=O)–NH– vyznač a zachovej volné koncové skupiny.",
        "Doplň 4 H₂O u pentapeptidu a 2 H₂O u tripeptidu. Urči počet zbytků, přesný název a N- i C-konec.",
        "Vysvětli současné náboje amfiontu, význam pI a rozdíl mezi celou peptidovou skupinou a vlastní vazbou C–N."
      ]
    },
    "source_refs": [
      {
        "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
        "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
        "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 3
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 6
      }
    ],
    "solutions": [
      {
        "id": "aminokyseliny-peptidy-reseni",
        "title": "Aminokyseliny — vypracované zadání s původními rovnicemi",
        "format": "pdf",
        "sha256": "04eb617ba4c4c3a2cd1f412ee75cb72f55be2825aecee0254c4b6026b99073d8",
        "size": 2245771,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/04eb617ba4c4c3a2cd1f412ee75cb72f55be2825aecee0254c4b6026b99073d8.pdf",
        "source_refs": [
          {
            "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
            "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
            "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 3
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 6
          }
        ]
      }
    ],
    "language": "cs",
    "items": [
      {
        "id": "peptides-q1",
        "prompt": "1) Do sešitu zapište reakci fenylalaninu s alaninem, glycinem, valinem a cysteinem. Výsledkem je peptid Phe-Ala-Gly-Val-Cys. Zapište celou rovnici, určete druh peptidu, pojmenujte jej. Označte N a C konec a peptidovou vazbu.",
        "answer": "1) Phe–Ala–Gly–Val–Cys: úplná školní kondenzační rovnice v neiontové formě: H₂N–CH(CH₂–C₆H₅)–C(=O)–OH + H₂N–CH(CH₃)–C(=O)–OH + H₂N–CH₂–C(=O)–OH + H₂N–CH[CH(CH₃)₂]–C(=O)–OH + H₂N–CH(CH₂–SH)–C(=O)–OH → H₂N–CH(CH₂–C₆H₅)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–[C(=O)–NH]–CH[CH(CH₃)₂]–[C(=O)–NH]–CH(CH₂–SH)–C(=O)–OH + 4 H₂O.\n\nVýsledkem je lineární pentapeptid, tedy oligopeptid z pěti aminokyselinových zbytků. Název: fenylalanylalanylglycylvalylcystein. Pro čitelnost rozděleno: fenylalanyl–alanyl–glycyl–valyl–cystein. První čtyři zbytky mají zakončení -yl, poslední zůstává cystein.\n\nN-konec pentapeptidu je vlevo: volná aminová skupina H₂N– u fenylalaninového zbytku. C-konec je vpravo: volná karboxylová skupina –C(=O)–OH cysteinového zbytku. Čtyři peptidové vazby jsou mezi Phe/Ala, Ala/Gly, Gly/Val a Val/Cys. U každé vyznačené skupiny [C(=O)–NH] je vlastní peptidovou vazbou spojení karbonylového uhlíku s dusíkem, C–N.",
        "explanation": "Podklad již obsahuje ručně vypracovanou rovnici. Všechny postranní řetězce zachováme, včetně cysteinového -SH. Kroužky označují celé peptidové skupiny; vlastní vazba je spojení karbonylového uhlíku s dusíkem. U otevřeného řetězce platí 5 - 1 = 4. Postranní řetězce v daném pořadí jsou Phe: –CH₂–C₆H₅; Ala: –CH₃; Gly: –H, proto je v páteři –CH₂–; Val: –CH(CH₃)₂; Cys: –CH₂–SH. Při tvorbě peptidu je zachováme. Cysteinová skupina –SH zde nevytváří peptidovou vazbu. Kontrola vody: otevřený řetězec z n aminokyselinových zbytků obsahuje n − 1 spojení. Pět zbytků proto dává čtyři peptidové vazby a 4 H₂O, tři zbytky dvě vazby a 2 H₂O. V neiontovém školním zápisu se na každém spojení formálně odebere OH z karboxylu a H z aminové skupiny. Rovnice vyjadřují školní formální kondenzační model. Neznamenají, že pouhé smíchání volných aminokyselin ve vodě samo vytvoří právě zadanou sekvenci. Pro tento úkol zapisujeme předepsané pořadí a bilanci odštěpené vody.",
        "source_refs": [
          {
            "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
            "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
            "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 3
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 6
          }
        ]
      },
      {
        "id": "peptides-q2",
        "prompt": "2) Do sešitu zapište reakci serinu s alaninem a glycinem. Výsledkem je peptid Ser-Ala-Gly. Zapište celou rovnici, určete druh peptidu, pojmenujte jej. Označte N a C konec a peptidovou vazbu.",
        "answer": "2) Ser–Ala–Gly: úplná školní kondenzační rovnice v neiontové formě: H₂N–CH(CH₂–OH)–C(=O)–OH + H₂N–CH(CH₃)–C(=O)–OH + H₂N–CH₂–C(=O)–OH → H₂N–CH(CH₂–OH)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–C(=O)–OH + 2 H₂O.\n\nVýsledkem je lineární tripeptid, tedy oligopeptid ze tří aminokyselinových zbytků. Název: serylalanylglycin, pro čitelnost seryl–alanyl–glycin. N-konec je volná H₂N– skupina serinového zbytku vlevo, C-konec volná –C(=O)–OH glycinového zbytku vpravo. Dvě peptidové vazby leží mezi Ser/Ala a Ala/Gly; v obou [C(=O)–NH] označ spojení C–N.",
        "explanation": "Podklad již obsahuje ručně vypracovanou rovnici. Serinový postranní -OH zůstává zachován. Ionizace volných konců nemění pořadí ani počet vazeb: 3 - 1 = 2. Postranní řetězce jsou Ser: –CH₂–OH; Ala: –CH₃; Gly: –H. Hydroxyl postranního řetězce serinu zůstává zachován; spojení v zadaném peptidu vznikají mezi hlavními aminovými a karboxylovými skupinami. Připojené řešení používá amfiontové zápisy. Stejné produkty tedy můžeš zapsat jako H₃N⁺–CH(CH₂–C₆H₅)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–[C(=O)–NH]–CH[CH(CH₃)₂]–[C(=O)–NH]–CH(CH₂–SH)–COO⁻ a H₃N⁺–CH(CH₂–OH)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–COO⁻. Označení N- a C-konce ani počet peptidových vazeb se tím nemění. Protonace závisí na pH; tento zápis nepředstavuje jedinou formu za všech podmínek.",
        "source_refs": [
          {
            "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
            "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
            "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 3
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 6
          }
        ]
      },
      {
        "id": "peptides-q3",
        "prompt": "3) Vysvětlete amfion, izoelektrický bod, podobu peptidové vazby a mezi jakými skupinami vzniká.",
        "answer": "3) Amfion neboli zwitterion je částice nesoucí současně kladný a záporný náboj, které dávají celkově nulový náboj. Jednoduchý zápis aminokyseliny bez další nabité postranní skupiny je H₃N⁺–CH(R)–COO⁻. Není to molekula bez nábojů: NH₃⁺ a COO⁻ jsou nabité současně.\n\nIzoelektrický bod pI je hodnota pH, při níž má daná aminokyselina nebo peptid nulový průměrný výsledný elektrický náboj. Neznamená to nepřítomnost lokálních nábojů ani univerzálně pH 7. Různé aminokyseliny a peptidy mají různé pI. V zadání se pI nevypočítává a nepřebíráme jednu číselnou hodnotu pro všechny látky.\n\nPeptidová skupina má podobu –C(=O)–NH–. V tomto úkolu vzniká mezi karboxylovou skupinou jedné α-aminokyseliny a aminovou skupinou následující α-aminokyseliny. Vlastní peptidová vazba je amidové spojení C–N, nikoli vodíková vazba nebo spojení dvou postranních řetězců.",
        "explanation": "Lokální náboje nezmizí ani při nulovém výsledném náboji. Protonace závisí na pH. Rovnice jsou školní formální kondenzační model, nikoli tvrzení, že pouhé smíchání aminokyselin ve vodě samo vytvoří danou sekvenci.",
        "source_refs": [
          {
            "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
            "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
            "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 3
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 6
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "5bb355064e90f08c938ed9ef92088118656746ae91ef1d1706dca5ec14f120a6",
    "language": "en",
    "prompt": "As promised during class today, you will be taking your quiz on the Northeast region of the US next week!\n\nAs usual, the material could come from my lectures, the slides, or any of the articles, videos, etc. that we've covered in class or done for homework. Regarding the slides, the ones we covered were between 15-56. If you see any slides there that are blocked out or that we didn't cover, then they of course won't appear on the quiz. You should of course know all the state names and capitals in the Northeast and be able to label them on the map as well.\n\nHave a great rest of your week, and as usual, just let me know if you have any questions.",
    "reviewed": true,
    "reviewed_on": "2026-12-07",
    "solutions": [],
    "source_refs": [],
    "steps": [
      "Review the teacher’s slides 15–56, leaving out slides that are blocked out or were not covered in your class.",
      "Review your class lecture notes and the articles, videos and homework materials actually covered. The announcement does not give a complete list of those items.",
      "Practise identifying all the Northeast states and their capitals, and labelling the states on a map. Use the teacher’s course materials to determine the exact regional list.",
      "The Moodle deadline is 8 December 2026 at 14:35 Prague time. The announcement does not specify the test’s start time.",
      "Full slide-by-slide revision notes are not yet available here. The announcement provides the scope to study and contains no actual quiz questions or answer key."
    ],
    "subject": "area-studies",
    "topic": "section-57ebae4359c71a17acb53e96ea8717bd",
    "version": "ecde193f96af5aff06cff48ec3edd21a4ff12e1b3a20dd8596c18469bb8d34ad"
  },
  {
    "assignmentId": "99ed656180873ac2cc7c65124c31bd4f51db31cc40f08e07228c60812d40b9d5",
    "version": "418f4db7cc213895b8d7e630291dafbfc34a9ef54114b0302a2b064c1bf1819f",
    "subject": "law",
    "topic": "section-18f24af8ad07b35c95116fcfcfc78dee",
    "language": "en",
    "reviewed": true,
    "reviewed_on": "2026-12-21",
    "prompt": "If you weren't in class - you can go through the case.",
    "steps": [
      "Identify the classroom case or reading referred to in the instructions. The captured text does not name the case.",
      "A case-specific model solution can be linked after that identity is verified. The separately listed Hendricks worksheet has its own reviewed answers, but its connection to this Moodle activity is not established."
    ],
    "source_refs": []
  },
  {
    "assignmentId": "a522dbb1e50f18b64cfc3b91a02c1913b0c8034b26d199eb8541a30a0ccd0caf",
    "version": "660998e6aa4d8b7a10afc4cf23ced0b164506a9f23cb8b72cb3c45c6d9bf8431",
    "subject": "area-studies",
    "topic": "section-17a30bffaa4a18aa8702ebe923c2a7fc",
    "language": "en",
    "reviewed": true,
    "source_refs": [
      {
        "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
        "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
        "page": 1
      },
      {
        "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
        "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
        "page": 2
      }
    ],
    "items": [
      {
        "id": "civil-rights-1",
        "prompt": "African Americans secured passage of civil rights legislation by\na. Electing African-Americans to the United States Congress\nb. Working through the court system and mass protests\nc. Using violence to get their rights",
        "answer": "b. Working through the court system and mass protests.",
        "explanation": "The reading presents court challenges by the NAACP and nonviolent mass action as complementary methods. It does not identify violence or simply electing members of Congress as the answer.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-2",
        "prompt": "The Civil Rights Act of 1964\na. Promoted the election of African-Americans to public office\nb. Was signed into law by President John F. Kennedy\nc. Prohibited discrimination based on race, religion, national origin, and gender",
        "answer": "c. Prohibited discrimination based on race, religion, national origin, and gender.",
        "explanation": "This is the best option in the worksheet. President Lyndon B. Johnson, not Kennedy, signed the act in 1964. Legal precision: different titles covered different settings; Title VII included sex discrimination in employment, whereas Title II addressed race, color, religion and national origin in covered public accommodations. Source check: National Archives: Civil Rights Act, Titles II and VII — https://www.archives.gov/milestone-documents/civil-rights-act.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-3",
        "prompt": "The goal of the Montgomery Bus Boycott of 1955 was to protest segregation on city buses by\na. Placing political pressure on the city leaders to outlaw segregation.\nb. Putting economic pressure on the city bus company\nc. Threatening several class action lawsuits against the city",
        "answer": "b. Putting economic pressure on the city bus company.",
        "explanation": "A boycott means refusing to buy or use a service. Walking and carpools reduced bus fares, creating economic pressure to end segregated seating. Court action also mattered, but the question asks about the boycott's method.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-4",
        "prompt": "Look at the chart to the right. The changes are a direct result of\na. The Supreme Court decision in Brown vs. Board of Education\nb. The Civil Rights Act of 1964\nc. Voting Rights Act of 1965",
        "answer": "c. Voting Rights Act of 1965.",
        "explanation": "The chart concerns voter registration, the area directly addressed by the act. The reading links the removal of discriminatory voting barriers and federal registration work to increased registration. For example, the worksheet shows Alabama rising from 66,000 registered African-American voters in 1960 to 250,000 in 1966. The chart supports the increase; it does not by itself prove that every change had only one cause.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-5",
        "prompt": "\"I have been arrested on a charge of parading without a permit.  Now, there is nothing wrong in having an ordinance which requires a permit for a parade.  But such an ordinance becomes unjust when it is used to maintain segregation and to deny citizens the First-Amendment privilege of peaceful assembly and protest.\"\n\nIn this quote, Martin Luther King Jr. is explaining his justification for\na. Practicing civil disobedience\nb. Organizing a bus boycott\nc. Using speeches to get his messages out",
        "answer": "a. Practicing civil disobedience.",
        "explanation": "King distinguishes a general permit rule from its unjust use to enforce segregation and prevent peaceful protest. Deliberately disobeying such an unjust restriction is civil disobedience. The quotation is not specifically about refusing to ride buses.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-6",
        "prompt": "Which of the events of the Civil Rights Movement stated in the text had the most impact on America and why?",
        "answer": "Illustrative model argument: the Voting Rights Act of 1965 had the greatest impact when impact is measured by access to political participation. By removing discriminatory voting barriers and enabling federal registration work, it helped more African Americans influence who governed them. The worksheet's Alabama and Mississippi figures show large increases in registration between 1960 and 1966. Voting could also help communities press for further reforms. This is one defensible judgement, not an objective ranking or the student's personal view; a well-supported argument for another event could also be valid.",
        "explanation": "The argument states a criterion, selects an event, gives evidence and explains why the change mattered. The student can choose a different event and justify that choice with the text.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-7",
        "prompt": "What was the role and impact of Martin Luther King Jr.?",
        "answer": "Martin Luther King Jr. was a leading organizer and public advocate of nonviolent civil rights protest. He helped lead the Montgomery Bus Boycott and delivered the “I Have a Dream” speech at the 1963 March on Washington. His leadership helped mobilize participants, draw national attention to injustice and build support for civil rights legislation. His explanation of civil disobedience defended peaceful resistance to unjust restrictions. He worked within a wider movement involving the NAACP, local organizers and many ordinary people; he did not secure the reforms alone.",
        "explanation": "The answer links his actions to their effects while recognizing the wider movement. It does not attribute acts of Congress or court judgements to King personally.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-8",
        "prompt": "Explain the relationship between these two court cases: Brown v. Board of Education and Plessy v. Ferguson. (Use other resources if necessary.)",
        "answer": "Plessy v. Ferguson (1896) upheld a Louisiana law requiring racial separation in railway travel and accepted the “separate but equal” doctrine. Brown v. Board of Education (1954) rejected that doctrine in public education: racially segregated public schools violated the Fourteenth Amendment's Equal Protection Clause even if their physical facilities were equal. Brown therefore repudiated the use of Plessy's principle to justify segregated public schools. It was a major reversal of the legal basis of segregation, not an immediate end to every form of segregation.",
        "explanation": "Compare the original setting, the legal principle and Brown's specific public-school holding. Sources: National Archives, Plessy judgement and Brown opinion, especially Brown's discussion of equal protection and public education. Source check: National Archives: Plessy v. Ferguson (1896) — https://www.archives.gov/milestone-documents/plessy-v-ferguson; National Archives: Brown v. Board of Education (1954) — https://www.archives.gov/milestone-documents/brown-v-board-of-education.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      }
    ],
    "reviewed_on": "2026-12-19",
    "prompt": "Just a reminder to complete the Civil Rights Movement reading we did in class today with the answers to the questions on the back of the page and bring it to our next class so I can give you full credit.\nFor those of you who missed today, I'm also attaching a copy of it here.\n\nOriginal worksheet instructions:\nRead the following information on the Civil Rights Movement in the United States in the 1950’s and 60’s. Look up any words that you are unsure of, and use all information to answer all of the questions that follow. Please submit the answers in an online submission on Moodle.Working through the court system and mass protest, Americans changed public opinion and secured the passage of civil rights. The National Association for the Advancement of Colored People  had challenged segregation in the courts in the Brown v Board of Education case and continued to challenge segregation in other public areas.  The association had a long history of working to overturn the Plessy v. Ferguson decision of ‘separate-but-equal. The NAACP, working with others, was involved in a number of court cases and protests which led to changes in policy. A turning point in the movement for civil rights for African Americans was the Montgomery Bus Boycott which began at the end of 1955. In Montgomery, Alabama, as in other places, African Americans were forced to sit in the back of public buses or give up their seats if there wasn't a spot for a white person to sit. Rosa Parks challenged the law and was arrested. A young pastor, Dr. Martin Luther King, Jr. was then chosen to lead the fight to boycott the buses. Many African Americans used the bus system, so the boycott severely hurt the economy. The boycott lasted for over a year. African Americans walked to work (an extreme hardship) or organized carpools to make their point. In 1956, the courts declared segregation on Alabama buses to be illegal. Another major event which drew attention to the cause was the 1963 March on Washington. At the march in Washington D.C., Dr Martin Luther King, Jr. gave a speech called \"I Have a Dream\" which inspired blacks and white alike.  The march helped influence public opinion to support civil rights legislation.  The march also demonstrated the power of nonviolent, mass protest.President Johnson was president when much of the legislation to give more rights to African Americans was passed. The Civil Rights Act of 1964 officially prohibited discrimination based on race, color, religion, gender, or national origin.  The act desegregated public places (e.g., hotels, restaurants, movie theaters).  Johnson also helped to  pass the Voting Rights Act of 1965.  The act outlawed literacy tests and other means of keeping African Americans from voting. .  Federal registrars were sent to the South to register voters.  The act resulted in an increase in African American voters.Despite the passage of legislation, there was continued institutional racism, and African Americans were still denied rights. African Americans were not the only ones who wanted protections under the law. Although the Civil Rights Act of 1964 addressed a broad scope of discrimination, the discrimination against people with disabilities would not be addressed until 1973 with the passage of Section 504 of the Rehabilitation Act of 1973.  Section 504 of the Rehabilitation Act of 1973 prohibits discrimination on the basis of disability in federal programs and by recipients of federal financial assistance.  The Individuals with Disabilities Education Act (IDEA), requires that all children with disabilities receive a free, appropriate public education in the least restrictive environment",
    "steps": [
      "Read the passage and check unfamiliar vocabulary before comparing your work with the eight model answers.",
      "Question 6 is an illustrative argument. Adapt it to your own supported judgement rather than treating it as your personal view.",
      "The Moodle reminder asks you to bring the work to the next class. The worksheet also mentions an online Moodle submission; both original instructions are preserved.",
      "This is a study model, not an official answer key or a claim that you have read, attended, brought or submitted the work. Nothing is submitted by this website."
    ],
    "solutions": [
      {
        "id": "civil-rights-model-docx",
        "title": "Civil Rights Movement — filled original worksheet with model answers",
        "format": "docx",
        "sha256": "4f225246a5fb1f380e0ca3af616ce53dad82027b63a7a1590b26330d388be58a",
        "size": 3266275,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/4f225246a5fb1f380e0ca3af616ce53dad82027b63a7a1590b26330d388be58a.docx",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-model-pdf",
        "title": "Civil Rights Movement — filled model answers (PDF)",
        "format": "pdf",
        "sha256": "31ed4a898685a6c7cd91f590917352e2528509b8dd9b28bec561b55a5142955f",
        "size": 264325,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/31ed4a898685a6c7cd91f590917352e2528509b8dd9b28bec561b55a5142955f.pdf",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "a927a951628dcfe0f60ec18c6080045ad26fe9bba7cb4fdbec0ec8333f01996e",
    "version": "c83bdbe1614181718827dfba7948aa50726384552d620c4723401b3f57785f3a",
    "subject": "law",
    "topic": "section-3d8f7cfa5ee0ecaf0ce59a91c894a586",
    "reviewed": true,
    "reviewed_on": "2026-11-30",
    "prompt": "Please complete the reading and worksheet for our next class. You can get the paper from me or use the files in this section.\nSubmit here if you will be absent on 3.12, otherwise, bring to class.\n\nAttached worksheet\n1) What is the primary goal and purpose of the ICC and ICJ?\n2) In what ways do the ICJ and ICC contribute to maintaining peace and accountability in the world?\n3) How did the events of World War II influence the creation of both the ICJ and ICC?\n4) What is an International Criminal Tribunal? What kinds of crimes do they hear?\n5) Why do you think the ICJ’s rulings are often described as “nonbinding”? What challenges might this create in enforcing its decisions?\n6) The ICC acts only when a country is “unable or unwilling” to prosecute war crimes. What are some possible reasons a nation might be unwilling to prosecute its own citizens?\n7) What are the advantages/disadvantages of having an international court settle disputes between nations?\n8) Do you think having two separate international courts (ICJ and ICC) makes global justice more effective or more complicated? Explain your reasoning.",
    "solution": {
      "paragraphs": [
        "Illustrative study answers to the eight worksheet questions. Answers and explanations are in English. These are model arguments, not an official answer key, a claim of completed personal reading, or the learner’s personal opinion. The submission instruction depends on absence on 3 December; attendance is unknown.",
        "1) What is the primary goal and purpose of the ICC and ICJ?",
        "The ICJ settles legal disputes between states under international law and gives advisory opinions requested by authorized UN bodies. It is the UN’s principal judicial organ. The ICC determines individual criminal responsibility for genocide, crimes against humanity, war crimes and, under special conditions, aggression. It complements national criminal justice systems. Neither court is a general world appeals court.",
        "Explanation: The ICJ concerns states; the ICC concerns individual criminal responsibility. Both are based in The Hague, but they are separate institutions. ICC jurisdiction and admissibility requirements must also be met.",
        "Primary verification: UN Charter Chapter XIV, Articles 92–96 — https://www.un.org/en/about-us/un-charter/chapter-14; ICC How the Court works, jurisdiction and cooperation — https://www.icc-cpi.int/about/how-the-court-works",
        "2) In what ways do the ICJ and ICC contribute to maintaining peace and accountability in the world?",
        "The ICJ offers a legal route for resolving interstate disputes instead of escalating them through force and clarifies international obligations. The ICC can investigate and try individuals where its legal requirements are met, helping reduce impunity. Their contribution depends on fair proceedings and state cooperation; neither court can guarantee peace or prevent every crime.",
        "Explanation: These are potential contributions, not guaranteed results. For example, the ICC has no police force of its own and relies on states for arrests and cooperation.",
        "Primary verification: UN Charter Chapter XIV, Articles 92–96 — https://www.un.org/en/about-us/un-charter/chapter-14; ICC How the Court works, jurisdiction and cooperation — https://www.icc-cpi.int/about/how-the-court-works",
        "3) How did the events of World War II influence the creation of both the ICJ and ICC?",
        "The destruction of World War II strengthened the drive for a UN system of peaceful dispute settlement. The ICJ was established in 1945 and began work in 1946, succeeding an earlier international court. The Nuremberg and Tokyo trials demonstrated that individuals could face international criminal proceedings. They were an important historical influence, but the ICC was created much later: its Rome Statute was adopted in 1998 and entered into force in 2002. Later atrocities and the ad hoc tribunals also shaped that development.",
        "Explanation: Distinguish historical influence from the date of establishment. The ICJ was established immediately after the war; the ICC was not. The Nuremberg and Tokyo tribunals were not the ICC.",
        "Primary verification: UN Audiovisual Library, international courts and tribunals — https://legal.un.org/avl/jurisprudence.html; ICRC International criminal justice institutions — https://www.icrc.org/en/document/international-criminal-justice-institutions-0; ICC Rome Statute, adoption and entry into force — https://www.icc-cpi.int/publications/core-legal-texts/rome-statute-international-criminal-court",
        "4) What is an International Criminal Tribunal? What kinds of crimes do they hear?",
        "An international criminal tribunal is a court established through an international legal instrument to try individuals accused of specified international crimes. Its founding statute defines the offences and its geographic and time limits. For example, the former Yugoslavia and Rwanda tribunals dealt with genocide, crimes against humanity and serious violations of humanitarian law within their respective mandates. Many tribunals are temporary or situation-specific; the ICC is a permanent court.",
        "Explanation: A tribunal cannot hear every offence everywhere. Its statute defines its mandate. International criminal proceedings concern individuals, rather than ordinary disputes between two states.",
        "Primary verification: ICRC International criminal justice institutions — https://www.icrc.org/en/document/international-criminal-justice-institutions-0",
        "5) Why do you think the ICJ’s rulings are often described as “nonbinding”? What challenges might this create in enforcing its decisions?",
        "The premise needs a distinction: ICJ judgments in contentious cases are legally binding on the parties in that case and are final. Advisory opinions are generally nonbinding, although legally influential. Difficulty enforcing a binding judgment does not make it nonbinding. If a party fails to comply, the other party may turn to the UN Security Council under Article 94; action is discretionary and political disagreement can obstruct it. Advisory opinions normally rely on the requesting body and states to give them practical effect.",
        "Explanation: The question overgeneralizes. Legal force and practical enforcement are different. Article 59 of the ICJ Statute limits a judgment’s binding force to the parties and that particular case; it does not make the judgment nonbinding on them.",
        "Primary verification: ICJ Statute, Articles 34,36,59,60 — https://www.un.org/en/about-us/un-charter/statute-of-the-international-court-of-justice; ICJ Frequently asked questions, judgments and advisory opinions — https://www.icj-cij.org/frequently-asked-questions; UN Charter Chapter XIV, Articles 92–96 — https://www.un.org/en/about-us/un-charter/chapter-14",
        "6) The ICC acts only when a country is “unable or unwilling” to prosecute war crimes. What are some possible reasons a nation might be unwilling to prosecute its own citizens?",
        "Possible reasons include shielding political or military leaders, protecting allies, fear of exposing a government’s own involvement, or pressure on judges and witnesses. A sham proceeding might be used to protect the suspect. These are hypothetical explanations, not accusations against every state. The Rome Statute distinguishes unwillingness, such as shielding or unjustified delay, from inability caused by a collapsed or unavailable justice system. Complementarity is only one requirement: ICC jurisdiction and the other admissibility conditions must also be satisfied.",
        "Explanation: These are illustrative reasons, not a claim about a particular country. Unwillingness differs from a lack of capacity. The ICC assesses the genuineness of domestic proceedings using legal criteria; it does not automatically replace domestic courts.",
        "Primary verification: Rome Statute, Articles 17 and 112; UN treaty text — https://legal.un.org/icc/statute/99_corr/cstatute.htm; ICC How the Court works, jurisdiction and cooperation — https://www.icc-cpi.int/about/how-the-court-works",
        "7) What are the advantages/disadvantages of having an international court settle disputes between nations?",
        "Advantages include an independent legal forum, reasoned decisions and a peaceful alternative to coercion. A common legal process may help states clarify rights and duties. Disadvantages include cost, delay, jurisdictional limits and dependence on compliance. States must have accepted the ICJ’s jurisdiction through an applicable legal basis; UN membership alone is not blanket consent to every dispute. A legally strong judgment may still face practical enforcement obstacles.",
        "Explanation: This is an illustrative assessment. Balance legal benefits against practical limits. Consent to jurisdiction may already follow from a treaty; it need not be given afresh after every dispute arises.",
        "Primary verification: ICJ Statute, Articles 34,36,59,60 — https://www.un.org/en/about-us/un-charter/statute-of-the-international-court-of-justice; UN Charter Chapter XIV, Articles 92–96 — https://www.un.org/en/about-us/un-charter/chapter-14",
        "8) Do you think having two separate international courts (ICJ and ICC) makes global justice more effective or more complicated? Explain your reasoning.",
        "One defensible view is that separate courts improve specialization: the ICJ addresses state disputes, while the ICC deals with individual criminal responsibility. Different procedures suit these different tasks. The arrangement also makes the system harder to navigate and requires cooperation. One could favour keeping the separate mandates while explaining their boundaries clearly; combining them would not by itself solve consent, jurisdiction or enforcement problems.",
        "Explanation: This is a model argument, not the student’s personal opinion. Another conclusion can be defended if it accurately distinguishes the courts’ functions and explains the trade-offs.",
        "Primary verification: UN Charter Chapter XIV, Articles 92–96 — https://www.un.org/en/about-us/un-charter/chapter-14; ICC How the Court works, jurisdiction and cooperation — https://www.icc-cpi.int/about/how-the-court-works"
      ],
      "steps": [
        "Read the assigned information and distinguish ICJ state disputes from ICC individual prosecutions.",
        "Answer all eight questions; use the corrected distinction between binding judgments and generally nonbinding advisory opinions in question 5.",
        "Review the illustrative opinion in question 8 and formulate your own supported view.",
        "If absent on 3 December, the instruction requires Moodle submission; otherwise bring the worksheet to class. This study aid has not submitted anything."
      ]
    },
    "source_refs": [
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 1"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 2"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 3"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 4"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 5"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 6"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 7"
      },
      {
        "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
        "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
        "page": 1,
        "locator": "worksheet question 8"
      }
    ],
    "solutions": [
      {
        "id": "icc-icj-explained-study-answers",
        "title": "ICC and ICJ — completed original worksheet",
        "format": "docx",
        "sha256": "496870e74af9f2d87b2190a3b9212bb695e93ba1dd154480068f4d31c5d9fbca",
        "size": 72094,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/496870e74af9f2d87b2190a3b9212bb695e93ba1dd154480068f4d31c5d9fbca.docx",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 1"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 2"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 3"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 4"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 5"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 6"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 7"
          },
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 8"
          }
        ]
      }
    ],
    "language": "en",
    "items": [
      {
        "id": "icc-icj-q1",
        "prompt": "What is the primary goal and purpose of the ICC and ICJ?",
        "answer": "The ICJ settles legal disputes between states under international law and gives advisory opinions requested by authorized UN bodies. It is the UN’s principal judicial organ. The ICC determines individual criminal responsibility for genocide, crimes against humanity, war crimes and, under special conditions, aggression. It complements national criminal justice systems. Neither court is a general world appeals court.",
        "explanation": "The ICJ concerns states; the ICC concerns individual criminal responsibility. Both are based in The Hague, but they are separate institutions. ICC jurisdiction and admissibility requirements must also be met.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 1"
          }
        ]
      },
      {
        "id": "icc-icj-q2",
        "prompt": "In what ways do the ICJ and ICC contribute to maintaining peace and accountability in the world?",
        "answer": "The ICJ offers a legal route for resolving interstate disputes instead of escalating them through force and clarifies international obligations. The ICC can investigate and try individuals where its legal requirements are met, helping reduce impunity. Their contribution depends on fair proceedings and state cooperation; neither court can guarantee peace or prevent every crime.",
        "explanation": "These are potential contributions, not guaranteed results. For example, the ICC has no police force of its own and relies on states for arrests and cooperation.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 2"
          }
        ]
      },
      {
        "id": "icc-icj-q3",
        "prompt": "How did the events of World War II influence the creation of both the ICJ and ICC?",
        "answer": "The destruction of World War II strengthened the drive for a UN system of peaceful dispute settlement. The ICJ was established in 1945 and began work in 1946, succeeding an earlier international court. The Nuremberg and Tokyo trials demonstrated that individuals could face international criminal proceedings. They were an important historical influence, but the ICC was created much later: its Rome Statute was adopted in 1998 and entered into force in 2002. Later atrocities and the ad hoc tribunals also shaped that development.",
        "explanation": "Distinguish historical influence from the date of establishment. The ICJ was established immediately after the war; the ICC was not. The Nuremberg and Tokyo tribunals were not the ICC.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 3"
          }
        ]
      },
      {
        "id": "icc-icj-q4",
        "prompt": "What is an International Criminal Tribunal? What kinds of crimes do they hear?",
        "answer": "An international criminal tribunal is a court established through an international legal instrument to try individuals accused of specified international crimes. Its founding statute defines the offences and its geographic and time limits. For example, the former Yugoslavia and Rwanda tribunals dealt with genocide, crimes against humanity and serious violations of humanitarian law within their respective mandates. Many tribunals are temporary or situation-specific; the ICC is a permanent court.",
        "explanation": "A tribunal cannot hear every offence everywhere. Its statute defines its mandate. International criminal proceedings concern individuals, rather than ordinary disputes between two states.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 4"
          }
        ]
      },
      {
        "id": "icc-icj-q5",
        "prompt": "Why do you think the ICJ’s rulings are often described as “nonbinding”? What challenges might this create in enforcing its decisions?",
        "answer": "The premise needs a distinction: ICJ judgments in contentious cases are legally binding on the parties in that case and are final. Advisory opinions are generally nonbinding, although legally influential. Difficulty enforcing a binding judgment does not make it nonbinding. If a party fails to comply, the other party may turn to the UN Security Council under Article 94; action is discretionary and political disagreement can obstruct it. Advisory opinions normally rely on the requesting body and states to give them practical effect.",
        "explanation": "The question overgeneralizes. Legal force and practical enforcement are different. Article 59 of the ICJ Statute limits a judgment’s binding force to the parties and that particular case; it does not make the judgment nonbinding on them.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 5"
          }
        ]
      },
      {
        "id": "icc-icj-q6",
        "prompt": "The ICC acts only when a country is “unable or unwilling” to prosecute war crimes. What are some possible reasons a nation might be unwilling to prosecute its own citizens?",
        "answer": "Possible reasons include shielding political or military leaders, protecting allies, fear of exposing a government’s own involvement, or pressure on judges and witnesses. A sham proceeding might be used to protect the suspect. These are hypothetical explanations, not accusations against every state. The Rome Statute distinguishes unwillingness, such as shielding or unjustified delay, from inability caused by a collapsed or unavailable justice system. Complementarity is only one requirement: ICC jurisdiction and the other admissibility conditions must also be satisfied.",
        "explanation": "These are illustrative reasons, not a claim about a particular country. Unwillingness differs from a lack of capacity. The ICC assesses the genuineness of domestic proceedings using legal criteria; it does not automatically replace domestic courts.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 6"
          }
        ]
      },
      {
        "id": "icc-icj-q7",
        "prompt": "What are the advantages/disadvantages of having an international court settle disputes between nations?",
        "answer": "Advantages include an independent legal forum, reasoned decisions and a peaceful alternative to coercion. A common legal process may help states clarify rights and duties. Disadvantages include cost, delay, jurisdictional limits and dependence on compliance. States must have accepted the ICJ’s jurisdiction through an applicable legal basis; UN membership alone is not blanket consent to every dispute. A legally strong judgment may still face practical enforcement obstacles.",
        "explanation": "This is an illustrative assessment. Balance legal benefits against practical limits. Consent to jurisdiction may already follow from a treaty; it need not be given afresh after every dispute arises.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 7"
          }
        ]
      },
      {
        "id": "icc-icj-q8",
        "prompt": "Do you think having two separate international courts (ICJ and ICC) makes global justice more effective or more complicated? Explain your reasoning.",
        "answer": "One defensible view is that separate courts improve specialization: the ICJ addresses state disputes, while the ICC deals with individual criminal responsibility. Different procedures suit these different tasks. The arrangement also makes the system harder to navigate and requires cooperation. One could favour keeping the separate mandates while explaining their boundaries clearly; combining them would not by itself solve consent, jurisdiction or enforcement problems.",
        "explanation": "This is a model argument, not the student’s personal opinion. Another conclusion can be defended if it accurately distinguishes the courts’ functions and explains the trade-offs.",
        "source_refs": [
          {
            "id": "8b88da5d1768ca97ee9c7aacb3df29a8b7c75fc289a0e16ddd3e15c7f3efcd51",
            "sha256": "0c333c44be64d1ff2b27bbe6b667b2b9ef2f5717ca5b917d50d41575ce6f02d1",
            "page": 1,
            "locator": "worksheet question 8"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "b1a5a790d7dcee1da7a06925f6b0c99f5894341763e68e1f079b4716e9b4c703",
    "version": "2c1e524625b6c09d095849cf2556b7bb2324a8c3126edf99b47040052f5f7cd3",
    "subject": "chemistry",
    "topic": "section-edb6d4d4a4196dfa9657c0a8a0e93029",
    "reviewed": true,
    "reviewed_on": "2026-11-12",
    "prompt": "Test na aminokyseliny. Teorie - co jsou to aminokyseliny, druhy aminokyselin, obecný vzorec, vzorec ve formě amfiontu, izoelektrický bod. Rozdělení peptidy-bílkoviny. Funkce aminokyselin v organismu. Kódované aminokyseliny. Chemické reakce aminokyselin. Umět sestavit peptid, pojmenovat ho, určit peptidovou vazbu a druh peptidu, umět označit konce peptidu.",
    "solution": {
      "paragraphs": [
        "Studijní příprava podle zveřejněného rozsahu. Jde o vysvětlení uvedených pojmů a vzorové procvičení, nikoli o oficiální odpovědi na skutečné testové otázky. Oznámení neuvádí přesný den ani čas testu. Historické údaje u aktivity nepovažujeme za nově stanovený termín ani za údaj o odevzdání.",
        "Aminokyseliny jsou organické sloučeniny s aminovou a karboxylovou skupinou, základní stavební jednotky bílkovin. Pro zde probírané α-aminokyseliny používáme obecný neiontový vzorec H₂N–CH(R)–COOH. R rozlišuje postranní řetězec: glycin má R = H, alanin –CH₃, serin –CH₂–OH, cystein –CH₂–SH, valin –CH(CH₃)₂ a fenylalanin –CH₂–C₆H₅.",
        "Druhy porovnávej podle hlediska: alifatické uhlovodíkové řetězce mají např. Ala a Val; hydroxyl obsahuje Ser, síru Cys, aromatický kruh Phe. Kyselé aminokyseliny zahrnují kyselinu asparagovou a glutamovou, bazické lysin, arginin a histidin. Esenciálnost je jiné hledisko: znamená nutnost získávat aminokyselinu potravou, ne určitý tvar skupiny R.",
        "Kódované aminokyseliny jsou v tomto školním přehledu skupina 20 běžných aminokyselin, pro jejichž zabudování do bílkovin existuje genetický kód. „Kódovaná“ tedy neoznačuje zvláštní funkční skupinu. Základní funkce aminokyselin je stavební: spojují se do peptidů a bílkovin. Bílkoviny sestavené z aminokyselin mohou působit jako enzymy, tedy katalyzátory biochemických reakcí; neznamená to, že každá volná aminokyselina je katalyzátor. Chemické rozdíly jejich postranních řetězců pomáhají vysvětlit rozdílné vlastnosti výsledných řetězců.",
        "Amfion neboli zwitterion má současně kladný i záporný náboj a celkově nulový náboj. U jednoduché α-aminokyseliny bez další nabité postranní skupiny zapisujeme H₃N⁺–CH(R)–COO⁻. Nulový součet není nepřítomnost nábojů. V kyselém prostředí je ve zjednodušeném schématu H₃N⁺–CH(R)–COOH, v zásaditém H₂N–CH(R)–COO⁻. Izoelektrický bod pI je pH, při němž má daná látka nulový průměrný výsledný náboj; není univerzálně pH 7 a liší se podle látky.",
        "Peptidy i bílkoviny obsahují aminokyselinové zbytky propojené peptidovými vazbami. Kratší řetězce označujeme jako oligopeptidy, delší jako polypeptidy; bílkovinu popisujeme také podle její prostorové stavby a funkce. Pro tyto příklady je rozhodující přesný počet zbytků: tři dávají tripeptid, pět pentapeptid. Nezaměňuj počet zbytků s počtem vazeb; oba zde uvedené peptidy jsou otevřené oligopeptidy.",
        "Peptidová skupina je –C(=O)–NH– a vlastní peptidová vazba spojuje karbonylový uhlík s dusíkem (C–N). V daných α-peptidech se spojuje hlavní karboxylová skupina jedné aminokyseliny s hlavní aminovou skupinou následující. Ve školním kondenzačním modelu se na každém spojení odebere OH a H za vzniku H₂O; otevřený řetězec z n zbytků má n − 1 těchto spojení. Při zachování zadaného pořadí necháváme postranní řetězce beze změny.",
        "1) Phe–Ala–Gly–Val–Cys: úplná školní kondenzační rovnice v neiontové formě: H₂N–CH(CH₂–C₆H₅)–C(=O)–OH + H₂N–CH(CH₃)–C(=O)–OH + H₂N–CH₂–C(=O)–OH + H₂N–CH[CH(CH₃)₂]–C(=O)–OH + H₂N–CH(CH₂–SH)–C(=O)–OH → H₂N–CH(CH₂–C₆H₅)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–[C(=O)–NH]–CH[CH(CH₃)₂]–[C(=O)–NH]–CH(CH₂–SH)–C(=O)–OH + 4 H₂O. Výsledkem je lineární pentapeptid, tedy oligopeptid z pěti aminokyselinových zbytků. Název: fenylalanylalanylglycylvalylcystein. Pro čitelnost rozděleno: fenylalanyl–alanyl–glycyl–valyl–cystein. První čtyři zbytky mají zakončení -yl, poslední zůstává cystein. N-konec pentapeptidu je vlevo: volná aminová skupina H₂N– u fenylalaninového zbytku. C-konec je vpravo: volná karboxylová skupina –C(=O)–OH cysteinového zbytku. Čtyři peptidové vazby jsou mezi Phe/Ala, Ala/Gly, Gly/Val a Val/Cys. U každé vyznačené skupiny [C(=O)–NH] je vlastní peptidovou vazbou spojení karbonylového uhlíku s dusíkem, C–N.",
        "2) Ser–Ala–Gly: úplná školní kondenzační rovnice v neiontové formě: H₂N–CH(CH₂–OH)–C(=O)–OH + H₂N–CH(CH₃)–C(=O)–OH + H₂N–CH₂–C(=O)–OH → H₂N–CH(CH₂–OH)–[C(=O)–NH]–CH(CH₃)–[C(=O)–NH]–CH₂–C(=O)–OH + 2 H₂O. Výsledkem je lineární tripeptid, tedy oligopeptid ze tří aminokyselinových zbytků. Název: serylalanylglycin, pro čitelnost seryl–alanyl–glycin. N-konec je volná H₂N– skupina serinového zbytku vlevo, C-konec volná –C(=O)–OH glycinového zbytku vpravo. Dvě peptidové vazby leží mezi Ser/Ala a Ala/Gly; v obou [C(=O)–NH] označ spojení C–N.",
        "Obě rovnice čti od N-konce k C-konci. Hranaté závorky vyznačují peptidové skupiny a nejsou další chemickou součástí molekuly. V amfiontovém zápisu se volný N-konec píše H₃N⁺– a C-konec –COO⁻; vnitřní amidové skupiny zůstávají v uvedeném zápisu –C(=O)–NH–. Přiložené již ověřené PDF obsahuje obě úplná řešení, včetně iontových produktů a vyznačení vazeb. Jde o formální kondenzační model, nikoli tvrzení, že pouhé smíchání aminokyselin ve vodě samo poskytne předepsanou sekvenci."
      ],
      "steps": [
        "Bez nápovědy nakresli obecný vzorec a amfion; vysvětli R, pI a rozdíl mezi chemickým tříděním a esenciálností.",
        "Na konkrétních příkladech vysvětli kódované aminokyseliny, stavební funkci, peptid a bílkovinu.",
        "Sestav oba vzorové peptidy od N-konce k C-konci, zachovej postranní řetězce a označ každou vazbu C–N.",
        "Ověř názvy a počty: Phe–Ala–Gly–Val–Cys je pentapeptid se 4 vazbami a 4 H₂O; Ser–Ala–Gly je tripeptid se 2 vazbami a 2 H₂O."
      ]
    },
    "solutions": [
      {
        "id": "aminokyseliny-peptidy-reseni",
        "title": "Aminokyseliny — vypracované zadání s původními rovnicemi",
        "format": "pdf",
        "sha256": "04eb617ba4c4c3a2cd1f412ee75cb72f55be2825aecee0254c4b6026b99073d8",
        "size": 2245771,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/04eb617ba4c4c3a2cd1f412ee75cb72f55be2825aecee0254c4b6026b99073d8.pdf",
        "source_refs": [
          {
            "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
            "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
            "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 3
          },
          {
            "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
            "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
            "page": 6
          }
        ]
      }
    ],
    "source_refs": [
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 2
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 3
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 4
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 5
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 6
      },
      {
        "id": "f83a97b0a6a7b497852373f9cbdea73a56cd9829712d676fb748ef8009f70696",
        "sha256": "2cc2c6e39cccf9b5b828a4314fe5841fb3882890949ebee54440c80dfe0aa467",
        "page": 7
      },
      {
        "id": "0209b994ca57d64b5ba635aab2784aa77e9ff32182f43085d8655ea7fcda738f",
        "sha256": "77e0ce74fb2daff9e49b7e8fe6e2fb125514936ce979fee9b32e560e6317536f",
        "locator": "otázky ke kódovaným aminokyselinám a tvorbě peptidů"
      },
      {
        "id": "ae8ed6e348e68c331ae6bb7377c5adeef235c196d553a335407f417cb98df546",
        "sha256": "9ecc12b5eb5ae76fa4f3993bd7777c975cb561da68bbedff36434c386f2c9a83",
        "locator": "horní příklad Phe–Ala–Gly–Val–Cys a dolní příklad Ser–Ala–Gly"
      }
    ]
  },
  {
    "assignmentId": "bde17ada3c9306f502d6b405a2f70688ea7cd7249b9594436649d7412926c5e6",
    "prompt": "Vypracujte odpovědi na otázky přiložené v příloze.\n\nPřiložený pracovní list Lipidy — otázky 1–10:\n1) Co jsou to lipidy?\n2) Na jaké podskupiny dělíme lipidy?\n3) Co jsou to triacylglyceroly? - chemické složení.\n4) Jaký je rozdíl mezi triacylglycerolem a mastnou kyselinou?\n5) Jaké znáte funkce lipidů v organismu?\n6) Vysvětlete pojem esenciální mastné kyseliny. Jaké znáte dvě hlavní skupiny esenc. MK?\n7) Zapište vzorec kyseliny laurové.\n8) Dají se ze všech lipidů vyrobit mýdla? Dělíme je na nějaké skupiny?\n9) Zapište vzorec kyseliny stearové.\n10) Zapište chemický vzorec glycerolu.",
    "reviewed": true,
    "reviewed_on": "2026-11-30",
    "solution": {
      "paragraphs": [
        "Vzorové studijní řešení všech deseti otázek přiloženého pracovního listu. Úplný aktuálně přečtený popis v Moodlu žádné další požadavky neobsahuje. Nejde o oficiální učitelský klíč ani o potvrzení uživatelova odevzdání.",
        "1) Lipidy jsou chemicky rozmanitá skupina organických látek, které jsou převážně hydrofobní: ve vodě se nerozpouštějí nebo jen málo, zato se rozpouštějí v nepolárních rozpouštědlech. Nejde jen o tuky. Některé, například fosfolipidy, mají nepolární i polární část; tuto vlastnost využívají při stavbě membrán.",
        "2) Ve školním přehledu rozlišujeme triacylglyceroly (tuky), vosky, polární lipidy (např. fosfolipidy) a isoprenoidy včetně steroidů (např. cholesterolu). Podskupiny mají různé stavby i funkce; tuky jsou jen jednou skupinou lipidů.",
        "3) Triacylglyceroly jsou triestery glycerolu a tří mastných kyselin. Každá ze tří hydroxylových skupin glycerolu je spojena esterovou vazbou s acylovým zbytkem mastné kyseliny. Zjednodušená struktura je CH₂[O-C(=O)-R₁]-CH[O-C(=O)-R₂]-CH₂[O-C(=O)-R₃]. R₁, R₂ a R₃ označují uhlovodíkové řetězce; mohou být stejné i různé. Formální bilance vzniku: glycerol + 3 mastné kyseliny → triacylglycerol + 3 H₂O.",
        "4) Mastná kyselina je karboxylová kyselina s uhlovodíkovým řetězcem, obecně R-COOH; má volnou karboxylovou skupinu. Triacylglycerol je naproti tomu ester obsahující glycerolovou část a tři zbytky mastných kyselin. Mastná kyselina tedy není totéž co tuk: při esterifikaci se stává součástí triacylglycerolu a její karboxyl již není volným -COOH.",
        "5) Hlavní funkce lipidů jsou zásobní (zásobárna energie), strukturní (složky biologických membrán), ochranná (mechanická ochrana orgánů) a tepelně izolační. Různé skupiny lipidů plní různé role; nemusí všechny současně plnit tutéž funkci.",
        "6) Esenciální mastné kyseliny si lidský organismus nedokáže vytvořit v potřebné podobě, a proto je musí získat potravou. Základními zástupci jsou kyselina linolová, 18:2 n-6 (omega-6), a kyselina alfa-linolenová, 18:3 n-3 (omega-3, ALA). Dvě požadované skupiny jsou tedy omega-6 a omega-3. Ne každá mastná kyselina z těchto řad je automaticky základní esenciální MK: další jsou odvozené; u některých se podle situace rozlišuje podmíněná esencialita. Upřesnění podkladu: tvrzení na straně 7 prezentace o 20-24 uhlících není obecným pravidlem esenciality; základní LA a ALA mají 18 uhlíků. Primární ověření: NIH Office of Dietary Supplements, Omega-3 Fatty Acids - Health Professional Fact Sheet, https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/ .",
        "7) Kyselina laurová: CH₃-(CH₂)₁₀-COOH. Sumární vzorec je C₁₂H₂₄O₂. Kontrola uhlíků: 1 v koncovém CH₃ + 10 ve skupinách CH₂ + 1 v COOH = 12. Jde o nasycenou mastnou kyselinu.",
        "8) Ne, mýdlo nelze tímto způsobem vyrobit ze všech lipidů. Zmýdelnitelné lipidy mají štěpitelné esterové vazby a při zásadité hydrolýze poskytují soli mastných kyselin (mýdla); patří sem triacylglyceroly, přírodní esterové vosky a fosfolipidy s esterovými vazbami. Nezmýdelnitelné lipidy takovou esterovou část nemají - příkladem je volný cholesterol a další isoprenoidy. U triacylglycerolu proběhne: triacylglycerol + 3 NaOH → glycerol + R₁COONa + R₂COONa + R₃COONa. Vznikají soli kyselin, nikoli samotné volné mastné kyseliny; to je rozdíl oproti kyselé hydrolýze.",
        "9) Kyselina stearová: CH₃-(CH₂)₁₆-COOH. Sumární vzorec je C₁₈H₃₆O₂. Kontrola uhlíků: 1 + 16 + 1 = 18. Je to nasycená mastná kyselina; oproti laurové má o šest skupin CH₂ delší řetězec.",
        "10) Glycerol: HO-CH₂-CH(OH)-CH₂-OH, sumární vzorec C₃H₈O₃. Má tři hydroxylové skupiny, po jedné na každém uhlíku, proto je to trojsytný alkohol (propan-1,2,3-triol). Ve schématu triacylglycerolu jsou právě tyto tři -OH skupiny esterifikované."
      ]
    },
    "solutions": [
      {
        "id": "lipidy-vypracovane-otazky",
        "title": "Lipidy — vyplněný původní pracovní list s vysvětlením",
        "format": "docx",
        "sha256": "bf5f0aa7b785116eea099a9cadbe14c8eebcd0b11ecaf385341c33851c709d22",
        "size": 14435,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/bf5f0aa7b785116eea099a9cadbe14c8eebcd0b11ecaf385341c33851c709d22.docx",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      }
    ],
    "source_refs": [
      {
        "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
        "locator": "celý pracovní list, otázky 1–10",
        "page": 1,
        "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
      },
      {
        "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
        "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
        "page": 2,
        "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
      }
    ],
    "steps": [
      "Přečti všech deset otázek v přiloženém pracovním listu.",
      "Odpovědi s vysvětlením jsou uvedeny níže a ve skutečném vypracovaném souboru DOCX. Výsledek je vzorové studijní řešení, nikoli odevzdání za uživatele."
    ],
    "subject": "chemistry",
    "topic": "section-e50b1d9503439050a4b416599d3b6a19",
    "version": "5598e6c41cf3c6a81968491742feaa7cbaa37cc77b3508af10137d4daa7d7e25",
    "language": "cs",
    "items": [
      {
        "answer": "Lipidy jsou chemicky rozmanitá skupina organických látek, které jsou převážně hydrofobní: ve vodě se nerozpouštějí nebo jen málo, zato se rozpouštějí v nepolárních rozpouštědlech.",
        "explanation": "Nejde jen o tuky. Některé, například fosfolipidy, mají nepolární i polární část; tuto vlastnost využívají při stavbě membrán.",
        "id": "lipids-q1",
        "prompt": "Co jsou to lipidy?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Ve školním přehledu rozlišujeme triacylglyceroly (tuky), vosky, polární lipidy (např. fosfolipidy) a isoprenoidy včetně steroidů (např. cholesterolu).",
        "explanation": "Podskupiny mají různé stavby i funkce; tuky jsou jen jednou skupinou lipidů.",
        "id": "lipids-q2",
        "prompt": "Na jaké podskupiny dělíme lipidy?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Triacylglyceroly jsou triestery glycerolu a tří mastných kyselin.",
        "explanation": "Každá ze tří hydroxylových skupin glycerolu je spojena esterovou vazbou s acylovým zbytkem mastné kyseliny. Zjednodušená struktura je CH₂[O-C(=O)-R₁]-CH[O-C(=O)-R₂]-CH₂[O-C(=O)-R₃]. R₁, R₂ a R₃ označují uhlovodíkové řetězce; mohou být stejné i různé. Formální bilance vzniku: glycerol + 3 mastné kyseliny → triacylglycerol + 3 H₂O.",
        "id": "lipids-q3",
        "prompt": "Co jsou to triacylglyceroly? - chemické složení.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Mastná kyselina je karboxylová kyselina s uhlovodíkovým řetězcem, obecně R-COOH; má volnou karboxylovou skupinu. Triacylglycerol je naproti tomu ester obsahující glycerolovou část a tři zbytky mastných kyselin.",
        "explanation": "Mastná kyselina tedy není totéž co tuk: při esterifikaci se stává součástí triacylglycerolu a její karboxyl již není volným -COOH.",
        "id": "lipids-q4",
        "prompt": "Jaký je rozdíl mezi triacylglycerolem a mastnou kyselinou?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Hlavní funkce lipidů jsou zásobní (zásobárna energie), strukturní (složky biologických membrán), ochranná (mechanická ochrana orgánů) a tepelně izolační.",
        "explanation": "Různé skupiny lipidů plní různé role; nemusí všechny současně plnit tutéž funkci.",
        "id": "lipids-q5",
        "prompt": "Jaké znáte funkce lipidů v organismu?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Esenciální mastné kyseliny si lidský organismus nedokáže vytvořit v potřebné podobě, a proto je musí získat potravou. Základními zástupci jsou kyselina linolová, 18:2 n-6 (omega-6), a kyselina alfa-linolenová, 18:3 n-3 (omega-3, ALA). Dvě požadované skupiny jsou tedy omega-6 a omega-3.",
        "explanation": "Ne každá mastná kyselina z těchto řad je automaticky základní esenciální MK: další jsou odvozené; u některých se podle situace rozlišuje podmíněná esencialita. Upřesnění podkladu: tvrzení na straně 7 prezentace o 20-24 uhlících není obecným pravidlem esenciality; základní LA a ALA mají 18 uhlíků. Primární ověření: NIH Office of Dietary Supplements, Omega-3 Fatty Acids - Health Professional Fact Sheet, https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/ .",
        "id": "lipids-q6",
        "prompt": "Vysvětlete pojem esenciální mastné kyseliny. Jaké znáte dvě hlavní skupiny esenc.MK?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Kyselina laurová: CH₃-(CH₂)₁₀-COOH. Sumární vzorec je C₁₂H₂₄O₂.",
        "explanation": "Kontrola uhlíků: 1 v koncovém CH₃ + 10 ve skupinách CH₂ + 1 v COOH = 12. Jde o nasycenou mastnou kyselinu.",
        "id": "lipids-q7",
        "prompt": "Zapište vzorec kyseliny laurové.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Ne, mýdlo nelze tímto způsobem vyrobit ze všech lipidů. Zmýdelnitelné lipidy mají štěpitelné esterové vazby a při zásadité hydrolýze poskytují soli mastných kyselin (mýdla); patří sem triacylglyceroly, přírodní esterové vosky a fosfolipidy s esterovými vazbami. Nezmýdelnitelné lipidy takovou esterovou část nemají - příkladem je volný cholesterol a další isoprenoidy.",
        "explanation": "U triacylglycerolu proběhne: triacylglycerol + 3 NaOH → glycerol + R₁COONa + R₂COONa + R₃COONa. Vznikají soli kyselin, nikoli samotné volné mastné kyseliny; to je rozdíl oproti kyselé hydrolýze.",
        "id": "lipids-q8",
        "prompt": "Dají se ze všech lipidů vyrobit mýdla? Dělíme je na nějaké skupiny?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Kyselina stearová: CH₃-(CH₂)₁₆-COOH. Sumární vzorec je C₁₈H₃₆O₂.",
        "explanation": "Kontrola uhlíků: 1 + 16 + 1 = 18. Je to nasycená mastná kyselina; oproti laurové má o šest skupin CH₂ delší řetězec.",
        "id": "lipids-q9",
        "prompt": "Zapište vzorec kyseliny stearové.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Glycerol: HO-CH₂-CH(OH)-CH₂-OH, sumární vzorec C₃H₈O₃.",
        "explanation": "Má tři hydroxylové skupiny, po jedné na každém uhlíku, proto je to trojsytný alkohol (propan-1,2,3-triol). Ve schématu triacylglycerolu jsou právě tyto tři -OH skupiny esterifikované.",
        "id": "lipids-q10",
        "prompt": "Zapište chemický vzorec glycerolu.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "bde17ada3c9306f502d6b405a2f70688ea7cd7249b9594436649d7412926c5e6",
    "prompt": "Vypracujte odpovědi na otázky přiložené v příloze.\n\nPřiložený pracovní list Lipidy — otázky 1–10:\n1) Co jsou to lipidy?\n2) Na jaké podskupiny dělíme lipidy?\n3) Co jsou to triacylglyceroly? - chemické složení.\n4) Jaký je rozdíl mezi triacylglycerolem a mastnou kyselinou?\n5) Jaké znáte funkce lipidů v organismu?\n6) Vysvětlete pojem esenciální mastné kyseliny. Jaké znáte dvě hlavní skupiny esenc. MK?\n7) Zapište vzorec kyseliny laurové.\n8) Dají se ze všech lipidů vyrobit mýdla? Dělíme je na nějaké skupiny?\n9) Zapište vzorec kyseliny stearové.\n10) Zapište chemický vzorec glycerolu.",
    "reviewed": true,
    "reviewed_on": "2026-12-12",
    "solution": {
      "paragraphs": [
        "Vzorové studijní řešení všech deseti otázek přiloženého pracovního listu. Úplný aktuálně přečtený popis v Moodlu žádné další požadavky neobsahuje. Nejde o oficiální učitelský klíč ani o potvrzení uživatelova odevzdání.",
        "1) Lipidy jsou chemicky rozmanitá skupina organických látek, které jsou převážně hydrofobní: ve vodě se nerozpouštějí nebo jen málo, zato se rozpouštějí v nepolárních rozpouštědlech. Nejde jen o tuky. Některé, například fosfolipidy, mají nepolární i polární část; tuto vlastnost využívají při stavbě membrán.",
        "2) Ve školním přehledu rozlišujeme triacylglyceroly (tuky), vosky, polární lipidy (např. fosfolipidy) a isoprenoidy včetně steroidů (např. cholesterolu). Podskupiny mají různé stavby i funkce; tuky jsou jen jednou skupinou lipidů.",
        "3) Triacylglyceroly jsou triestery glycerolu a tří mastných kyselin. Každá ze tří hydroxylových skupin glycerolu je spojena esterovou vazbou s acylovým zbytkem mastné kyseliny. Zjednodušená struktura je CH₂[O-C(=O)-R₁]-CH[O-C(=O)-R₂]-CH₂[O-C(=O)-R₃]. R₁, R₂ a R₃ označují uhlovodíkové řetězce; mohou být stejné i různé. Formální bilance vzniku: glycerol + 3 mastné kyseliny → triacylglycerol + 3 H₂O.",
        "4) Mastná kyselina je karboxylová kyselina s uhlovodíkovým řetězcem, obecně R-COOH; má volnou karboxylovou skupinu. Triacylglycerol je naproti tomu ester obsahující glycerolovou část a tři zbytky mastných kyselin. Mastná kyselina tedy není totéž co tuk: při esterifikaci se stává součástí triacylglycerolu a její karboxyl již není volným -COOH.",
        "5) Hlavní funkce lipidů jsou zásobní (zásobárna energie), strukturní (složky biologických membrán), ochranná (mechanická ochrana orgánů) a tepelně izolační. Různé skupiny lipidů plní různé role; nemusí všechny současně plnit tutéž funkci.",
        "6) Esenciální mastné kyseliny si lidský organismus nedokáže vytvořit v potřebné podobě, a proto je musí získat potravou. Základními zástupci jsou kyselina linolová, 18:2 n-6 (omega-6), a kyselina alfa-linolenová, 18:3 n-3 (omega-3, ALA). Dvě požadované skupiny jsou tedy omega-6 a omega-3. Ne každá mastná kyselina z těchto řad je automaticky základní esenciální MK: další jsou odvozené; u některých se podle situace rozlišuje podmíněná esencialita. Upřesnění podkladu: tvrzení na straně 7 prezentace o 20-24 uhlících není obecným pravidlem esenciality; základní LA a ALA mají 18 uhlíků. Primární ověření: NIH Office of Dietary Supplements, Omega-3 Fatty Acids - Health Professional Fact Sheet, https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/ .",
        "7) Kyselina laurová: CH₃-(CH₂)₁₀-COOH. Sumární vzorec je C₁₂H₂₄O₂. Kontrola uhlíků: 1 v koncovém CH₃ + 10 ve skupinách CH₂ + 1 v COOH = 12. Jde o nasycenou mastnou kyselinu.",
        "8) Ne, mýdlo nelze tímto způsobem vyrobit ze všech lipidů. Zmýdelnitelné lipidy mají štěpitelné esterové vazby a při zásadité hydrolýze poskytují soli mastných kyselin (mýdla); patří sem triacylglyceroly, přírodní esterové vosky a fosfolipidy s esterovými vazbami. Nezmýdelnitelné lipidy takovou esterovou část nemají - příkladem je volný cholesterol a další isoprenoidy. U triacylglycerolu proběhne: triacylglycerol + 3 NaOH → glycerol + R₁COONa + R₂COONa + R₃COONa. Vznikají soli kyselin, nikoli samotné volné mastné kyseliny; to je rozdíl oproti kyselé hydrolýze.",
        "9) Kyselina stearová: CH₃-(CH₂)₁₆-COOH. Sumární vzorec je C₁₈H₃₆O₂. Kontrola uhlíků: 1 + 16 + 1 = 18. Je to nasycená mastná kyselina; oproti laurové má o šest skupin CH₂ delší řetězec.",
        "10) Glycerol: HO-CH₂-CH(OH)-CH₂-OH, sumární vzorec C₃H₈O₃. Má tři hydroxylové skupiny, po jedné na každém uhlíku, proto je to trojsytný alkohol (propan-1,2,3-triol). Ve schématu triacylglycerolu jsou právě tyto tři -OH skupiny esterifikované."
      ]
    },
    "solutions": [
      {
        "id": "lipidy-vypracovane-otazky",
        "title": "Lipidy — vyplněný původní pracovní list s vysvětlením",
        "format": "docx",
        "sha256": "bf5f0aa7b785116eea099a9cadbe14c8eebcd0b11ecaf385341c33851c709d22",
        "size": 14435,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/bf5f0aa7b785116eea099a9cadbe14c8eebcd0b11ecaf385341c33851c709d22.docx",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      }
    ],
    "source_refs": [
      {
        "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
        "locator": "celý pracovní list, otázky 1–10",
        "page": 1,
        "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
      },
      {
        "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
        "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
        "page": 2,
        "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
      }
    ],
    "steps": [
      "Přečti všech deset otázek v přiloženém pracovním listu.",
      "Odpovědi s vysvětlením jsou uvedeny níže a ve skutečném vypracovaném souboru DOCX. Výsledek je vzorové studijní řešení, nikoli odevzdání za uživatele."
    ],
    "subject": "chemistry",
    "topic": "section-e50b1d9503439050a4b416599d3b6a19",
    "version": "946d54a30485a23a408686b306d3e921b898b1c05ea2671e8ffc3d77cdb79426",
    "language": "cs",
    "items": [
      {
        "answer": "Lipidy jsou chemicky rozmanitá skupina organických látek, které jsou převážně hydrofobní: ve vodě se nerozpouštějí nebo jen málo, zato se rozpouštějí v nepolárních rozpouštědlech.",
        "explanation": "Nejde jen o tuky. Některé, například fosfolipidy, mají nepolární i polární část; tuto vlastnost využívají při stavbě membrán.",
        "id": "lipids-q1",
        "prompt": "Co jsou to lipidy?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Ve školním přehledu rozlišujeme triacylglyceroly (tuky), vosky, polární lipidy (např. fosfolipidy) a isoprenoidy včetně steroidů (např. cholesterolu).",
        "explanation": "Podskupiny mají různé stavby i funkce; tuky jsou jen jednou skupinou lipidů.",
        "id": "lipids-q2",
        "prompt": "Na jaké podskupiny dělíme lipidy?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Triacylglyceroly jsou triestery glycerolu a tří mastných kyselin.",
        "explanation": "Každá ze tří hydroxylových skupin glycerolu je spojena esterovou vazbou s acylovým zbytkem mastné kyseliny. Zjednodušená struktura je CH₂[O-C(=O)-R₁]-CH[O-C(=O)-R₂]-CH₂[O-C(=O)-R₃]. R₁, R₂ a R₃ označují uhlovodíkové řetězce; mohou být stejné i různé. Formální bilance vzniku: glycerol + 3 mastné kyseliny → triacylglycerol + 3 H₂O.",
        "id": "lipids-q3",
        "prompt": "Co jsou to triacylglyceroly? - chemické složení.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Mastná kyselina je karboxylová kyselina s uhlovodíkovým řetězcem, obecně R-COOH; má volnou karboxylovou skupinu. Triacylglycerol je naproti tomu ester obsahující glycerolovou část a tři zbytky mastných kyselin.",
        "explanation": "Mastná kyselina tedy není totéž co tuk: při esterifikaci se stává součástí triacylglycerolu a její karboxyl již není volným -COOH.",
        "id": "lipids-q4",
        "prompt": "Jaký je rozdíl mezi triacylglycerolem a mastnou kyselinou?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Hlavní funkce lipidů jsou zásobní (zásobárna energie), strukturní (složky biologických membrán), ochranná (mechanická ochrana orgánů) a tepelně izolační.",
        "explanation": "Různé skupiny lipidů plní různé role; nemusí všechny současně plnit tutéž funkci.",
        "id": "lipids-q5",
        "prompt": "Jaké znáte funkce lipidů v organismu?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Esenciální mastné kyseliny si lidský organismus nedokáže vytvořit v potřebné podobě, a proto je musí získat potravou. Základními zástupci jsou kyselina linolová, 18:2 n-6 (omega-6), a kyselina alfa-linolenová, 18:3 n-3 (omega-3, ALA). Dvě požadované skupiny jsou tedy omega-6 a omega-3.",
        "explanation": "Ne každá mastná kyselina z těchto řad je automaticky základní esenciální MK: další jsou odvozené; u některých se podle situace rozlišuje podmíněná esencialita. Upřesnění podkladu: tvrzení na straně 7 prezentace o 20-24 uhlících není obecným pravidlem esenciality; základní LA a ALA mají 18 uhlíků. Primární ověření: NIH Office of Dietary Supplements, Omega-3 Fatty Acids - Health Professional Fact Sheet, https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/ .",
        "id": "lipids-q6",
        "prompt": "Vysvětlete pojem esenciální mastné kyseliny. Jaké znáte dvě hlavní skupiny esenc.MK?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Kyselina laurová: CH₃-(CH₂)₁₀-COOH. Sumární vzorec je C₁₂H₂₄O₂.",
        "explanation": "Kontrola uhlíků: 1 v koncovém CH₃ + 10 ve skupinách CH₂ + 1 v COOH = 12. Jde o nasycenou mastnou kyselinu.",
        "id": "lipids-q7",
        "prompt": "Zapište vzorec kyseliny laurové.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Ne, mýdlo nelze tímto způsobem vyrobit ze všech lipidů. Zmýdelnitelné lipidy mají štěpitelné esterové vazby a při zásadité hydrolýze poskytují soli mastných kyselin (mýdla); patří sem triacylglyceroly, přírodní esterové vosky a fosfolipidy s esterovými vazbami. Nezmýdelnitelné lipidy takovou esterovou část nemají - příkladem je volný cholesterol a další isoprenoidy.",
        "explanation": "U triacylglycerolu proběhne: triacylglycerol + 3 NaOH → glycerol + R₁COONa + R₂COONa + R₃COONa. Vznikají soli kyselin, nikoli samotné volné mastné kyseliny; to je rozdíl oproti kyselé hydrolýze.",
        "id": "lipids-q8",
        "prompt": "Dají se ze všech lipidů vyrobit mýdla? Dělíme je na nějaké skupiny?",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Kyselina stearová: CH₃-(CH₂)₁₆-COOH. Sumární vzorec je C₁₈H₃₆O₂.",
        "explanation": "Kontrola uhlíků: 1 + 16 + 1 = 18. Je to nasycená mastná kyselina; oproti laurové má o šest skupin CH₂ delší řetězec.",
        "id": "lipids-q9",
        "prompt": "Zapište vzorec kyseliny stearové.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      },
      {
        "answer": "Glycerol: HO-CH₂-CH(OH)-CH₂-OH, sumární vzorec C₃H₈O₃.",
        "explanation": "Má tři hydroxylové skupiny, po jedné na každém uhlíku, proto je to trojsytný alkohol (propan-1,2,3-triol). Ve schématu triacylglycerolu jsou právě tyto tři -OH skupiny esterifikované.",
        "id": "lipids-q10",
        "prompt": "Zapište chemický vzorec glycerolu.",
        "source_refs": [
          {
            "id": "2c9a8c93a534ec350e4aab7990b2ce719583d55eb4435f9dc03aed848f0f84c7",
            "locator": "celý pracovní list, otázky 1–10",
            "page": 1,
            "sha256": "d1fb9378a950791c244e42b50a57ab1f36a4610e4c127f08d61ba1d18ba9ccd4"
          },
          {
            "id": "20cedbe4740735d8350ecfd90b7474d9f703ed3d551f10ce2d4f75e787850618",
            "locator": "výklad a vzorce, strany 2–8, 14–16, 21, 24 a 26",
            "page": 2,
            "sha256": "04d34b04847e8948bcf932f959eb3b14f5300e07a02d591cc45c3b5f166c4912"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "df69549de7e2b1053fe7a8bf591c0dbbfd473f2237978b1c7794d0e3d0490fbb",
    "prompt": "Pokud zkusíte pokus doma, výsledek vyfoťte a vyplňte přiložený protokol. Za úkol máte 2x +",
    "reviewed": true,
    "reviewed_on": "2026-11-26",
    "source_refs": [
      {
        "id": "c05414ff4aad7aa1c182c8fbbd3f8a9de13ee1b699f34b5fbc1b5e8c66401d38",
        "locator": "pracovní list, vykreslená strana 1: předpoklad, postup, pět pozorování a závěr",
        "page": 1,
        "sha256": "6d227322a848f577095710039e4f8d315d3541330fd63e592ffd43ac1d6a831c"
      }
    ],
    "steps": [
      "Pokud pokus zkusíš doma, podle zadání vyfoť jeho skutečný výsledek a vyplň přiložený protokol.",
      "Vlastní předpoklad zapiš před pokusem. Doplň pět skutečných pozorování po 10 minutách a vlastní závěr podle pracovního listu.",
      "Přiložená studijní příprava obsahuje vysvětlení a formulář; nenahrazuje tvá pozorování, vyplněný osobní protokol ani fotografii.",
      "Údaj „2x +“ je ponechán jako původní text; jeho význam ani pravidla hodnocení zde nevykládáme."
    ],
    "subject": "chemistry",
    "topic": "section-7c81652c3859af6be5d57780191a659f",
    "version": "bd3182c2f790b3af6a9341e5b4bb3a7184147ca0e945ea1fd35c97dd9b2a7808"
  },
  {
    "assignmentId": "fdc3718609dda49013035a6de86053f13058072f992a4c4f06b0da0b1f9c7ce5",
    "version": "c99fc9b6225be0db269887be124d7dbee3a8282e85efce3c5eb35ec5a4904501",
    "subject": "area-studies",
    "topic": "section-17a30bffaa4a18aa8702ebe923c2a7fc",
    "language": "en",
    "reviewed": true,
    "source_refs": [
      {
        "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
        "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
        "page": 1
      },
      {
        "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
        "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
        "page": 2
      }
    ],
    "items": [
      {
        "id": "civil-rights-1",
        "prompt": "African Americans secured passage of civil rights legislation by\na. Electing African-Americans to the United States Congress\nb. Working through the court system and mass protests\nc. Using violence to get their rights",
        "answer": "b. Working through the court system and mass protests.",
        "explanation": "The reading presents court challenges by the NAACP and nonviolent mass action as complementary methods. It does not identify violence or simply electing members of Congress as the answer.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-2",
        "prompt": "The Civil Rights Act of 1964\na. Promoted the election of African-Americans to public office\nb. Was signed into law by President John F. Kennedy\nc. Prohibited discrimination based on race, religion, national origin, and gender",
        "answer": "c. Prohibited discrimination based on race, religion, national origin, and gender.",
        "explanation": "This is the best option in the worksheet. President Lyndon B. Johnson, not Kennedy, signed the act in 1964. Legal precision: different titles covered different settings; Title VII included sex discrimination in employment, whereas Title II addressed race, color, religion and national origin in covered public accommodations. Source check: National Archives: Civil Rights Act, Titles II and VII — https://www.archives.gov/milestone-documents/civil-rights-act.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-3",
        "prompt": "The goal of the Montgomery Bus Boycott of 1955 was to protest segregation on city buses by\na. Placing political pressure on the city leaders to outlaw segregation.\nb. Putting economic pressure on the city bus company\nc. Threatening several class action lawsuits against the city",
        "answer": "b. Putting economic pressure on the city bus company.",
        "explanation": "A boycott means refusing to buy or use a service. Walking and carpools reduced bus fares, creating economic pressure to end segregated seating. Court action also mattered, but the question asks about the boycott's method.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-4",
        "prompt": "Look at the chart to the right. The changes are a direct result of\na. The Supreme Court decision in Brown vs. Board of Education\nb. The Civil Rights Act of 1964\nc. Voting Rights Act of 1965",
        "answer": "c. Voting Rights Act of 1965.",
        "explanation": "The chart concerns voter registration, the area directly addressed by the act. The reading links the removal of discriminatory voting barriers and federal registration work to increased registration. For example, the worksheet shows Alabama rising from 66,000 registered African-American voters in 1960 to 250,000 in 1966. The chart supports the increase; it does not by itself prove that every change had only one cause.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-5",
        "prompt": "\"I have been arrested on a charge of parading without a permit.  Now, there is nothing wrong in having an ordinance which requires a permit for a parade.  But such an ordinance becomes unjust when it is used to maintain segregation and to deny citizens the First-Amendment privilege of peaceful assembly and protest.\"\n\nIn this quote, Martin Luther King Jr. is explaining his justification for\na. Practicing civil disobedience\nb. Organizing a bus boycott\nc. Using speeches to get his messages out",
        "answer": "a. Practicing civil disobedience.",
        "explanation": "King distinguishes a general permit rule from its unjust use to enforce segregation and prevent peaceful protest. Deliberately disobeying such an unjust restriction is civil disobedience. The quotation is not specifically about refusing to ride buses.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-6",
        "prompt": "Which of the events of the Civil Rights Movement stated in the text had the most impact on America and why?",
        "answer": "Illustrative model argument: the Voting Rights Act of 1965 had the greatest impact when impact is measured by access to political participation. By removing discriminatory voting barriers and enabling federal registration work, it helped more African Americans influence who governed them. The worksheet's Alabama and Mississippi figures show large increases in registration between 1960 and 1966. Voting could also help communities press for further reforms. This is one defensible judgement, not an objective ranking or the student's personal view; a well-supported argument for another event could also be valid.",
        "explanation": "The argument states a criterion, selects an event, gives evidence and explains why the change mattered. The student can choose a different event and justify that choice with the text.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-7",
        "prompt": "What was the role and impact of Martin Luther King Jr.?",
        "answer": "Martin Luther King Jr. was a leading organizer and public advocate of nonviolent civil rights protest. He helped lead the Montgomery Bus Boycott and delivered the “I Have a Dream” speech at the 1963 March on Washington. His leadership helped mobilize participants, draw national attention to injustice and build support for civil rights legislation. His explanation of civil disobedience defended peaceful resistance to unjust restrictions. He worked within a wider movement involving the NAACP, local organizers and many ordinary people; he did not secure the reforms alone.",
        "explanation": "The answer links his actions to their effects while recognizing the wider movement. It does not attribute acts of Congress or court judgements to King personally.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-8",
        "prompt": "Explain the relationship between these two court cases: Brown v. Board of Education and Plessy v. Ferguson. (Use other resources if necessary.)",
        "answer": "Plessy v. Ferguson (1896) upheld a Louisiana law requiring racial separation in railway travel and accepted the “separate but equal” doctrine. Brown v. Board of Education (1954) rejected that doctrine in public education: racially segregated public schools violated the Fourteenth Amendment's Equal Protection Clause even if their physical facilities were equal. Brown therefore repudiated the use of Plessy's principle to justify segregated public schools. It was a major reversal of the legal basis of segregation, not an immediate end to every form of segregation.",
        "explanation": "Compare the original setting, the legal principle and Brown's specific public-school holding. Sources: National Archives, Plessy judgement and Brown opinion, especially Brown's discussion of equal protection and public education. Source check: National Archives: Plessy v. Ferguson (1896) — https://www.archives.gov/milestone-documents/plessy-v-ferguson; National Archives: Brown v. Board of Education (1954) — https://www.archives.gov/milestone-documents/brown-v-board-of-education.",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      }
    ],
    "reviewed_on": "2026-12-19",
    "prompt": "Just a reminder to complete the Civil Rights Movement reading we did in class today with the answers to the questions on the back of the page and bring it to our next class so I can give you full credit.\nFor those of you who missed today, I'm also attaching a copy of it here.\n\nOriginal worksheet instructions:\nRead the following information on the Civil Rights Movement in the United States in the 1950’s and 60’s. Look up any words that you are unsure of, and use all information to answer all of the questions that follow. Please submit the answers in an online submission on Moodle.Working through the court system and mass protest, Americans changed public opinion and secured the passage of civil rights. The National Association for the Advancement of Colored People  had challenged segregation in the courts in the Brown v Board of Education case and continued to challenge segregation in other public areas.  The association had a long history of working to overturn the Plessy v. Ferguson decision of ‘separate-but-equal. The NAACP, working with others, was involved in a number of court cases and protests which led to changes in policy. A turning point in the movement for civil rights for African Americans was the Montgomery Bus Boycott which began at the end of 1955. In Montgomery, Alabama, as in other places, African Americans were forced to sit in the back of public buses or give up their seats if there wasn't a spot for a white person to sit. Rosa Parks challenged the law and was arrested. A young pastor, Dr. Martin Luther King, Jr. was then chosen to lead the fight to boycott the buses. Many African Americans used the bus system, so the boycott severely hurt the economy. The boycott lasted for over a year. African Americans walked to work (an extreme hardship) or organized carpools to make their point. In 1956, the courts declared segregation on Alabama buses to be illegal. Another major event which drew attention to the cause was the 1963 March on Washington. At the march in Washington D.C., Dr Martin Luther King, Jr. gave a speech called \"I Have a Dream\" which inspired blacks and white alike.  The march helped influence public opinion to support civil rights legislation.  The march also demonstrated the power of nonviolent, mass protest.President Johnson was president when much of the legislation to give more rights to African Americans was passed. The Civil Rights Act of 1964 officially prohibited discrimination based on race, color, religion, gender, or national origin.  The act desegregated public places (e.g., hotels, restaurants, movie theaters).  Johnson also helped to  pass the Voting Rights Act of 1965.  The act outlawed literacy tests and other means of keeping African Americans from voting. .  Federal registrars were sent to the South to register voters.  The act resulted in an increase in African American voters.Despite the passage of legislation, there was continued institutional racism, and African Americans were still denied rights. African Americans were not the only ones who wanted protections under the law. Although the Civil Rights Act of 1964 addressed a broad scope of discrimination, the discrimination against people with disabilities would not be addressed until 1973 with the passage of Section 504 of the Rehabilitation Act of 1973.  Section 504 of the Rehabilitation Act of 1973 prohibits discrimination on the basis of disability in federal programs and by recipients of federal financial assistance.  The Individuals with Disabilities Education Act (IDEA), requires that all children with disabilities receive a free, appropriate public education in the least restrictive environment",
    "steps": [
      "Read the passage and check unfamiliar vocabulary before comparing your work with the eight model answers.",
      "Question 6 is an illustrative argument. Adapt it to your own supported judgement rather than treating it as your personal view.",
      "The Moodle reminder asks you to bring the work to the next class. The worksheet also mentions an online Moodle submission; both original instructions are preserved.",
      "This is a study model, not an official answer key or a claim that you have read, attended, brought or submitted the work. Nothing is submitted by this website."
    ],
    "solutions": [
      {
        "id": "civil-rights-model-docx",
        "title": "Civil Rights Movement — filled original worksheet with model answers",
        "format": "docx",
        "sha256": "4f225246a5fb1f380e0ca3af616ce53dad82027b63a7a1590b26330d388be58a",
        "size": 3266275,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/4f225246a5fb1f380e0ca3af616ce53dad82027b63a7a1590b26330d388be58a.docx",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      },
      {
        "id": "civil-rights-model-pdf",
        "title": "Civil Rights Movement — filled model answers (PDF)",
        "format": "pdf",
        "sha256": "31ed4a898685a6c7cd91f590917352e2528509b8dd9b28bec561b55a5142955f",
        "size": 264325,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/31ed4a898685a6c7cd91f590917352e2528509b8dd9b28bec561b55a5142955f.pdf",
        "source_refs": [
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 1
          },
          {
            "id": "9b96589ecd5ced8f8f4eda9918a9a491b3dee77fa0c8731e2da43a9755e2d2cf",
            "sha256": "006bb03a4240a96cdd87d40f4466d73e68cc7153fbfa568e8ad628862c05841e",
            "page": 2
          }
        ]
      }
    ]
  }
]);

export const reviewedAssignmentPreparations = [
  {
    "assignmentId": "20acca05a37a8d2d1068939381b09f0631afd1ae3223fb8bd8b246a2627daa7c",
    "version": "f1673913d2594643bf91be8c876ba75423766a250226d3bf9c516f7f662b8a72",
    "subject": "chemistry",
    "topic": "section-e50b1d9503439050a4b416599d3b6a19",
    "language": "cs",
    "scope": "attachment-study-preparation",
    "reviewed": true,
    "reviewed_on": "2026-12-15",
    "title": "Lipidy — devět vyřešených chemických vzorců",
    "description": "V původní příloze je zachováno devět obrázků a za každým je racionální nezjednodušený vzorec, název a kontrola. Úplné instrukce aktivity v Moodlu dosud nebyly přečteny: tato příprava proto nepotvrzuje splnění celého úkolu a není osobním odevzdáním.",
    "source_refs": [
      {
        "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
        "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
        "page": 1,
        "locator": "původní zadání, devět číslovaných vzorců; vykreslená strana 1"
      }
    ],
    "downloads": [
      {
        "id": "lipidy-vzorce-vyplneny-docx",
        "title": "Lipidy — devět vyřešených vzorců v původním zadání",
        "format": "docx",
        "sha256": "94bb23942dfb96aa88328914ea5544611cb4efdb30d34a3808ba9a5db3cb25be",
        "size": 75279,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/94bb23942dfb96aa88328914ea5544611cb4efdb30d34a3808ba9a5db3cb25be.docx",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, devět číslovaných vzorců; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "lipidy-vzorce-vyplneny-pdf",
        "title": "Lipidy — devět vyřešených vzorců v původním zadání",
        "format": "pdf",
        "sha256": "ecb0a68fa7f904a052e04ad52a19f71eade429210c3c718c256a296a96974346",
        "size": 132606,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/ecb0a68fa7f904a052e04ad52a19f71eade429210c3c718c256a296a96974346.pdf",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, devět číslovaných vzorců; vykreslená strana 1"
          }
        ]
      }
    ],
    "items": [
      {
        "id": "vzorec-1",
        "prompt": "1) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–COOH; kyselina myristová (tetradekanová)",
        "explanation": "Řetězec má 14 uhlíků včetně uhlíku COOH: jeden CH₃, dvanáct CH₂ a jeden karboxylový uhlík.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 1; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-2",
        "prompt": "2) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–COOH; kyselina laurová (dodekanová)",
        "explanation": "Řetězec má 12 uhlíků včetně uhlíku COOH: jeden CH₃, deset CH₂ a jeden karboxylový uhlík.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 2; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-3",
        "prompt": "3) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–COOH; kyselina stearová (oktadekanová)",
        "explanation": "Řetězec má 18 uhlíků včetně uhlíku COOH: jeden CH₃, šestnáct CH₂ a jeden karboxylový uhlík.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 3; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-4",
        "prompt": "4) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–COOH; kyselina palmitová (hexadekanová)",
        "explanation": "Řetězec má 16 uhlíků včetně uhlíku COOH: jeden CH₃, čtrnáct CH₂ a jeden karboxylový uhlík.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 4; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-5",
        "prompt": "5) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH=CH–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–COOH; kyselina olejová (cis-oktadec-9-enová)",
        "explanation": "Osmnáct uhlíků; od COOH je dvojná vazba mezi C9 a C10. Nakreslené řetězce jsou u dvojné vazby na stejné straně: cis (Z).",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 5; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-6",
        "prompt": "6) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH=CH–CH₂–CH=CH–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–COOH; kyselina linolová ((9Z,12Z)-oktadeka-9,12-dienová)",
        "explanation": "Osmnáct uhlíků; od COOH jsou dvojné vazby C9=C10 a C12=C13. Obě jsou cis (Z), oddělené jedním CH₂.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 6; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-7",
        "prompt": "7) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₂–O–C(=O)–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₃\n│\nCH–O–C(=O)–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₃\n│\nCH₂–O–C(=O)–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₃; trilaurin (glyceryl trilaurát)",
        "explanation": "Glycerol je esterifikován třemi zbytky kyseliny laurové. Každý acyl má 12 uhlíků včetně karbonylového: C(=O), deset CH₂ a CH₃. Svislé čáry spojují uhlíky glycerolu.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 7; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-8",
        "prompt": "8) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "HO–CH₂–CH(OH)–CH₂–OH; glycerol (propan-1,2,3-triol)",
        "explanation": "Tři uhlíky a tři hydroxylové skupiny. Popisky OH označují kyslík a vodík, nejsou dalšími uhlíky.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 8; vykreslená strana 1"
          }
        ]
      },
      {
        "id": "vzorec-9",
        "prompt": "9) Přepište a pojmenujte vzorec z původního obrázku.",
        "answer": "CH₃–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–C(=O)O⁻ Na⁺; stearan sodný (oktadekanoát sodný)",
        "explanation": "Osmnáct uhlíků včetně karbonylového; karboxylová skupina je ve formě aniontu COO⁻ s protiiontem Na⁺, tedy sůl kyseliny stearové.",
        "source_refs": [
          {
            "id": "798b99b10348adc9069d7e134647a90972b4e95c658a353f4f49e9d786b20c03",
            "sha256": "4d08ccc97f68b247d304e8b3360df480003deda781ff0ec6bd92c69d07ce7578",
            "page": 1,
            "locator": "původní zadání, vzorec 9; vykreslená strana 1"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "c94f9524211c3fe998f3a8138e5049347843b16e127dccbaba864a20e80f890c",
    "version": "a1472d4d2c61f036123c32fd68d0420eeba506a8d1f8aedf2520cf98119622d6",
    "subject": "area-studies",
    "topic": "section-57ebae4359c71a17acb53e96ea8717bd",
    "language": "en",
    "scope": "attachment-study-preparation",
    "reviewed": true,
    "reviewed_on": "2026-12-20",
    "title": "Salem: seven model answers in the original worksheet",
    "description": "The seven attached questions are answered in the original worksheet. Questions 5, 6 and 7 use complete sentences, as instructed. Q6 and Q7 are illustrative model arguments, not your personal beliefs or experiences. The complete Moodle activity instructions remain unread, so this attachment study preparation does not establish completion of the whole homework.",
    "source_refs": [
      {
        "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
        "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
        "page": 1,
        "locator": "Original reading and directions"
      },
      {
        "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
        "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
        "page": 2,
        "locator": "Original seven worksheet questions"
      },
      {
        "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
        "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
        "page": 2,
        "locator": "Seven in-place model study answers"
      }
    ],
    "items": [
      {
        "id": "salem-question-1",
        "prompt": "In America and Europe during the 1600’s, belief in witchcraft was very uncommon.   True  / False",
        "answer": "False.",
        "explanation": "The opening paragraph says belief in witchcraft was widespread in seventeenth-century America and Europe. This directly contradicts the statement that it was very uncommon.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 1; body paragraph 13"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 1 - model answer"
          }
        ]
      },
      {
        "id": "salem-question-2",
        "prompt": "At the time of the Salem witch trials, Salem’s dedication to religion was growing.        True  /  False",
        "answer": "False (according to the passage).",
        "explanation": "The passage describes Salem society as becoming more commercial and secular. False is therefore the expected reading-comprehension answer; this does not prove that every inhabitant became less religious.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 2; body paragraph 14"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 2 - model answer"
          }
        ]
      },
      {
        "id": "salem-question-3",
        "prompt": "In which colony was Salem located?",
        "answer": "Massachusetts.",
        "explanation": "The first paragraph identifies Salem Village as being in Massachusetts. The short answer follows the wording supported by the supplied reading.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 3; body paragraph 15"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 3 - model answer"
          }
        ]
      },
      {
        "id": "salem-question-4",
        "prompt": "Today, we call false accusations against a large number of people a ______________ ___________.",
        "answer": "witch hunt",
        "explanation": "The final reading paragraph gives the expression witch hunt for broad false accusations. The two words fill the two original spaces.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 4; body paragraph 16"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 4 - model answer"
          }
        ]
      },
      {
        "id": "salem-question-5",
        "prompt": "What was “spectral evidence”? What does it mean and how did it appear in these trials?",
        "answer": "Spectral evidence was testimony that an accused person appeared as a spirit or in a dream. In these trials, witnesses reported such visions, and the court accepted them even though they could not be verified with physical evidence.",
        "explanation": "The second reading paragraph reports witnesses claiming spirits, visions or dreams. The answer describes what witnesses claimed and what the court accepted; it does not assert that spirits actually appeared or that these claims were verified.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 5; body paragraph 19"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 5 - model answer"
          }
        ]
      },
      {
        "id": "salem-question-6",
        "prompt": "Based on your knowledge of these events, do you believe that the accusers believed in the truth of the accusations they made? Explain your answer.",
        "answer": "Illustrative model response: Some accusers may have sincerely believed their claims because belief in witchcraft was widespread and fear influenced the community. Others may have acted or had different motives. The passage cannot establish what every accuser truly believed.",
        "explanation": "This is one possible argument, not the learner's personal opinion. The passage allows a mixture of genuine belief, fear and possible acting, but cannot reveal each individual accuser's private intentions.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 6; body paragraph 24"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 6 - model answer"
          }
        ]
      },
      {
        "id": "salem-question-7",
        "prompt": "Could something like this happen today? Explain.",
        "answer": "Illustrative model response: A similar pattern could occur today if fear and repeated rumors led people to accept unverified accusations. For example, a false claim might spread online and damage someone's reputation before the evidence is checked. This is a hypothetical example, not a personal experience.",
        "explanation": "This is an illustrative hypothetical comparison, not a reported personal experience or an allegation about an actual person. It explains a possible similarity in rumor, group pressure and unverified accusation without claiming that modern institutions are identical to the Salem court.",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original worksheet, question 7; body paragraph 25"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Filled original worksheet, question 7 - model answer"
          }
        ]
      }
    ],
    "downloads": [
      {
        "id": "salem-model-filled-docx",
        "title": "Salem - seven model answers in the original worksheet",
        "format": "docx",
        "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
        "size": 9138,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec.docx",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 1,
            "locator": "Original reading and directions"
          },
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original seven worksheet questions"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Seven in-place model study answers"
          }
        ]
      },
      {
        "id": "salem-model-filled-pdf",
        "title": "Salem - seven model answers in the original worksheet",
        "format": "pdf",
        "sha256": "f9f40926020e19457c6e263222c4a5aff7fecf3a034d6e0828b717eafa180498",
        "size": 73903,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/f9f40926020e19457c6e263222c4a5aff7fecf3a034d6e0828b717eafa180498.pdf",
        "source_refs": [
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 1,
            "locator": "Original reading and directions"
          },
          {
            "id": "3f9e7005f67c95480a541064cf766780e18ca538f8bda8d0a0c3e53c887c89ba",
            "sha256": "352ecda38fe29037b88525a411c34812ccb898d083d44b8a81d7a84c227ec9c5",
            "page": 2,
            "locator": "Original seven worksheet questions"
          },
          {
            "id": "2981613bc0fb28dfd345628da13c973c4ff2d64d878fdafcc2fcdb5340b92dbe",
            "sha256": "671c4edb5ab2981d398973651ab157b76d34f656743b53725397f0cecde8eeec",
            "page": 2,
            "locator": "Seven in-place model study answers"
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "cdc6318c4ff90124350dbfa0de9413b383ef31f18b793f0b07d8302dd67cecd9",
    "version": "64c4c00df3cfcffc48c7211b0ca4c3d2f1c11e91e24c5f806f045c5a15845dee",
    "subject": "american-literature",
    "topic": "section-2b88f23209d4728e0ab25616018090e0",
    "language": "en",
    "scope": "attachment-study-preparation",
    "reviewed": true,
    "reviewed_on": "2026-12-07",
    "title": "America: completed classroom worksheet for study",
    "description": "Fourteen model interpretations are written directly in the original two-page classroom worksheet. The complete Moodle activity instructions have not yet been reviewed. This attachment preparation does not establish that the entire homework is complete, and it does not represent your own submitted work or personal opinion.",
    "source_refs": [
      {
        "id": "c2c2bf956c80ad02fa7961650b3630e5a6c296664c03fd61e480e0c12a6584b8",
        "sha256": "e2aaece09fd4bb2b423f8079376b1169b5a0fcc2607f51c5b29d750c2b44b3f4",
        "page": 1
      },
      {
        "id": "c2c2bf956c80ad02fa7961650b3630e5a6c296664c03fd61e480e0c12a6584b8",
        "sha256": "e2aaece09fd4bb2b423f8079376b1169b5a0fcc2607f51c5b29d750c2b44b3f4",
        "page": 2
      },
      {
        "id": "84e27a39b528c3afd273dfbd236ef0f0b65017770acd4a21790609bac59aec07",
        "sha256": "bd864390ed093b9ddeea1cc9d84ff02fc700adbfe805241a188d1ff700ae0b97",
        "page": 1
      },
      {
        "id": "84e27a39b528c3afd273dfbd236ef0f0b65017770acd4a21790609bac59aec07",
        "sha256": "bd864390ed093b9ddeea1cc9d84ff02fc700adbfe805241a188d1ff700ae0b97",
        "page": 2
      }
    ],
    "downloads": [
      {
        "id": "america-model-filled-worksheet",
        "title": "America - model study answers in the original worksheet",
        "format": "pdf",
        "sha256": "bd864390ed093b9ddeea1cc9d84ff02fc700adbfe805241a188d1ff700ae0b97",
        "size": 67745,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/bd864390ed093b9ddeea1cc9d84ff02fc700adbfe805241a188d1ff700ae0b97.pdf",
        "source_refs": [
          {
            "id": "c2c2bf956c80ad02fa7961650b3630e5a6c296664c03fd61e480e0c12a6584b8",
            "sha256": "e2aaece09fd4bb2b423f8079376b1169b5a0fcc2607f51c5b29d750c2b44b3f4",
            "page": 1
          },
          {
            "id": "c2c2bf956c80ad02fa7961650b3630e5a6c296664c03fd61e480e0c12a6584b8",
            "sha256": "e2aaece09fd4bb2b423f8079376b1169b5a0fcc2607f51c5b29d750c2b44b3f4",
            "page": 2
          }
        ]
      }
    ]
  },
  {
    "assignmentId": "df69549de7e2b1053fe7a8bf591c0dbbfd473f2237978b1c7794d0e3d0490fbb",
    "description": "Úplný popis úkolu je ověřen. Pokud pokus zkusíš doma, zadání vyžaduje fotografii skutečného výsledku a vyplněný protokol. Příprava obsahuje postup a teorii; vlastní předpoklad, pět pozorování, závěr a fotografii doplň podle svého pokusu.",
    "downloads": [
      {
        "format": "docx",
        "id": "denaturace-bilku-studijni-protokol",
        "sha256": "0121bd65d80461fb15d2b266ae37245fdabe980ade235cf3738fb2ac7b78185c",
        "size": 39437,
        "source_refs": [
          {
            "id": "c05414ff4aad7aa1c182c8fbbd3f8a9de13ee1b699f34b5fbc1b5e8c66401d38",
            "locator": "pracovní list, vykreslená strana 1: předpoklad, postup, pět pozorování a závěr",
            "page": 1,
            "sha256": "6d227322a848f577095710039e4f8d315d3541330fd63e592ffd43ac1d6a831c"
          },
          {
            "id": "08af84fbde7760324a54ab200b49a857463e57261fb83963a0a75793bf37088e",
            "page": 9,
            "sha256": "356c55b3d5dcf04b452f0491636f515ab5c9ea65c97b54441b1e0332fc4d1992"
          },
          {
            "id": "08af84fbde7760324a54ab200b49a857463e57261fb83963a0a75793bf37088e",
            "page": 17,
            "sha256": "356c55b3d5dcf04b452f0491636f515ab5c9ea65c97b54441b1e0332fc4d1992"
          },
          {
            "id": "08af84fbde7760324a54ab200b49a857463e57261fb83963a0a75793bf37088e",
            "page": 24,
            "sha256": "356c55b3d5dcf04b452f0491636f515ab5c9ea65c97b54441b1e0332fc4d1992"
          }
        ],
        "title": "Denaturace bílku — vysvětlení a protokol pro vlastní pozorování",
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/0121bd65d80461fb15d2b266ae37245fdabe980ade235cf3738fb2ac7b78185c.docx"
      }
    ],
    "reviewed": true,
    "reviewed_on": "2026-11-26",
    "scope": "attachment-study-preparation",
    "source_refs": [
      {
        "id": "c05414ff4aad7aa1c182c8fbbd3f8a9de13ee1b699f34b5fbc1b5e8c66401d38",
        "locator": "pracovní list, vykreslená strana 1: předpoklad, postup, pět pozorování a závěr",
        "page": 1,
        "sha256": "6d227322a848f577095710039e4f8d315d3541330fd63e592ffd43ac1d6a831c"
      },
      {
        "id": "08af84fbde7760324a54ab200b49a857463e57261fb83963a0a75793bf37088e",
        "page": 9,
        "sha256": "356c55b3d5dcf04b452f0491636f515ab5c9ea65c97b54441b1e0332fc4d1992"
      },
      {
        "id": "08af84fbde7760324a54ab200b49a857463e57261fb83963a0a75793bf37088e",
        "page": 17,
        "sha256": "356c55b3d5dcf04b452f0491636f515ab5c9ea65c97b54441b1e0332fc4d1992"
      },
      {
        "id": "08af84fbde7760324a54ab200b49a857463e57261fb83963a0a75793bf37088e",
        "page": 24,
        "sha256": "356c55b3d5dcf04b452f0491636f515ab5c9ea65c97b54441b1e0332fc4d1992"
      }
    ],
    "subject": "chemistry",
    "title": "Studijní příprava k pracovnímu listu",
    "topic": "section-7c81652c3859af6be5d57780191a659f",
    "version": "bd3182c2f790b3af6a9341e5b4bb3a7184147ca0e945ea1fd35c97dd9b2a7808"
  },
  {
    "assignmentId": "e46ba8e0942b5651e406664376116d5a0ad49c4e9539f0b80d2ec457e3cf50ee",
    "version": "620896a309e5caf0324f20d5b7e11446f71a0fedba552a271152407cdeb70fc5",
    "subject": "law",
    "topic": "section-50ee1ecd3e670f9308a30ee38dcd3126",
    "language": "en",
    "scope": "attachment-study-preparation",
    "reviewed": true,
    "reviewed_on": "2026-12-11",
    "title": "Discrimination and balancing rights: worked classroom sheets",
    "description": "Seven answers are written directly in the original discrimination worksheet. Seven further responses work through the related Campbell and rights-balancing classroom sheet. These are reviewed model examples, not your personal views or submitted work. The complete Moodle activity instructions remain unread, so this preparation does not establish that the entire homework is complete.",
    "source_refs": [
      {
        "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
        "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
        "page": 1
      },
      {
        "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
        "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
        "page": 1
      }
    ],
    "items": [
      {
        "id": "hw-1",
        "prompt": "1. What is the difference between Direct Discrimination and Indirect Discrimination?",
        "answer": "Direct discrimination treats someone less favourably in a comparable situation because of a protected ground. Indirect discrimination uses an apparently neutral rule that particularly disadvantages a protected group, unless the rule is objectively justified by a legitimate aim and appropriate, necessary means.",
        "explanation": "Example: refusing a service because a customer is Roma is direct discrimination. An unnecessary language requirement that disproportionately excludes an ethnic group may be indirect discrimination. Context and applicable law matter. Legal check: Council Directive 2000/43/EC, Articles 2–3 (https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32000L0043).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "hw-2",
        "prompt": "2. Find and list at least 8 prohibited grounds (protected grounds) of discrimination.",
        "answer": "Examples under Czech anti-discrimination protection are race, ethnic origin, nationality (national origin), sex/gender, sexual orientation, age, disability, religion, and belief or worldview. This lists nine grounds; citizenship protection has a specific legal scope.",
        "explanation": "Protected grounds differ across legal systems. Do not silently substitute the UK Equality Act’s list for the Czech framework. Legal check: Czech Ombudsman, I think I am being discriminated against (https://www.ochrance.cz/en/potrebuji-pomoc/diskriminace/).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "hw-3",
        "prompt": "3. Where are you protected from discrimination?",
        "answer": "In the Czech framework, protection applies to employment and access to work or self-employment; education; social security; healthcare; professional associations and unions; and goods and services offered to the public, including housing.",
        "explanation": "The scope depends on the applicable law and protected ground. A private disagreement is not automatically an anti-discrimination claim. Legal check: Czech Ombudsman, I think I am being discriminated against (https://www.ochrance.cz/en/potrebuji-pomoc/diskriminace/).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "hw-4",
        "prompt": "4. What is Discrimination by Association?",
        "answer": "It is less favourable treatment because of a person’s connection with someone who has a protected characteristic, even if the person treated badly does not have that characteristic.",
        "explanation": "Example: a service refuses a customer because the customer’s partner belongs to a particular ethnic group. The connection explains the unequal treatment; the exact legal claim depends on jurisdiction. Legal check: EHRC Services Code, Chapter 4, Discrimination by association (https://www.equalityhumanrights.com/guidance/codes-practice/code-practice-services-public-functions-and-associations/chapter-four).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "hw-5",
        "prompt": "5. What is the background for the case D.H. and Others v. the Czech Republic (2007)?",
        "answer": "Eighteen Roma children from Ostrava challenged their placement in schools intended for children with intellectual disabilities. They experienced a reduced curriculum and separation from mainstream pupils. In its final Grand Chamber judgment on 13 November 2007, the ECtHR found discrimination in their right to education.",
        "explanation": "The violation was Article 14 together with Article 2 of Protocol No.1. Use the 2007 Grand Chamber outcome, not the earlier 2006 Chamber judgment. Legal check: D.H. and Others v. the Czech Republic [GC], 57325/00, 13 November 2007, §§18–21, 184–195, 205–210 (https://hudoc.echr.coe.int/eng?i=001-83256).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "hw-6",
        "prompt": "6. Do you consider this direct or indirect discrimination? Why?",
        "answer": "Indirect discrimination: formally neutral placement rules had a disproportionately harmful effect on Roma children without objective and reasonable justification.",
        "explanation": "The Court assessed the operation and effects of the system, including reliable statistical evidence. Proof of a discriminatory intention was not required. Legal check: D.H. and Others v. the Czech Republic [GC], 57325/00, 13 November 2007, §§18–21, 184–195, 205–210 (https://hudoc.echr.coe.int/eng?i=001-83256).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "hw-7",
        "prompt": "7. Is the existence of “special schools” discriminatory?  Why or why not? ",
        "answer": "Not automatically. Special educational support can meet genuine individual needs. It becomes discriminatory when unjustified placement or segregation based on a protected ground disadvantages children. In D.H., the actual system discriminated against Roma children.",
        "explanation": "Assess fair individual evaluation, safeguards, educational opportunities and justification. The judgment does not declare every form of specialised educational provision unlawful. This is a reasoned model assessment, not a statement of your personal opinion. Legal check: D.H. and Others v. the Czech Republic [GC], 57325/00, 13 November 2007, §§18–21, 184–195, 205–210 (https://hudoc.echr.coe.int/eng?i=001-83256).",
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "campbell-1",
        "prompt": "1. How do you think Naomi Campbell felt having this information exposed?",
        "answer": "Possible inference: she may have felt exposed, distressed or worried that publicity would undermine her recovery. Her exact feelings cannot be established from the worksheet alone.",
        "explanation": "This answers a discussion prompt as an inference, not a diagnosis or a claim to know her thoughts. Legal check: Campbell v MGN Ltd [2004] UKHL 22, §§10, 12, 21–24, 105–117, 134–158 (https://publications.parliament.uk/pa/ld200304/ldjudgmt/jd040506/campbe-1.htm).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "campbell-2",
        "prompt": "2. Do you think it was fair that the newspaper published this information?",
        "answer": "Model argument: correcting a misleading public statement can serve a legitimate journalistic purpose, but publishing additional treatment details and covert photographs went further than necessary.",
        "explanation": "This is one reasoned position, not your personal view. The majority’s outcome protected the private treatment information; it did not ban all reporting about her addiction. Legal check: Campbell v MGN Ltd [2004] UKHL 22, §§10, 12, 21–24, 105–117, 134–158 (https://publications.parliament.uk/pa/ld200304/ldjudgmt/jd040506/campbe-1.htm).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "campbell-3",
        "prompt": "3. Which human rights are in conflict? (Naomi Campbell’s and the newspaper’s)",
        "answer": "Campbell’s respect for private life under Article 8 conflicts with the publisher’s freedom of expression under Article 10, including the public’s interest in receiving information.",
        "explanation": "Neither right automatically wins; the particular information, public interest and likely harm must be assessed. Legal check: European Convention on Human Rights, Articles 3, 4, 8, 10, 11 and 14 (https://www.echr.coe.int/documents/d/echr/convention_ENG); Campbell v MGN Ltd [2004] UKHL 22, §§10, 12, 21–24, 105–117, 134–158 (https://publications.parliament.uk/pa/ld200304/ldjudgmt/jd040506/campbe-1.htm).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "campbell-4",
        "prompt": "4. Whose human rights do you think should be limited (if any)?",
        "answer": "Model conclusion: restrict publication of unnecessary treatment details and covert photographs to protect privacy, while allowing proportionate reporting that corrects the public claim.",
        "explanation": "The 2004 House of Lords majority restored the £3,500 award. The ruling addressed this particular disclosure, rather than giving celebrities a general veto over reporting. Your own reasoned view remains yours to supply. Legal check: Campbell v MGN Ltd [2004] UKHL 22, §§10, 12, 21–24, 105–117, 134–158 (https://publications.parliament.uk/pa/ld200304/ldjudgmt/jd040506/campbe-1.htm).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "limits-1",
        "prompt": "School suspects that a student has a knife in their bag. Student’s Human Rights… Right to respect for private and family life How should we balance/limit this right? Why?",
        "answer": "A targeted bag search may be justified where there are credible safety grounds and lawful authority. Use the least intrusive effective procedure, protect dignity and avoid wider searches unrelated to the concern.",
        "explanation": "Preventing serious harm is a legitimate aim, but suspicion alone is not unlimited authority. The relevant school-search law and safeguards must also be followed. Legal check: European Convention on Human Rights, Articles 3, 4, 8, 10, 11 and 14 (https://www.echr.coe.int/documents/d/echr/convention_ENG).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "limits-2",
        "prompt": "A Muslim student asks the Head Teacher if they can hold a debate about Islamic Fundamentalism. Student’s Human Rights… Right to express your views and opinions How should we balance/limit this right? Why?",
        "answer": "Allow a lawful debate with fair moderation. Apply the same rules to everyone; restrict specific threats, incitement or other unlawful conduct where justified, rather than banning criticism of religions or beliefs as such.",
        "explanation": "Article 10 protects discussion that can offend. Any restriction needs a legal basis, a legitimate aim and a proportionate response. The speaker’s Muslim identity is not a reason to suppress the debate. Legal check: European Convention on Human Rights, Articles 3, 4, 8, 10, 11 and 14 (https://www.echr.coe.int/documents/d/echr/convention_ENG); ECtHR Guide on Article 10, freedom of expression (https://ks.echr.coe.int/web/echr-ks/article-10).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "limits-3",
        "prompt": "Students hold a demonstration on school grounds against tuition fees, but the protest might turn violent. Student’s Human Rights… Right to get together with other people in a peaceful way How should we balance/limit this right? Why?",
        "answer": "Assess the evidence of a concrete risk and try proportionate safety measures, such as a supervised place, time or route. Cancel only if a lawful, necessary response to a serious risk cannot be achieved by less restrictive measures.",
        "explanation": "Peaceful assembly is protected by Article 11. A vague possibility of violence does not by itself establish that a total ban is justified. Legal check: European Convention on Human Rights, Articles 3, 4, 8, 10, 11 and 14 (https://www.echr.coe.int/documents/d/echr/convention_ENG).",
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      }
    ],
    "downloads": [
      {
        "id": "discrimination-homework-model-docx",
        "title": "Discrimination homework — model answers in the original worksheet",
        "format": "docx",
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/fc01ccdc3e968ab215c3a63c5a64f0ea01766f5ea7c81ba1ab9a35e238000e72.docx",
        "sha256": "fc01ccdc3e968ab215c3a63c5a64f0ea01766f5ea7c81ba1ab9a35e238000e72",
        "size": 12750,
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "discrimination-homework-model-pdf",
        "title": "Discrimination homework — model answers in the original worksheet",
        "format": "pdf",
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/4c795828d2ad58443adc29d5b143aff70d26540d539e9205b1916e1ee51de8b6.pdf",
        "sha256": "4c795828d2ad58443adc29d5b143aff70d26540d539e9205b1916e1ee51de8b6",
        "size": 72277,
        "source_refs": [
          {
            "id": "8f4c8ae3d190745213be9da4064262bf1b69baf099f600d5dca6bd73b413b387",
            "sha256": "f9e0680102fb1d7b65f9fa7098fe7e6a02fddcc47e2b6446edecd00b791c6af9",
            "page": 1
          }
        ]
      },
      {
        "id": "balancing-rights-worksheet-model-docx",
        "title": "Campbell and balancing rights — model answers in the original worksheet",
        "format": "docx",
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/ee5cbb26e55dbe04bda198730b8c7b6e7d07ae148038127942902f78cd9ab707.docx",
        "sha256": "ee5cbb26e55dbe04bda198730b8c7b6e7d07ae148038127942902f78cd9ab707",
        "size": 105536,
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      },
      {
        "id": "balancing-rights-worksheet-model-pdf",
        "title": "Campbell and balancing rights — model answers in the original worksheet",
        "format": "pdf",
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/6870cd3f44f689e0983a52e4fb843ab9da55be16ede56182c39190bc15b6c06f.pdf",
        "sha256": "6870cd3f44f689e0983a52e4fb843ab9da55be16ede56182c39190bc15b6c06f",
        "size": 133658,
        "source_refs": [
          {
            "id": "9528226e91abfd9b587f812c80a00824d7617db339366a9035ed4f862cdd1ead",
            "sha256": "4f6c51aa00c753325c415ee668e7a418f653aef2822b4d3569fe86ab713a7aa9",
            "page": 1
          }
        ]
      }
    ]
  }
];

// Reviewed tasks explicitly stated in a source document, not Moodle assign rows.
export const reviewedResourceAssignments = Object.freeze([
  {
    "source_id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
    "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
    "subject": "american-literature",
    "topic": "section-2b88f23209d4728e0ab25616018090e0",
    "language": "en",
    "reviewed": true,
    "reviewed_on": "2026-12-19",
    "title": "On the Road: model worksheet answers",
    "prompt": "On The Road by Jack Kerouac\nStudent Worksheet\n\nExcerpt 1 (probably the most famous passage of text in the novel)\n\n1. How does the narrator romanticize unconventional people?\n\n2. Why does Kerouac repeat the word “mad” several times?\n\n3. What does the phrase “American Night” suggest about America in this passage?\n\n4. How does Kerouac portray youthful energy and excitement in this passage?\n\n5. Do you think the narrator’s idea of “the mad ones” is inspiring, dangerous, or both? Explain.\n\n6. Why are the characters drawn to extreme experiences and intense emotions?\n\n7. In what ways does the excerpt reflect Beat Generation values?\n\n8. How does the passage challenge traditional ideas of success or stability?\n\n9. Why do you think this passage has become one of the most famous sections of On the Road?\n\nExcerpt 2\n\n1. How does this passage explore the theme of dissatisfaction in American life?\n\n2. In what ways does the narrator judge the girl and her lifestyle?\n\n3. How does Kerouac portray small-town or conventional American life?\n\n4. What does the narrator believe people are “aching to do”?\n\n5. What does the passage suggest about loneliness and isolation?\n\n6. How does the passage reflect Beat Generation ideas about conformity and freedom?\n\n7. Is the narrator fair in his judgment of the girl? Why or why not?\n\n8. Could the girl’s simple life actually contain happiness that the narrator cannot understand?\n\nCompare this passage’s view of America with the “mad ones” passage (from excerpt 1) earlier in the novel.",
    "steps": [
      "Read both classroom excerpts in an authorised source.",
      "Distinguish the narrator’s judgments from what the passage establishes.",
      "Use the model interpretations for study; personal opinions may differ."
    ],
    "source_refs": [
      {
        "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
        "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
        "page": 1
      },
      {
        "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
        "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
        "page": 2
      },
      {
        "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
        "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
        "page": 1
      },
      {
        "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
        "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
        "page": 2
      }
    ],
    "items": [
      {
        "id": "on-the-road-excerpt-1-1",
        "prompt": "How does the narrator romanticize unconventional people?",
        "answer": "Passionate rebels; extraordinary lives; almost heroic figures.",
        "explanation": "The narrator selects restless, unconventional people as his ideal companions and surrounds them with spectacular light imagery. His admiration is a perspective, not proof that every action is admirable.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 1 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 1 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-2",
        "prompt": "Why does Kerouac repeat the word “mad” several times?",
        "answer": "Intensity; desire; urgency; insistent, speech-like rhythm.",
        "explanation": "The repeated adjective links living, talking and spiritual longing in a rhythmic list. In this context it chiefly conveys intense appetite for experience; it is not a clinical diagnosis.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 2 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 2 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-3",
        "prompt": "What does the phrase “American Night” suggest about America in this passage?",
        "answer": "Restlessness; mystery; uncertainty; possibility mixed with unease.",
        "explanation": "The national nighttime setting broadens the private story into a vision of America. The surrounding swirl, dust and later sadness make uncertainty and possible harm part of that vision, alongside excitement.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 3 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 3 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-4",
        "prompt": "How does Kerouac portray youthful energy and excitement in this passage?",
        "answer": "Dancing; rushing; repetition; explosive fireworks imagery.",
        "explanation": "Rapid movement, repeated words and an extended comparison with brilliant fireworks make the people seem intensely alive. Fireworks also provide a useful basis for discussing how brief such brilliance may be.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 4 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 4 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-5",
        "prompt": "Do you think the narrator’s idea of “the mad ones” is inspiring, dangerous, or both? Explain.",
        "answer": "Model view - both: creative freedom; recklessness and possible burnout.",
        "explanation": "One defensible model view admires enthusiasm and originality while noticing risky behaviour and the passage’s anticipation of later sadness. This is an illustrative argument, not the learner’s personal opinion.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 5 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 5 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-6",
        "prompt": "Why are the characters drawn to extreme experiences and intense emotions?",
        "answer": "Escape routine; feel alive; seek connection, meaning and fulfilment.",
        "explanation": "Their appetite for conversation, adventure and intense experience suggests resistance to an ordinary, restricted life. The language of wanting everything and seeking salvation also makes the search emotional and spiritual.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 6 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 6 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-7",
        "prompt": "In what ways does the excerpt reflect Beat Generation values?",
        "answer": "Nonconformity; spontaneity; freedom; intensity; spiritual searching.",
        "explanation": "The admired outsiders pursue immediate experience and unconventional relationships rather than respectable routine. These are values represented by this passage, not a claim that every Beat writer or every rebel behaved identically.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 7 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 7 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-8",
        "prompt": "How does the passage challenge traditional ideas of success or stability?",
        "answer": "Experiences over wealth; passion over respectability and security.",
        "explanation": "The narrator praises vivid living and unusual people instead of using employment, money or settled domestic life as his measure of success. This challenges conventional priorities without proving that stability has no value.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 8 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 8 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-1-9",
        "prompt": "Why do you think this passage has become one of the most famous sections of On the Road?",
        "answer": "Model reading - memorable imagery; musical rhythm; youthful longing.",
        "explanation": "A plausible explanation is the combination of recognisable longing for a fuller life with highly memorable rhythm and visual imagery. This is an interpretation of its appeal, not a documented survey of readers.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1,
            "locator": "Excerpt 1, question 9 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 1,
            "locator": "Excerpt 1, question 9 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-1",
        "prompt": "How does this passage explore the theme of dissatisfaction in American life?",
        "answer": "Unfulfilled desires; repetitive routines; uncertainty about life’s direction.",
        "explanation": "The conversation moves from ordinary leisure to questions about what people really want. The narrator reads the girl’s routines as signs of unfulfilled desire, and the final questions leave fulfilment unresolved.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 1 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 1 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-2",
        "prompt": "In what ways does the narrator judge the girl and her lifestyle?",
        "answer": "Physically attractive, yet dull, passive and lost - in his judgment.",
        "explanation": "His attention begins with her appearance, then turns to harsh judgments about her conversation and desires. These assessments belong to the narrator; the reader need not accept them as an objective account of her entire life.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 2 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 2 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-3",
        "prompt": "How does Kerouac portray small-town or conventional American life?",
        "answer": "Through the narrator: repetition, limited horizons and social expectations.",
        "explanation": "Porch sitting, family routines and familiar leisure recur in the conversation. The narrator interprets these patterns as constrained and unsatisfying, but the passage does not establish that all small-town lives are unhappy.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 3 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 3 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-4",
        "prompt": "What does the narrator believe people are “aching to do”?",
        "answer": "Fulfil desires; seek intimacy and sexual freedom; live more fully.",
        "explanation": "His questions about boyfriends and sex suggest suppressed intimacy and sexual desire. The later shift to what everyone wants broadens this into a search for fuller living; the passage does not supply one definite universal answer.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 4 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 4 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-5",
        "prompt": "What does the passage suggest about loneliness and isolation?",
        "answer": "Emotional distance; unspoken desires; company without real understanding.",
        "explanation": "People can speak and share a bus yet fail to understand one another. The narrator’s forceful questions do not establish closeness, and the girl’s uncertainty leaves an emotional gap between them.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 5 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 5 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-6",
        "prompt": "How does the passage reflect Beat Generation ideas about conformity and freedom?",
        "answer": "Expected routines versus self-discovery, desire and freely chosen experience.",
        "explanation": "The narrator contrasts socially expected behaviour with discovering and expressing one’s desires. His own assumption that freedom must look like his preferred lifestyle can also be questioned.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 6 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 6 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-7",
        "prompt": "Is the narrator fair in his judgment of the girl? Why or why not?",
        "answer": "Model view - not entirely: limited knowledge; objectification; projected values.",
        "explanation": "One defensible response is that a brief conversation cannot reveal the girl’s entire inner life. His focus on her body and insistence on his own standard of excitement make his judgment partial and condescending.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 7 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 7 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-excerpt-2-8",
        "prompt": "Could the girl’s simple life actually contain happiness that the narrator cannot understand?",
        "answer": "Model view - possibly: family, familiarity and security; evidence remains limited.",
        "explanation": "The question permits an alternative interpretation: ordinary routines may contain forms of satisfaction the narrator overlooks. The text reports his impression of her unhappiness; it does not prove either that she is happy or that her whole life is empty.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Excerpt 2, question 8 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Excerpt 2, question 8 - model interpretation"
          }
        ]
      },
      {
        "id": "on-the-road-comparison",
        "prompt": "Compare this passage’s view of America with the “mad ones” passage (from excerpt 1) earlier in the novel.",
        "answer": "First: ecstatic rebellion, with hints of burnout. Second: stalled conformity, unmet desires. Both: hunger for meaning.",
        "explanation": "The first passage celebrates unusual people through movement and fireworks, while already anticipating sadness. The second centres on repetitive routines, difficult communication and uncertain desire. Both ask what a fuller life might be, but neither establishes that all excitement brings fulfilment or all routine prevents it.",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2,
            "locator": "Comparison of excerpts 1 and 2 - original task"
          },
          {
            "id": "85d08d35e8f40f9f14fcb59c36e334f7a82de915ec179ddb8211a47a91704fa2",
            "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
            "page": 2,
            "locator": "Comparison of excerpts 1 and 2 - model interpretation"
          }
        ]
      }
    ],
    "solutions": [
      {
        "id": "on-the-road-model-filled-pdf",
        "title": "On the Road: all 18 model answers in the original worksheet",
        "format": "pdf",
        "sha256": "6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466",
        "size": 58054,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/6614204b38151347f0d75105f71d50494fa44b40906daceb8154a4414f9f5466.pdf",
        "source_refs": [
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 1
          },
          {
            "id": "4a6c664dd1f5f648e02273184a8eb986350abd431d1e355118737a8dc43c9aa6",
            "sha256": "d69658f1ce1e041cb0b0d81eff898062803e5d9b2ea60dac67943ff3ef60a761",
            "page": 2
          }
        ]
      }
    ]
  },
  {
    "source_id": "4c77844aadb1cbfdbac1d1803f5075cf08716eaccc266e0b570c46b0427b1609",
    "sha256": "7bda676920b10031768bac0707aaced702d3d76f46c3970aa152f7e364b64e23",
    "subject": "geography",
    "topic": "section-6c7bc2f03527eadf79645bc510ab81c3",
    "reviewed": true,
    "reviewed_on": "2026-12-01",
    "language": "cs",
    "title": "Regiony Asie – zadání prezentace",
    "prompt": "Regiony Asie – zadání prezentace \nPožadavky ke zpracování prezentace: každý se prosím zapište k jednomu asijskému státu, na \nkterý následně zpracujete prezentaci v PowerPointu (v Canvě). Témata prezentací budou \nprezentována v takovém pořadí, v jakém jdou po sobě v tabulce. Prezentace si připravte cca \nna 8 minut. Váha prezentace bude 5. Z každého regionu musí být obsazeny minimálně 3 státy \n(vyjma Severní Asie).  \nPrezentace by měla zahrnovat: základní údaje o státu (vymezení polohy, státní zřízení, \nadministrativní členění, hlava státu atd.), přírodní podmínky (vodstvo, povrch, podnebí), \ncharakteristiku obyvatelstva (demografické údaje, rasy, jazyky, náboženství, kultura, \nproblémy) a charakteristiku hospodářství (zemědělství, průmysl, služby), památky a \nzajímavosti o daném státu (např. známe osobnosti, vynálezy apod.). Součástí prezentace by \nměly být obrázky, mapky / grafy tykající se daného státu a také alespoň tři zdroje, ze kterých \njste při tvorbě prezentace čerpali. Prezentaci mi prosím pošlete na email nejpozději den \npředem, než budete prezentovat, ať se na ní mohu ještě podívat. \n \nRegion  Stát Jméno tvůrce  \nJihozápadní Asie Bahrajn  \nIrák   \nIrán  \nIzrael   \n Jemen  \nJordánsko  \nKatar   \nKuvajt   \nLibanon  \nOmán   \nPalestina   \nSaúdská Arábie  \nSpojené arabské emiráty  \nSýrie  \nTurecko   \nZakavkazsko Arménie  \nÁzerbájdžán  \nGruzie  \nJižní Asie Afghánistán  \nBangladéš  \nBhútán  \nIndie  \nMaledivy  \nNepál  \nPákistán  \nSrí Lanka  \nJihovýchodní Asie Brunej  \n\nFilipíny  \nIndonésie  \nKambodža  \nLaos  \nMalajsie  \nMyanmar (Barma)  \nSingapur  \nThajsko  \nVietnam  \nVýchodní Timor  \nVýchodní Asie  Čína  \nJaponsko  \nJižní Korea  \nMongolsko  \nSeverní Korea  \nTchaj-wan  \nStřední Asie Kazachstán  \nKyrgyzstán  \nTádžikistán  \nTurkmenistán  \nUzbekistán  \nSeverní Asie Rusko",
    "steps": [
      "Vyber si asijský stát a ověř zápis do tabulky; z každého regionu mají být obsazeny alespoň tři státy s výjimkou Severní Asie.",
      "Připrav přibližně osmiminutovou prezentaci v PowerPointu nebo Canvě podle úplného zadání. Zahrň základní údaje, přírodní podmínky, obyvatelstvo, hospodářství, památky a zajímavosti, obrázky, mapy nebo grafy a alespoň tři zdroje.",
      "Termín prezentace ověř u vyučujícího. Podle zadání má být prezentace poslána e-mailem nejpozději den před prezentováním; konkrétní kalendářní datum v podkladu uvedeno není."
    ],
    "blocker": "K hotové prezentaci chybí tvůj vybraný stát, potvrzený zápis a datum prezentování. Tabulka v ověřeném podkladu má všechna pole jmen prázdná. Bez těchto údajů nelze připravit osobní výslednou prezentaci ani určit deadline. Zatím je zveřejněné celé zadání; žádný stát, zápis ani datum nejsou doplněné odhadem.",
    "source_refs": [
      {
        "id": "4c77844aadb1cbfdbac1d1803f5075cf08716eaccc266e0b570c46b0427b1609",
        "sha256": "7bda676920b10031768bac0707aaced702d3d76f46c3970aa152f7e364b64e23",
        "page": 1
      },
      {
        "id": "4c77844aadb1cbfdbac1d1803f5075cf08716eaccc266e0b570c46b0427b1609",
        "sha256": "7bda676920b10031768bac0707aaced702d3d76f46c3970aa152f7e364b64e23",
        "page": 2
      }
    ]
  },
  {
    "source_id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
    "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
    "subject": "law",
    "topic": "section-18f24af8ad07b35c95116fcfcfc78dee",
    "language": "en",
    "reviewed": true,
    "reviewed_on": "2026-12-18",
    "title": "Protecting Offenders’ Rights — Hendricks worksheet",
    "prompt": "Name: _______________________________\t\t\t\t\t        Date: __________________\nProtecting Offenders' Rights\nCase Study Worksheet\nFacts\n• What are the facts in this case? (Highlight in the reading)\n• Now look carefully at each fact you have identified. List the appropriate “facts” under each category.\n1. Which facts in this case are facts that cannot be questioned?\n2. Which facts in the case are suggested by other facts, but are not actually stated?\n3. What else do you need to know? List the facts that are missing from the case.\n4. Which facts will be most important in deciding the outcome of this case?\nIssues\n1. Who is involved in this case?\n2. What does each person/group involved want to happen?\n3. What is the most important issue in this case?\nDecision\n1. How would you judge this case? Circle at least one.\n• Declare the state law constitutional.\n• Declare the state law unconstitutional.\n• Support the prisoner’s rights as involved in this case only.\n2. Explain your reasons for making this decision.\n3. Given your decision, describe what will happen as a result of the case.",
    "steps": [
      "Read the complete historical case study and distinguish stated facts, reported arguments and inferences. The annotated reading highlights the factual account without changing the original text.",
      "All ten original worksheet questions have explained model answers in their original response positions. The three decision options remain available, with one clearly labelled worked example.",
      "Keep Name and Date blank unless you choose to complete your own copy. A model judgement is a study example and does not state your personal view."
    ],
    "blocker": "The Hendricks worksheet itself has ten completed model answers. No additional E.U. or Ethiopian case facts are supplied for the separate presentation’s slide 10, so those unrelated discussion questions remain open. No personal stance, additional unseen classroom instructions or Moodle submission is represented.",
    "source_refs": [
      {
        "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
        "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
        "locator": "Original worksheet, Facts / Issues / Decision and all ten questions"
      },
      {
        "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
        "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
        "locator": "Historical case reading, Facts / Case Analysis / Significance"
      },
      {
        "id": "814ea85df1b56dc538d786c906eb4cdb08e3a422bc5272796ec8fc4a921a0ad4",
        "sha256": "26a215df0998fc7580f556c7a8c990de9d44396ff8bef5289cf392e98cbb4859",
        "locator": "Classroom presentation, slides 1–10"
      }
    ],
    "items": [
      {
        "id": "hendricks-1",
        "prompt": "1. Which facts in this case are facts that cannot be questioned?",
        "answer": "The reading states that Kansas enacted its Act in 1994; Hendricks had previous convictions, completed his prison term and was then civilly confined. It reports his admission about controlling his behaviour and a psychologist’s testimony.",
        "explanation": "These are facts explicitly given by the classroom reading. Testimony is a reported statement, not an independent medical conclusion. Kansas’s and Hendricks’s competing claims are not both established facts.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Facts question 1"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-2",
        "prompt": "2. Which facts in the case are suggested by other facts, but are not actually stated?",
        "answer": "A possible inference is that release would require a risk-management and support plan. Another is that a disagreement about clinical terminology could affect how experts and lawyers describe the same condition. Neither detail is established by this short reading.",
        "explanation": "An inference follows from stated conduct or arguments; it is not an extra proven event. Do not invent a future offence or assume that every convicted person will reoffend.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Facts question 2"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-3",
        "prompt": "3. What else do you need to know? List the facts that are missing from the case.",
        "answer": "We need the evidence of present risk and behavioural control; what treatment is actually available; the conditions and purpose of confinement; and the procedures for review and release.",
        "explanation": "The short reading does not provide all these details. Missing from this extract does not mean absent from the actual statute or court record.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Facts question 3"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-4",
        "prompt": "4. Which facts will be most important in deciding the outcome of this case?",
        "answer": "The key facts are the relationship between his condition and future dangerousness, the admission about behavioural control, and whether confinement functions as treatment and protection or as punishment.",
        "explanation": "Past convictions supply context, but past wrongdoing alone does not settle whether a new civil confinement is constitutionally justified.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Facts question 4"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-5",
        "prompt": "1. Who is involved in this case?",
        "answer": "Leroy Hendricks; the State of Kansas and its responsible officials; the courts; and members of the public, particularly children potentially at risk.",
        "explanation": "The direct litigating parties are Kansas and Hendricks. The wider groups identify interests affected by the dispute.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Issues question 1"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-6",
        "prompt": "2. What does each person/group involved want to happen?",
        "answer": "Hendricks seeks protection of physical liberty and challenges further confinement. Kansas seeks to uphold the Act and retain a civil route to treatment and public protection. The public has an interest in safety and lawful government.",
        "explanation": "Describe each position fairly. The reading reports an argument about little or no treatment; do not convert that contested claim into a finding.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Issues question 2"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-7",
        "prompt": "3. What is the most important issue in this case?",
        "answer": "Can Kansas constitutionally confine Hendricks under a civil scheme after his criminal sentence, and is that confinement civil protection/treatment or an additional punishment?",
        "explanation": "The distinction matters to the double-jeopardy and ex-post-facto challenges. The liberty and due-process question also requires justification and safeguards.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Issues question 3"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-8",
        "prompt": "1. How would you judge this case? Circle at least one.",
        "answer": "MODEL EXAMPLE: Declare the state law constitutional, as applied under the narrow civil-commitment conditions examined by the Court.",
        "explanation": "This is a worked classroom position, not the learner’s personal opinion. A reasoned alternative can be discussed; it must engage with the facts and safeguards.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Decision question 1"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-9",
        "prompt": "2. Explain your reasons for making this decision.",
        "answer": "MODEL REASONS: Protection can justify narrowly defined civil confinement when a relevant condition is linked to dangerousness, supported by proper proof and review. A label alone is insufficient. Confinement must not be a device for extra criminal punishment.",
        "explanation": "Historical check: in 1997 the Supreme Court upheld this scheme as civil and nonpunitive against the challenges before it. This is not a blanket approval of all restrictions on offenders. Historical source: https://www.law.cornell.edu/supct/html/95-1649.ZO.html (1997 majority opinion). Its scope is the scheme and constitutional challenges considered in that case.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Decision question 2"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-10",
        "prompt": "3. Given your decision, describe what will happen as a result of the case.",
        "answer": "In this model decision, the constitutional challenge does not require Hendricks’s release. Continued civil confinement still depends on the applicable criteria and review, rather than a new punishment for the old conviction.",
        "explanation": "Historical outcome: the U.S. Supreme Court reversed the Kansas Supreme Court. Do not describe the result as a new criminal conviction or assume permanent confinement without review. Historical source: https://www.law.cornell.edu/supct/html/95-1649.ZO.html (1997 majority opinion). Its scope is the scheme and constitutional challenges considered in that case.",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "original worksheet; Decision question 3"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Facts / Case Analysis / Significance"
          }
        ]
      }
    ],
    "solutions": [
      {
        "id": "hendricks-worksheet-filled-docx",
        "title": "Hendricks: completed original worksheet with ten explained model answers",
        "format": "docx",
        "sha256": "67562a34f0070ef21c62b90cde9d6c33decda7ffe90738015c7745ae64ab509d",
        "size": 14484,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/67562a34f0070ef21c62b90cde9d6c33decda7ffe90738015c7745ae64ab509d.docx",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "Original worksheet, Facts / Issues / Decision and all ten questions"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Historical case reading, Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-worksheet-filled-pdf",
        "title": "Hendricks: completed original worksheet with ten explained model answers",
        "format": "pdf",
        "sha256": "4c6d0e601f0d715042586aced00decd8e7cc3d8cb14f63a443f44d20f18b9417",
        "size": 54672,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/4c6d0e601f0d715042586aced00decd8e7cc3d8cb14f63a443f44d20f18b9417.pdf",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "Original worksheet, Facts / Issues / Decision and all ten questions"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Historical case reading, Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-reading-annotated-docx",
        "title": "Hendricks: original reading with reported facts highlighted",
        "format": "docx",
        "sha256": "0febfe31732102f9389f11e8207d453ed7b5d65965b094e106a7eaa428d85e9e",
        "size": 13549,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/0febfe31732102f9389f11e8207d453ed7b5d65965b094e106a7eaa428d85e9e.docx",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "Original worksheet, Facts / Issues / Decision and all ten questions"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Historical case reading, Facts / Case Analysis / Significance"
          }
        ]
      },
      {
        "id": "hendricks-reading-annotated-pdf",
        "title": "Hendricks: original reading with reported facts highlighted",
        "format": "pdf",
        "sha256": "1fe9b9cd8b012fa16e5cbdced099b14d067e002208fbd854da2d91623ba6e021",
        "size": 71842,
        "url": "https://github.com/hphugosm/study/releases/download/studylo-learning-v1/1fe9b9cd8b012fa16e5cbdced099b14d067e002208fbd854da2d91623ba6e021.pdf",
        "source_refs": [
          {
            "id": "6ec8fa4f66bc80f5ceeb2e68171aba6fc1e839f04cccd9498d1b2b3aee0d8c4c",
            "sha256": "7588ef122c78754e14ceaf714cf8d570cb9632476160ccbc35ad2601e0d402af",
            "locator": "Original worksheet, Facts / Issues / Decision and all ten questions"
          },
          {
            "id": "ffdcf6c27733a76d40360923bb10b47424ffa1b09d1db64324e05f4592b68a66",
            "sha256": "ab1fd79fc1e6fa0c609a9c94ef52078033ae8733fb838d6876d63f2e2d2c7443",
            "locator": "Historical case reading, Facts / Case Analysis / Significance"
          }
        ]
      }
    ]
  }
]);
