import OrderedMap "mo:base/OrderedMap";
import Text "mo:base/Text";
import Time "mo:base/Time";
import Iter "mo:base/Iter";
import Principal "mo:base/Principal";
import Nat "mo:base/Nat";
import Debug "mo:base/Debug";
import Array "mo:base/Array";
import Int "mo:base/Int";

actor AbadiIlmu {

  public type Question = {
    questionText : Text;
    options : [Text];
    correctAnswer : Nat;
  };

  public type Quiz = {
    id : Text;
    title : Text;
    creator : Principal;
    createdAt : Time.Time;
    questions : [Question];
    playCount : Nat;
  };

  transient let quizMap = OrderedMap.Make<Text>(Text.compare);
  transient let trendingMap = OrderedMap.Make<Text>(Text.compare);

  var quizzes : OrderedMap.Map<Text, Quiz> = quizMap.empty();
  var trending : OrderedMap.Map<Text, Nat> = trendingMap.empty();

  public shared ({ caller }) func createQuiz(title : Text, questions : [Question]) : async Text {
    if (questions.size() < 1 or questions.size() > 50) {
      Debug.trap("Jumlah pertanyaan harus antara 1-50");
    };

    let quizId = Text.concat(title, Nat.toText(Int.abs(Time.now())));
    let newQuiz : Quiz = {
      id = quizId;
      title;
      creator = caller;
      createdAt = Time.now();
      questions;
      playCount = 0;
    };

    quizzes := quizMap.put(quizzes, quizId, newQuiz);
    quizId;
  };

  public query func getQuiz(quizId : Text) : async ?Quiz {
    quizMap.get(quizzes, quizId);
  };

  public query func getAllQuizzes() : async [Quiz] {
    Iter.toArray(quizMap.vals(quizzes));
  };

  public query func getTrendingQuizzes() : async [Quiz] {
    let sortedTrending = Iter.toArray(quizMap.vals(quizzes));
    sortedTrending;
  };

  public query func searchQuizzes(searchTerm : Text) : async [Quiz] {
    let results = Iter.toArray(quizMap.vals(quizzes));
    Array.filter(
      results,
      func(quiz : Quiz) : Bool {
        Text.contains(Text.toLowercase(quiz.title), #text(Text.toLowercase(searchTerm)));
      },
    );
  };

  public shared func incrementPlayCount(quizId : Text) : async () {
    switch (quizMap.get(quizzes, quizId)) {
      case (null) { Debug.trap("Kuis tidak ditemukan") };
      case (?quiz) {
        let updatedQuiz = {
          id = quiz.id;
          title = quiz.title;
          creator = quiz.creator;
          createdAt = quiz.createdAt;
          questions = quiz.questions;
          playCount = quiz.playCount + 1;
        };
        quizzes := quizMap.put(quizzes, quizId, updatedQuiz);
      };
    };
  };
};

