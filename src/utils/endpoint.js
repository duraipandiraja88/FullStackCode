

module.exports = class EndPoint {

    // Base URL
    USER_BASE_URL = "/api/user";
    ASSET_BASE_URL = "/api/asset";

    //asset endpoints
    ASSET_CREATE = "/create/asset";
    ASSET_READ= "/read/asset";
    ASSET_UPDATE = "/update/asset";
    ASSET_DELETE = "/delete/asset";
    ASSET_METRIC="/metric/asset";

    // User Endpoints
    USER_CREATE = "/create/user";
    USER_READ_ONE = "/read/:UserID";
    USER_READ_ALL = "/read/users";
    USER_EDIT = "/edit/user";
    USER_DELETE = "/delete/:UserID";
    USER_METRIC = "/metric/users";

}