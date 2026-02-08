import List "mo:core/List";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  type Inquiry = {
    name : Text;
    phone : Text;
    email : Text;
    travelDates : Text;
    message : Text;
    context : Text;
    timestamp : Time.Time;
  };

  module Inquiry {
    public type Context = {
      #timestamp;
      #name;
    };

    func compareBy(context : Context) : (Inquiry, Inquiry) -> Order.Order {
      func(a, b) {
        switch (context) {
          case (#timestamp) { Int.compare(a.timestamp, b.timestamp) };
          case (#name) { Text.compare(a.name, b.name) };
        };
      };
    };

    public func getCompareFunction(context : ?Context) : (Inquiry, Inquiry) -> Order.Order {
      switch (context) {
        case (?context) { compareBy(context) };
        case (null) { compareBy(#timestamp) };
      };
    };
  };

  let inquiries = List.empty<Inquiry>();

  public shared ({ caller }) func submitInquiry(
    name : Text,
    phone : Text,
    email : Text,
    travelDates : Text,
    message : Text,
    context : Text,
  ) : async () {
    let inquiry : Inquiry = {
      name;
      phone;
      email;
      travelDates;
      message;
      context;
      timestamp = Time.now();
    };
    inquiries.add(inquiry);
  };

  public query ({ caller }) func getInquiries(sortBy : ?Inquiry.Context) : async [Inquiry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view inquiries");
    };
    let compare = Inquiry.getCompareFunction(sortBy);
    inquiries.values().toArray().sort();
  };
};
