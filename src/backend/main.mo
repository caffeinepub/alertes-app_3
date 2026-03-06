import Int "mo:core/Int";
import Float "mo:core/Float";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  module UserConfig {
    public type T = {
      contactName : Text;
      contactPhone : Text;
      theme : Text;
    };

    public func compare(config1 : T, config2 : T) : Order.Order {
      switch (Text.compare(config1.contactName, config2.contactName)) {
        case (#equal) {
          switch (Text.compare(config1.contactPhone, config2.contactPhone)) {
            case (#equal) { Text.compare(config1.theme, config2.theme) };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };

    public func default() : T {
      {
        contactName = "";
        contactPhone = "";
        theme = "dark";
      };
    };
  };

  type AlertLog = {
    timestamp : Int;
    latitude : Float;
    longitude : Float;
  };

  public type UserProfile = {
    name : Text;
  };

  // Persistent storage
  let userConfigs = Map.empty<Principal, UserConfig.T>();
  let alertLogs = Map.empty<Principal, [AlertLog]>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authorization system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile management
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

  // User config management
  public shared ({ caller }) func saveUserConfig(contactName : Text, contactPhone : Text, theme : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save configs");
    };

    let config : UserConfig.T = {
      contactName;
      contactPhone;
      theme;
    };
    userConfigs.add(caller, config);
  };

  public query ({ caller }) func getUserConfig() : async UserConfig.T {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access configs");
    };

    switch (userConfigs.get(caller)) {
      case (null) { UserConfig.default() };
      case (?config) { config };
    };
  };

  // Alert logging
  public shared ({ caller }) func logAlert(latitude : Float, longitude : Float) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log alerts");
    };

    let alert : AlertLog = {
      timestamp = Time.now();
      latitude;
      longitude;
    };

    let currentLogs = switch (alertLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs };
    };

    alertLogs.add(caller, currentLogs.concat([alert]));
  };

  public query ({ caller }) func getAlertHistory() : async [AlertLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access alert history");
    };

    switch (alertLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs };
    };
  };

  // Static content - public access
  public query ({ caller }) func getAboutContent() : async Text {
    "Ce widget a été développé pour améliorer votre sécurité personnelle. Il vous permet d'envoyer facilement des alertes à vos contacts d'urgence via WhatsApp."
  };

  public query ({ caller }) func getIntegrationConfig() : async Text {
    "Pour intégrer ce widget, ajoutez simplement un lien sur votre page d'accueil de smartphone. Aucune configuration supplémentaire n'est requise."
  };
};
