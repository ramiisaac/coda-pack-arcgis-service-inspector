'use strict';
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/mersenne-twister/src/mersenne-twister.js
var require_mersenne_twister = __commonJS({
  "node_modules/mersenne-twister/src/mersenne-twister.js"(exports2, module2) {
    init_crypto_shim();
    var MersenneTwister2 = /* @__PURE__ */ __name(function(seed) {
      if (seed == void 0) {
        seed = (/* @__PURE__ */ new Date()).getTime();
      }
      this.N = 624;
      this.M = 397;
      this.MATRIX_A = 2567483615;
      this.UPPER_MASK = 2147483648;
      this.LOWER_MASK = 2147483647;
      this.mt = new Array(this.N);
      this.mti = this.N + 1;
      if (seed.constructor == Array) {
        this.init_by_array(seed, seed.length);
      } else {
        this.init_seed(seed);
      }
    }, "MersenneTwister");
    MersenneTwister2.prototype.init_seed = function(s) {
      this.mt[0] = s >>> 0;
      for (this.mti = 1; this.mti < this.N; this.mti++) {
        var s = this.mt[this.mti - 1] ^ this.mt[this.mti - 1] >>> 30;
        this.mt[this.mti] = (((s & 4294901760) >>> 16) * 1812433253 << 16) + (s & 65535) * 1812433253 + this.mti;
        this.mt[this.mti] >>>= 0;
      }
    };
    MersenneTwister2.prototype.init_by_array = function(init_key, key_length) {
      var i, j, k;
      this.init_seed(19650218);
      i = 1;
      j = 0;
      k = this.N > key_length ? this.N : key_length;
      for (; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1664525 << 16) + (s & 65535) * 1664525) + init_key[j] + j;
        this.mt[i] >>>= 0;
        i++;
        j++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
        if (j >= key_length)
          j = 0;
      }
      for (k = this.N - 1; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1566083941 << 16) + (s & 65535) * 1566083941) - i;
        this.mt[i] >>>= 0;
        i++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
      }
      this.mt[0] = 2147483648;
    };
    MersenneTwister2.prototype.random_int = function() {
      var y;
      var mag01 = new Array(0, this.MATRIX_A);
      if (this.mti >= this.N) {
        var kk;
        if (this.mti == this.N + 1)
          this.init_seed(5489);
        for (kk = 0; kk < this.N - this.M; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + this.M] ^ y >>> 1 ^ mag01[y & 1];
        }
        for (; kk < this.N - 1; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + (this.M - this.N)] ^ y >>> 1 ^ mag01[y & 1];
        }
        y = this.mt[this.N - 1] & this.UPPER_MASK | this.mt[0] & this.LOWER_MASK;
        this.mt[this.N - 1] = this.mt[this.M - 1] ^ y >>> 1 ^ mag01[y & 1];
        this.mti = 0;
      }
      y = this.mt[this.mti++];
      y ^= y >>> 11;
      y ^= y << 7 & 2636928640;
      y ^= y << 15 & 4022730752;
      y ^= y >>> 18;
      return y >>> 0;
    };
    MersenneTwister2.prototype.random_int31 = function() {
      return this.random_int() >>> 1;
    };
    MersenneTwister2.prototype.random_incl = function() {
      return this.random_int() * (1 / 4294967295);
    };
    MersenneTwister2.prototype.random = function() {
      return this.random_int() * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_excl = function() {
      return (this.random_int() + 0.5) * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_long = function() {
      var a = this.random_int() >>> 5, b = this.random_int() >>> 6;
      return (a * 67108864 + b) * (1 / 9007199254740992);
    };
    module2.exports = MersenneTwister2;
  }
});

// node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js
function getRandomValues(abv) {
  var l = abv.length;
  while (l--) {
    abv[l] = Math.floor(randomFloat() * 256);
  }
  return abv;
}
function randomFloat() {
  return twister.random();
}
var MersenneTwister, twister, crypto;
var init_crypto_shim = __esm({
  "node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js"() {
    MersenneTwister = require_mersenne_twister();
    twister = new MersenneTwister(Math.random() * Number.MAX_SAFE_INTEGER);
    __name(getRandomValues, "getRandomValues");
    __name(randomFloat, "randomFloat");
    crypto = {
      getRandomValues
    };
    if (!global.crypto?.getRandomValues) {
      global.crypto = crypto;
    }
  }
});

// node_modules/@codahq/packs-sdk/dist/types.js
var require_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HttpStatusCode = exports2.SyncInterval = exports2.QuotaLimitType = exports2.FeatureSet = exports2.ReservedAuthenticationNames = exports2.TokenExchangeCredentialsLocation = exports2.PostSetupType = exports2.AuthenticationType = exports2.PackCategory = void 0;
    var PackCategory;
    (function(PackCategory2) {
      PackCategory2["CRM"] = "CRM";
      PackCategory2["Calendar"] = "Calendar";
      PackCategory2["Communication"] = "Communication";
      PackCategory2["DataStorage"] = "DataStorage";
      PackCategory2["Design"] = "Design";
      PackCategory2["Financial"] = "Financial";
      PackCategory2["Fun"] = "Fun";
      PackCategory2["Geo"] = "Geo";
      PackCategory2["IT"] = "IT";
      PackCategory2["Mathematics"] = "Mathematics";
      PackCategory2["Organization"] = "Organization";
      PackCategory2["Recruiting"] = "Recruiting";
      PackCategory2["Shopping"] = "Shopping";
      PackCategory2["Social"] = "Social";
      PackCategory2["Sports"] = "Sports";
      PackCategory2["Travel"] = "Travel";
      PackCategory2["Weather"] = "Weather";
    })(PackCategory || (exports2.PackCategory = PackCategory = {}));
    var AuthenticationType2;
    (function(AuthenticationType3) {
      AuthenticationType3["None"] = "None";
      AuthenticationType3["HeaderBearerToken"] = "HeaderBearerToken";
      AuthenticationType3["CustomHeaderToken"] = "CustomHeaderToken";
      AuthenticationType3["MultiHeaderToken"] = "MultiHeaderToken";
      AuthenticationType3["QueryParamToken"] = "QueryParamToken";
      AuthenticationType3["MultiQueryParamToken"] = "MultiQueryParamToken";
      AuthenticationType3["OAuth2"] = "OAuth2";
      AuthenticationType3["OAuth2ClientCredentials"] = "OAuth2ClientCredentials";
      AuthenticationType3["WebBasic"] = "WebBasic";
      AuthenticationType3["Custom"] = "Custom";
      AuthenticationType3["AWSAccessKey"] = "AWSAccessKey";
      AuthenticationType3["AWSAssumeRole"] = "AWSAssumeRole";
      AuthenticationType3["CodaApiHeaderBearerToken"] = "CodaApiHeaderBearerToken";
      AuthenticationType3["GoogleDomainWideDelegation"] = "GoogleDomainWideDelegation";
      AuthenticationType3["GoogleServiceAccount"] = "GoogleServiceAccount";
      AuthenticationType3["Various"] = "Various";
    })(AuthenticationType2 || (exports2.AuthenticationType = AuthenticationType2 = {}));
    var PostSetupType;
    (function(PostSetupType2) {
      PostSetupType2["SetEndpoint"] = "SetEndPoint";
    })(PostSetupType || (exports2.PostSetupType = PostSetupType = {}));
    var TokenExchangeCredentialsLocation;
    (function(TokenExchangeCredentialsLocation2) {
      TokenExchangeCredentialsLocation2["Automatic"] = "Automatic";
      TokenExchangeCredentialsLocation2["Body"] = "Body";
      TokenExchangeCredentialsLocation2["AuthorizationHeader"] = "AuthorizationHeader";
    })(TokenExchangeCredentialsLocation || (exports2.TokenExchangeCredentialsLocation = TokenExchangeCredentialsLocation = {}));
    var ReservedAuthenticationNames;
    (function(ReservedAuthenticationNames2) {
      ReservedAuthenticationNames2["Default"] = "defaultUserAuthentication";
      ReservedAuthenticationNames2["System"] = "systemAuthentication";
    })(ReservedAuthenticationNames || (exports2.ReservedAuthenticationNames = ReservedAuthenticationNames = {}));
    var FeatureSet;
    (function(FeatureSet2) {
      FeatureSet2["Basic"] = "Basic";
      FeatureSet2["Pro"] = "Pro";
      FeatureSet2["Team"] = "Team";
      FeatureSet2["Enterprise"] = "Enterprise";
    })(FeatureSet || (exports2.FeatureSet = FeatureSet = {}));
    var QuotaLimitType;
    (function(QuotaLimitType2) {
      QuotaLimitType2["Action"] = "Action";
      QuotaLimitType2["Getter"] = "Getter";
      QuotaLimitType2["Sync"] = "Sync";
      QuotaLimitType2["Metadata"] = "Metadata";
    })(QuotaLimitType || (exports2.QuotaLimitType = QuotaLimitType = {}));
    var SyncInterval;
    (function(SyncInterval2) {
      SyncInterval2["Manual"] = "Manual";
      SyncInterval2["Daily"] = "Daily";
      SyncInterval2["Hourly"] = "Hourly";
      SyncInterval2["EveryTenMinutes"] = "EveryTenMinutes";
    })(SyncInterval || (exports2.SyncInterval = SyncInterval = {}));
    var HttpStatusCode;
    (function(HttpStatusCode2) {
      HttpStatusCode2[HttpStatusCode2["Ok"] = 200] = "Ok";
      HttpStatusCode2[HttpStatusCode2["Created"] = 201] = "Created";
      HttpStatusCode2[HttpStatusCode2["Accepted"] = 202] = "Accepted";
      HttpStatusCode2[HttpStatusCode2["NoContent"] = 204] = "NoContent";
      HttpStatusCode2[HttpStatusCode2["MovedPermanently"] = 301] = "MovedPermanently";
      HttpStatusCode2[HttpStatusCode2["RedirectFound"] = 302] = "RedirectFound";
      HttpStatusCode2[HttpStatusCode2["PermanentRedirect"] = 308] = "PermanentRedirect";
      HttpStatusCode2[HttpStatusCode2["BadRequest"] = 400] = "BadRequest";
      HttpStatusCode2[HttpStatusCode2["Unauthorized"] = 401] = "Unauthorized";
      HttpStatusCode2[HttpStatusCode2["PaymentRequired"] = 402] = "PaymentRequired";
      HttpStatusCode2[HttpStatusCode2["Forbidden"] = 403] = "Forbidden";
      HttpStatusCode2[HttpStatusCode2["NotFound"] = 404] = "NotFound";
      HttpStatusCode2[HttpStatusCode2["NotAcceptable"] = 406] = "NotAcceptable";
      HttpStatusCode2[HttpStatusCode2["Conflict"] = 409] = "Conflict";
      HttpStatusCode2[HttpStatusCode2["Gone"] = 410] = "Gone";
      HttpStatusCode2[HttpStatusCode2["PayloadTooLarge"] = 413] = "PayloadTooLarge";
      HttpStatusCode2[HttpStatusCode2["UnprocessableEntity"] = 422] = "UnprocessableEntity";
      HttpStatusCode2[HttpStatusCode2["Locked"] = 423] = "Locked";
      HttpStatusCode2[HttpStatusCode2["ClientClosedRequest"] = 499] = "ClientClosedRequest";
      HttpStatusCode2[HttpStatusCode2["NotImplemented"] = 501] = "NotImplemented";
      HttpStatusCode2[HttpStatusCode2["TooManyRequests"] = 429] = "TooManyRequests";
      HttpStatusCode2[HttpStatusCode2["InternalServer"] = 500] = "InternalServer";
      HttpStatusCode2[HttpStatusCode2["BadGateway"] = 502] = "BadGateway";
      HttpStatusCode2[HttpStatusCode2["ServiceUnavailable"] = 503] = "ServiceUnavailable";
    })(HttpStatusCode || (exports2.HttpStatusCode = HttpStatusCode = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/api_types.js
var require_api_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api_types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TableRole = exports2.OptionsType = exports2.FutureLiveDates = exports2.PastLiveDates = exports2.AllPrecannedDates = exports2.PrecannedDate = exports2.FromNowDateRanges = exports2.PastLiveDateRanges = exports2.UntilNowDateRanges = exports2.PrecannedDateRange = exports2.isSyncExecutionContext = exports2.InvocationSource = exports2.InvocationErrorType = exports2.PermissionSyncMode = exports2.ValidFetchMethods = exports2.NetworkConnection = exports2.ConnectionRequirement = exports2.ParameterTypeInputMap = exports2.ParameterType = exports2.fileArray = exports2.imageArray = exports2.htmlArray = exports2.dateArray = exports2.booleanArray = exports2.numberArray = exports2.stringArray = exports2.isArrayType = exports2.Type = void 0;
    var Type;
    (function(Type2) {
      Type2[Type2["string"] = 0] = "string";
      Type2[Type2["number"] = 1] = "number";
      Type2[Type2["object"] = 2] = "object";
      Type2[Type2["boolean"] = 3] = "boolean";
      Type2[Type2["date"] = 4] = "date";
      Type2[Type2["html"] = 5] = "html";
      Type2[Type2["image"] = 6] = "image";
      Type2[Type2["file"] = 7] = "file";
      Type2[Type2["markdown"] = 8] = "markdown";
    })(Type || (exports2.Type = Type = {}));
    function isArrayType(obj) {
      return obj && obj.type === "array" && typeof obj.items === "number";
    }
    __name(isArrayType, "isArrayType");
    exports2.isArrayType = isArrayType;
    exports2.stringArray = {
      type: "array",
      items: Type.string
    };
    exports2.numberArray = {
      type: "array",
      items: Type.number
    };
    exports2.booleanArray = {
      type: "array",
      items: Type.boolean
    };
    exports2.dateArray = {
      type: "array",
      items: Type.date
    };
    exports2.htmlArray = {
      type: "array",
      items: Type.html
    };
    exports2.imageArray = {
      type: "array",
      items: Type.image
    };
    exports2.fileArray = {
      type: "array",
      items: Type.file
    };
    var ParameterType2;
    (function(ParameterType3) {
      ParameterType3["String"] = "string";
      ParameterType3["Number"] = "number";
      ParameterType3["Boolean"] = "boolean";
      ParameterType3["Date"] = "date";
      ParameterType3["Html"] = "html";
      ParameterType3["Image"] = "image";
      ParameterType3["File"] = "file";
      ParameterType3["Markdown"] = "markdown";
      ParameterType3["StringArray"] = "stringArray";
      ParameterType3["SparseStringArray"] = "sparseStringArray";
      ParameterType3["NumberArray"] = "numberArray";
      ParameterType3["SparseNumberArray"] = "sparseNumberArray";
      ParameterType3["BooleanArray"] = "booleanArray";
      ParameterType3["SparseBooleanArray"] = "sparseBooleanArray";
      ParameterType3["DateArray"] = "dateArray";
      ParameterType3["SparseDateArray"] = "sparseDateArray";
      ParameterType3["HtmlArray"] = "htmlArray`";
      ParameterType3["SparseHtmlArray"] = "sparseHtmlArray";
      ParameterType3["ImageArray"] = "imageArray";
      ParameterType3["SparseImageArray"] = "sparseImageArray";
      ParameterType3["FileArray"] = "fileArray";
      ParameterType3["SparseFileArray"] = "sparseFileArray";
      ParameterType3["MarkdownArray"] = "markdownArray`";
      ParameterType3["SparseMarkdownArray"] = "sparseMarkdownArray";
    })(ParameterType2 || (exports2.ParameterType = ParameterType2 = {}));
    exports2.ParameterTypeInputMap = {
      [ParameterType2.String]: Type.string,
      [ParameterType2.Number]: Type.number,
      [ParameterType2.Boolean]: Type.boolean,
      [ParameterType2.Date]: Type.date,
      [ParameterType2.Html]: Type.html,
      [ParameterType2.Image]: Type.image,
      [ParameterType2.File]: Type.file,
      [ParameterType2.Markdown]: Type.markdown,
      [ParameterType2.StringArray]: { type: "array", items: Type.string },
      [ParameterType2.NumberArray]: { type: "array", items: Type.number },
      [ParameterType2.BooleanArray]: { type: "array", items: Type.boolean },
      [ParameterType2.DateArray]: { type: "array", items: Type.date },
      [ParameterType2.HtmlArray]: { type: "array", items: Type.html },
      [ParameterType2.ImageArray]: { type: "array", items: Type.image },
      [ParameterType2.FileArray]: { type: "array", items: Type.file },
      [ParameterType2.MarkdownArray]: { type: "array", items: Type.markdown },
      [ParameterType2.SparseStringArray]: { type: "array", items: Type.string, allowEmpty: true },
      [ParameterType2.SparseNumberArray]: { type: "array", items: Type.number, allowEmpty: true },
      [ParameterType2.SparseBooleanArray]: { type: "array", items: Type.boolean, allowEmpty: true },
      [ParameterType2.SparseDateArray]: { type: "array", items: Type.date, allowEmpty: true },
      [ParameterType2.SparseHtmlArray]: { type: "array", items: Type.html, allowEmpty: true },
      [ParameterType2.SparseImageArray]: { type: "array", items: Type.image, allowEmpty: true },
      [ParameterType2.SparseFileArray]: { type: "array", items: Type.file, allowEmpty: true },
      [ParameterType2.SparseMarkdownArray]: { type: "array", items: Type.markdown, allowEmpty: true }
    };
    var ConnectionRequirement;
    (function(ConnectionRequirement2) {
      ConnectionRequirement2["None"] = "none";
      ConnectionRequirement2["Optional"] = "optional";
      ConnectionRequirement2["Required"] = "required";
    })(ConnectionRequirement || (exports2.ConnectionRequirement = ConnectionRequirement = {}));
    var NetworkConnection;
    (function(NetworkConnection2) {
      NetworkConnection2["None"] = "none";
      NetworkConnection2["Optional"] = "optional";
      NetworkConnection2["Required"] = "required";
    })(NetworkConnection || (exports2.NetworkConnection = NetworkConnection = {}));
    exports2.ValidFetchMethods = ["GET", "PATCH", "POST", "PUT", "DELETE", "HEAD"];
    var PermissionSyncMode;
    (function(PermissionSyncMode2) {
      PermissionSyncMode2["Personal"] = "Personal";
      PermissionSyncMode2["PermissionAware"] = "PermissionAware";
    })(PermissionSyncMode || (exports2.PermissionSyncMode = PermissionSyncMode = {}));
    var InvocationErrorType;
    (function(InvocationErrorType2) {
      InvocationErrorType2["Timeout"] = "Timeout";
      InvocationErrorType2["ResponseTooLarge"] = "ResponseTooLarge";
      InvocationErrorType2["HttpStatusError"] = "HttpStatusError";
      InvocationErrorType2["RateLimitExceeded"] = "RateLimitExceeded";
      InvocationErrorType2["Unknown"] = "Unknown";
    })(InvocationErrorType || (exports2.InvocationErrorType = InvocationErrorType = {}));
    var InvocationSource;
    (function(InvocationSource2) {
      InvocationSource2["Brain"] = "Brain";
      InvocationSource2["Doc"] = "Doc";
      InvocationSource2["NativeIntegration"] = "NativeIntegration";
    })(InvocationSource || (exports2.InvocationSource = InvocationSource = {}));
    function isSyncExecutionContext(context) {
      return context.hasOwnProperty("sync") && context.hasOwnProperty("syncStateService");
    }
    __name(isSyncExecutionContext, "isSyncExecutionContext");
    exports2.isSyncExecutionContext = isSyncExecutionContext;
    var PrecannedDateRange;
    (function(PrecannedDateRange2) {
      PrecannedDateRange2["Yesterday"] = "yesterday";
      PrecannedDateRange2["Last7Days"] = "last_7_days";
      PrecannedDateRange2["Last30Days"] = "last_30_days";
      PrecannedDateRange2["Last90Days"] = "last_90_days";
      PrecannedDateRange2["Last180Days"] = "last_180_days";
      PrecannedDateRange2["Last365Days"] = "last_365_days";
      PrecannedDateRange2["LastWeek"] = "last_week";
      PrecannedDateRange2["LastMonth"] = "last_month";
      PrecannedDateRange2["Last3Months"] = "last_3_months";
      PrecannedDateRange2["Last6Months"] = "last_6_months";
      PrecannedDateRange2["LastYear"] = "last_year";
      PrecannedDateRange2["Today"] = "today";
      PrecannedDateRange2["ThisWeek"] = "this_week";
      PrecannedDateRange2["ThisMonth"] = "this_month";
      PrecannedDateRange2["YearToDate"] = "year_to_date";
      PrecannedDateRange2["ThisYear"] = "this_year";
      PrecannedDateRange2["Last7AndNext7Days"] = "last_7_and_next_7_days";
      PrecannedDateRange2["Last30AndNext30Days"] = "last_30_and_next_30_days";
      PrecannedDateRange2["Last90AndNext90Days"] = "last_90_and_next_90_days";
      PrecannedDateRange2["Tomorrow"] = "tomorrow";
      PrecannedDateRange2["Next7Days"] = "next_7_days";
      PrecannedDateRange2["Next30Days"] = "next_30_days";
      PrecannedDateRange2["Next90Days"] = "next_90_days";
      PrecannedDateRange2["Next180Days"] = "next_180_days";
      PrecannedDateRange2["Next365Days"] = "next_365_days";
      PrecannedDateRange2["NextWeek"] = "next_week";
      PrecannedDateRange2["NextMonth"] = "next_month";
      PrecannedDateRange2["Next3Months"] = "next_3_months";
      PrecannedDateRange2["Next6Months"] = "next_6_months";
      PrecannedDateRange2["NextYear"] = "next_year";
      PrecannedDateRange2["Everything"] = "everything";
    })(PrecannedDateRange || (exports2.PrecannedDateRange = PrecannedDateRange = {}));
    exports2.UntilNowDateRanges = [
      PrecannedDateRange.Today,
      PrecannedDateRange.Last7Days,
      PrecannedDateRange.Last30Days,
      PrecannedDateRange.Last90Days,
      PrecannedDateRange.Last180Days,
      PrecannedDateRange.Last365Days,
      PrecannedDateRange.YearToDate
    ];
    exports2.PastLiveDateRanges = [
      ...exports2.UntilNowDateRanges,
      PrecannedDateRange.Yesterday,
      PrecannedDateRange.LastWeek,
      PrecannedDateRange.LastMonth,
      PrecannedDateRange.LastYear,
      PrecannedDateRange.ThisWeek,
      PrecannedDateRange.ThisMonth,
      PrecannedDateRange.ThisYear,
      PrecannedDateRange.Everything
    ];
    exports2.FromNowDateRanges = [
      PrecannedDateRange.Today,
      PrecannedDateRange.Next7Days,
      PrecannedDateRange.Next30Days,
      PrecannedDateRange.Next90Days,
      PrecannedDateRange.Next180Days,
      PrecannedDateRange.Next365Days
    ];
    var PrecannedDate;
    (function(PrecannedDate2) {
      PrecannedDate2["Today"] = "today";
      PrecannedDate2["Yesterday"] = "yesterday";
      PrecannedDate2["Tomorrow"] = "tomorrow";
      PrecannedDate2["DaysAgo7"] = "7_days_ago";
      PrecannedDate2["DaysAgo30"] = "30_days_ago";
      PrecannedDate2["DaysAgo90"] = "90_days_ago";
      PrecannedDate2["DaysAgo180"] = "180_days_ago";
      PrecannedDate2["DaysAgo365"] = "365_days_ago";
      PrecannedDate2["DaysAhead7"] = "7_days_ahead";
      PrecannedDate2["DaysAhead30"] = "30_days_ahead";
      PrecannedDate2["DaysAhead90"] = "90_days_ahead";
      PrecannedDate2["DaysAhead180"] = "180_days_ahead";
      PrecannedDate2["DaysAhead365"] = "365_days_ahead";
    })(PrecannedDate || (exports2.PrecannedDate = PrecannedDate = {}));
    exports2.AllPrecannedDates = Object.values(PrecannedDate);
    exports2.PastLiveDates = [
      PrecannedDate.Today,
      PrecannedDate.Yesterday,
      PrecannedDate.DaysAgo7,
      PrecannedDate.DaysAgo30,
      PrecannedDate.DaysAgo90,
      PrecannedDate.DaysAgo180,
      PrecannedDate.DaysAgo365
    ];
    exports2.FutureLiveDates = [
      PrecannedDate.Today,
      PrecannedDate.Tomorrow,
      PrecannedDate.DaysAhead7,
      PrecannedDate.DaysAhead30,
      PrecannedDate.DaysAhead90,
      PrecannedDate.DaysAhead180,
      PrecannedDate.DaysAhead365
    ];
    var OptionsType;
    (function(OptionsType2) {
      OptionsType2["Dynamic"] = "__coda_dynamic__";
    })(OptionsType || (exports2.OptionsType = OptionsType = {}));
    var TableRole;
    (function(TableRole2) {
      TableRole2["Users"] = "users";
      TableRole2["GroupMembers"] = "groupMembers";
    })(TableRole || (exports2.TableRole = TableRole = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/ensure.js
var require_ensure = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/ensure.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ensureNever = exports2.assertCondition = exports2.ensureExists = exports2.ensureNonEmptyString = exports2.ensureUnreachable = void 0;
    var api_1 = require_api();
    function ensureUnreachable(value, message) {
      throw new Error(message || `Unreachable code hit with value ${String(value)}`);
    }
    __name(ensureUnreachable, "ensureUnreachable");
    exports2.ensureUnreachable = ensureUnreachable;
    function ensureNonEmptyString(value, message) {
      if (typeof value !== "string" || value.length === 0) {
        throw new (getErrorConstructor(message))(message || `Expected non-empty string for ${String(value)}`);
      }
      return value;
    }
    __name(ensureNonEmptyString, "ensureNonEmptyString");
    exports2.ensureNonEmptyString = ensureNonEmptyString;
    function ensureExists(value, message) {
      if (typeof value === "undefined" || value === null) {
        throw new (getErrorConstructor(message))(message || `Expected value for ${String(value)}`);
      }
      return value;
    }
    __name(ensureExists, "ensureExists");
    exports2.ensureExists = ensureExists;
    function getErrorConstructor(message) {
      return message ? api_1.UserVisibleError : Error;
    }
    __name(getErrorConstructor, "getErrorConstructor");
    function assertCondition(condition, message) {
      if (!condition) {
        throw new (getErrorConstructor(message))(message || "Assertion failed");
      }
    }
    __name(assertCondition, "assertCondition");
    exports2.assertCondition = assertCondition;
    function ensureNever(_) {
    }
    __name(ensureNever, "ensureNever");
    exports2.ensureNever = ensureNever;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js
var require_object_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isPromise = exports2.deepCopy = exports2.isNil = exports2.isDefined = exports2.deepFreeze = void 0;
    function deepFreeze(obj) {
      Object.freeze(obj);
      for (const k of Object.keys(obj)) {
        const key = k;
        const value = obj[key];
        if (value !== null && (typeof value === "object" || typeof value === "function") && !Object.isFrozen(value)) {
          deepFreeze(value);
        }
      }
      return obj;
    }
    __name(deepFreeze, "deepFreeze");
    exports2.deepFreeze = deepFreeze;
    function isDefined(obj) {
      return !isNil(obj);
    }
    __name(isDefined, "isDefined");
    exports2.isDefined = isDefined;
    function isNil(obj) {
      return typeof obj === "undefined" || obj === null;
    }
    __name(isNil, "isNil");
    exports2.isNil = isNil;
    function deepCopy(obj) {
      return JSON.parse(JSON.stringify(obj));
    }
    __name(deepCopy, "deepCopy");
    exports2.deepCopy = deepCopy;
    function isPromise(obj) {
      return obj && typeof obj === "object" && "then" in obj;
    }
    __name(isPromise, "isPromise");
    exports2.isPromise = isPromise;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/migration.js
var require_migration = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/migration.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.postSetupMetadataHelper = exports2.setEndpointDefHelper = exports2.setEndpointHelper = exports2.paramDefHelper = exports2.objectSchemaHelper = void 0;
    var ensure_1 = require_ensure();
    var ensure_2 = require_ensure();
    function objectSchemaHelper(schema) {
      return new ObjectSchemaHelper(schema);
    }
    __name(objectSchemaHelper, "objectSchemaHelper");
    exports2.objectSchemaHelper = objectSchemaHelper;
    var _ObjectSchemaHelper = class _ObjectSchemaHelper {
      constructor(schema) {
        this._schema = schema;
        this._checkAgainstAllProperties(schema);
      }
      // This method doesn't do anything, but it gives developers a chance to double-check if they've forgotten
      // to update a client of ObjectSchemaHelper when they add a new property to ObjectSchemaDefinition.
      // For example, coda.makeReferenceSchemaFromObjectSchema() depends on ObjectSchemaHelper so if you
      // add a new schema option related to property options you would likely need to add it to ObjectSchemaHelper
      // and propagate it through coda.makeReferenceSchemaFromObjectSchema() also.
      _checkAgainstAllProperties(schema) {
        const {
          // Properties needed by ObjectSchemaHelper clients.
          id,
          idProperty,
          primary,
          displayProperty,
          featuredProperties,
          featured,
          identity,
          options,
          properties,
          type,
          attribution,
          codaType,
          requireForUpdates,
          // Properties not needed by ObjectSchemaHelper clients.
          includeUnknownProperties,
          titleProperty,
          linkProperty,
          subtitleProperties,
          snippetProperty,
          imageProperty,
          description,
          createdAtProperty,
          createdByProperty,
          modifiedAtProperty,
          modifiedByProperty,
          userEmailProperty,
          userIdProperty,
          groupIdProperty,
          memberGroupIdProperty,
          bodyTextProperty,
          popularityRankProperty,
          parentIdProperty,
          versionProperty,
          index,
          ...rest
        } = schema;
        (0, ensure_2.ensureNever)();
      }
      get id() {
        var _a;
        return (_a = this._schema.idProperty) !== null && _a !== void 0 ? _a : this._schema.id;
      }
      get primary() {
        var _a;
        return (_a = this._schema.displayProperty) !== null && _a !== void 0 ? _a : this._schema.primary;
      }
      get featured() {
        var _a;
        return (_a = this._schema.featuredProperties) !== null && _a !== void 0 ? _a : this._schema.featured;
      }
      get identity() {
        return this._schema.identity;
      }
      get options() {
        return this._schema.options;
      }
      get properties() {
        return this._schema.properties;
      }
      get type() {
        return this._schema.type;
      }
      get attribution() {
        var _a, _b;
        return (_a = this._schema.attribution) !== null && _a !== void 0 ? _a : (_b = this._schema.identity) === null || _b === void 0 ? void 0 : _b.attribution;
      }
      get codaType() {
        return this._schema.codaType;
      }
      get requireForUpdates() {
        return this._schema.requireForUpdates;
      }
    };
    __name(_ObjectSchemaHelper, "ObjectSchemaHelper");
    var ObjectSchemaHelper = _ObjectSchemaHelper;
    function paramDefHelper(def) {
      return new ParamDefHelper(def);
    }
    __name(paramDefHelper, "paramDefHelper");
    exports2.paramDefHelper = paramDefHelper;
    var _ParamDefHelper = class _ParamDefHelper {
      constructor(def) {
        this._def = def;
      }
      get defaultValue() {
        var _a;
        return (_a = this._def.suggestedValue) !== null && _a !== void 0 ? _a : this._def.defaultValue;
      }
    };
    __name(_ParamDefHelper, "ParamDefHelper");
    var ParamDefHelper = _ParamDefHelper;
    function setEndpointHelper(step) {
      return new SetEndpointHelper(step);
    }
    __name(setEndpointHelper, "setEndpointHelper");
    exports2.setEndpointHelper = setEndpointHelper;
    var _SetEndpointHelper = class _SetEndpointHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointHelper, "SetEndpointHelper");
    var SetEndpointHelper = _SetEndpointHelper;
    function setEndpointDefHelper(step) {
      return new SetEndpointDefHelper(step);
    }
    __name(setEndpointDefHelper, "setEndpointDefHelper");
    exports2.setEndpointDefHelper = setEndpointDefHelper;
    var _SetEndpointDefHelper = class _SetEndpointDefHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointDefHelper, "SetEndpointDefHelper");
    var SetEndpointDefHelper = _SetEndpointDefHelper;
    function postSetupMetadataHelper(metadata) {
      return new PostSetupMetadataHelper(metadata);
    }
    __name(postSetupMetadataHelper, "postSetupMetadataHelper");
    exports2.postSetupMetadataHelper = postSetupMetadataHelper;
    var _PostSetupMetadataHelper = class _PostSetupMetadataHelper {
      constructor(metadata) {
        this._metadata = metadata;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._metadata.getOptions) !== null && _a !== void 0 ? _a : this._metadata.getOptionsFormula);
      }
    };
    __name(_PostSetupMetadataHelper, "PostSetupMetadataHelper");
    var PostSetupMetadataHelper = _PostSetupMetadataHelper;
  }
});

// node_modules/pascalcase/index.js
var require_pascalcase = __commonJS({
  "node_modules/pascalcase/index.js"(exports2, module2) {
    init_crypto_shim();
    var titlecase = /* @__PURE__ */ __name((input) => input[0].toLocaleUpperCase() + input.slice(1), "titlecase");
    module2.exports = (value) => {
      if (value === null || value === void 0)
        return "";
      if (typeof value.toString !== "function")
        return "";
      let input = value.toString().trim();
      if (input === "")
        return "";
      if (input.length === 1)
        return input.toLocaleUpperCase();
      let match = input.match(/[a-zA-Z0-9]+/g);
      if (match) {
        return match.map((m) => titlecase(m)).join("");
      }
      return input;
    };
  }
});

// node_modules/@codahq/packs-sdk/dist/schema.js
var require_schema = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = exports2.withIdentity = exports2.makeReferenceSchemaFromObjectSchema = exports2.normalizeObjectSchema = exports2.normalizeSchema = exports2.normalizePropertyValuePathIntoSchemaPath = exports2.normalizeSchemaKeyPath = exports2.normalizeSchemaKey = exports2.makeObjectSchema = exports2.makeSchema = exports2.generateSchema = exports2.maybeUnwrapArraySchema = exports2.maybeSchemaOptionsValue = exports2.unwrappedSchemaSupportsOptions = exports2.isArray = exports2.isObject = exports2.makeAttributionNode = exports2.AttributionNodeType = exports2.PermissionType = exports2.PrincipalType = exports2.IndexingStrategy = exports2.PropertyLabelValueTemplate = exports2.SimpleStringHintValueTypes = exports2.DurationUnit = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.ImageOutline = exports2.LinkDisplayType = exports2.EmailDisplayType = exports2.ScaleIconSet = exports2.CurrencyFormat = exports2.AutocompleteHintValueTypes = exports2.ObjectHintValueTypes = exports2.BooleanHintValueTypes = exports2.NumberHintValueTypes = exports2.StringHintValueTypes = exports2.ValueHintType = exports2.ValueType = void 0;
    var ensure_1 = require_ensure();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var ensure_3 = require_ensure();
    var ensure_4 = require_ensure();
    var ensure_5 = require_ensure();
    var migration_1 = require_migration();
    var pascalcase_1 = __importDefault(require_pascalcase());
    var ValueType3;
    (function(ValueType4) {
      ValueType4["Boolean"] = "boolean";
      ValueType4["Number"] = "number";
      ValueType4["String"] = "string";
      ValueType4["Array"] = "array";
      ValueType4["Object"] = "object";
    })(ValueType3 || (exports2.ValueType = ValueType3 = {}));
    var ValueHintType4;
    (function(ValueHintType5) {
      ValueHintType5["Date"] = "date";
      ValueHintType5["Time"] = "time";
      ValueHintType5["DateTime"] = "datetime";
      ValueHintType5["Duration"] = "duration";
      ValueHintType5["Email"] = "email";
      ValueHintType5["Person"] = "person";
      ValueHintType5["Percent"] = "percent";
      ValueHintType5["Currency"] = "currency";
      ValueHintType5["ImageReference"] = "image";
      ValueHintType5["ImageAttachment"] = "imageAttachment";
      ValueHintType5["Url"] = "url";
      ValueHintType5["Markdown"] = "markdown";
      ValueHintType5["Html"] = "html";
      ValueHintType5["Embed"] = "embed";
      ValueHintType5["Reference"] = "reference";
      ValueHintType5["Attachment"] = "attachment";
      ValueHintType5["Slider"] = "slider";
      ValueHintType5["Scale"] = "scale";
      ValueHintType5["ProgressBar"] = "progressBar";
      ValueHintType5["Toggle"] = "toggle";
      ValueHintType5["CodaInternalRichText"] = "codaInternalRichText";
      ValueHintType5["SelectList"] = "selectList";
    })(ValueHintType4 || (exports2.ValueHintType = ValueHintType4 = {}));
    exports2.StringHintValueTypes = [
      ValueHintType4.Attachment,
      ValueHintType4.Date,
      ValueHintType4.Time,
      ValueHintType4.DateTime,
      ValueHintType4.Duration,
      ValueHintType4.Email,
      ValueHintType4.Embed,
      ValueHintType4.Html,
      ValueHintType4.ImageReference,
      ValueHintType4.ImageAttachment,
      ValueHintType4.Markdown,
      ValueHintType4.Url,
      ValueHintType4.CodaInternalRichText,
      ValueHintType4.SelectList
    ];
    exports2.NumberHintValueTypes = [
      ValueHintType4.Date,
      ValueHintType4.Time,
      ValueHintType4.DateTime,
      ValueHintType4.Duration,
      ValueHintType4.Percent,
      ValueHintType4.Currency,
      ValueHintType4.Slider,
      ValueHintType4.ProgressBar,
      ValueHintType4.Scale
    ];
    exports2.BooleanHintValueTypes = [ValueHintType4.Toggle];
    exports2.ObjectHintValueTypes = [ValueHintType4.Person, ValueHintType4.Reference, ValueHintType4.SelectList];
    exports2.AutocompleteHintValueTypes = [ValueHintType4.SelectList, ValueHintType4.Reference];
    var CurrencyFormat;
    (function(CurrencyFormat2) {
      CurrencyFormat2["Currency"] = "currency";
      CurrencyFormat2["Accounting"] = "accounting";
      CurrencyFormat2["Financial"] = "financial";
    })(CurrencyFormat || (exports2.CurrencyFormat = CurrencyFormat = {}));
    var ScaleIconSet;
    (function(ScaleIconSet2) {
      ScaleIconSet2["Star"] = "star";
      ScaleIconSet2["Circle"] = "circle";
      ScaleIconSet2["Fire"] = "fire";
      ScaleIconSet2["Bug"] = "bug";
      ScaleIconSet2["Diamond"] = "diamond";
      ScaleIconSet2["Bell"] = "bell";
      ScaleIconSet2["ThumbsUp"] = "thumbsup";
      ScaleIconSet2["Heart"] = "heart";
      ScaleIconSet2["Chili"] = "chili";
      ScaleIconSet2["Smiley"] = "smiley";
      ScaleIconSet2["Lightning"] = "lightning";
      ScaleIconSet2["Currency"] = "currency";
      ScaleIconSet2["Coffee"] = "coffee";
      ScaleIconSet2["Person"] = "person";
      ScaleIconSet2["Battery"] = "battery";
      ScaleIconSet2["Cocktail"] = "cocktail";
      ScaleIconSet2["Cloud"] = "cloud";
      ScaleIconSet2["Sun"] = "sun";
      ScaleIconSet2["Checkmark"] = "checkmark";
      ScaleIconSet2["LightBulb"] = "lightbulb";
    })(ScaleIconSet || (exports2.ScaleIconSet = ScaleIconSet = {}));
    var EmailDisplayType;
    (function(EmailDisplayType2) {
      EmailDisplayType2["IconAndEmail"] = "iconAndEmail";
      EmailDisplayType2["IconOnly"] = "iconOnly";
      EmailDisplayType2["EmailOnly"] = "emailOnly";
    })(EmailDisplayType || (exports2.EmailDisplayType = EmailDisplayType = {}));
    var LinkDisplayType;
    (function(LinkDisplayType2) {
      LinkDisplayType2["IconOnly"] = "iconOnly";
      LinkDisplayType2["Url"] = "url";
      LinkDisplayType2["Title"] = "title";
      LinkDisplayType2["Card"] = "card";
      LinkDisplayType2["Embed"] = "embed";
    })(LinkDisplayType || (exports2.LinkDisplayType = LinkDisplayType = {}));
    var ImageOutline;
    (function(ImageOutline2) {
      ImageOutline2["Disabled"] = "disabled";
      ImageOutline2["Solid"] = "solid";
    })(ImageOutline || (exports2.ImageOutline = ImageOutline = {}));
    var ImageCornerStyle;
    (function(ImageCornerStyle2) {
      ImageCornerStyle2["Rounded"] = "rounded";
      ImageCornerStyle2["Square"] = "square";
    })(ImageCornerStyle || (exports2.ImageCornerStyle = ImageCornerStyle = {}));
    var ImageShapeStyle;
    (function(ImageShapeStyle2) {
      ImageShapeStyle2["Auto"] = "auto";
      ImageShapeStyle2["Circle"] = "circle";
    })(ImageShapeStyle || (exports2.ImageShapeStyle = ImageShapeStyle = {}));
    var DurationUnit;
    (function(DurationUnit2) {
      DurationUnit2["Days"] = "days";
      DurationUnit2["Hours"] = "hours";
      DurationUnit2["Minutes"] = "minutes";
      DurationUnit2["Seconds"] = "seconds";
    })(DurationUnit || (exports2.DurationUnit = DurationUnit = {}));
    exports2.SimpleStringHintValueTypes = [
      ValueHintType4.Attachment,
      ValueHintType4.Html,
      ValueHintType4.Markdown,
      ValueHintType4.Url,
      ValueHintType4.Email,
      ValueHintType4.CodaInternalRichText
    ];
    exports2.PropertyLabelValueTemplate = "{VALUE}";
    var IndexingStrategy;
    (function(IndexingStrategy2) {
      IndexingStrategy2["Standard"] = "standard";
      IndexingStrategy2["Raw"] = "raw";
    })(IndexingStrategy || (exports2.IndexingStrategy = IndexingStrategy = {}));
    var PrincipalType;
    (function(PrincipalType2) {
      PrincipalType2["User"] = "user";
      PrincipalType2["Group"] = "group";
      PrincipalType2["Anyone"] = "anyone";
      PrincipalType2["AllUsers"] = "allUsers";
      PrincipalType2["Domain"] = "domain";
    })(PrincipalType || (exports2.PrincipalType = PrincipalType = {}));
    var PermissionType;
    (function(PermissionType2) {
      PermissionType2["Delegated"] = "delegated";
      PermissionType2["Direct"] = "direct";
    })(PermissionType || (exports2.PermissionType = PermissionType = {}));
    var AttributionNodeType;
    (function(AttributionNodeType2) {
      AttributionNodeType2[AttributionNodeType2["Text"] = 1] = "Text";
      AttributionNodeType2[AttributionNodeType2["Link"] = 2] = "Link";
      AttributionNodeType2[AttributionNodeType2["Image"] = 3] = "Image";
    })(AttributionNodeType || (exports2.AttributionNodeType = AttributionNodeType = {}));
    function makeAttributionNode(node) {
      return node;
    }
    __name(makeAttributionNode, "makeAttributionNode");
    exports2.makeAttributionNode = makeAttributionNode;
    function isObject(val) {
      return Boolean(val && val.type === ValueType3.Object);
    }
    __name(isObject, "isObject");
    exports2.isObject = isObject;
    function isArray(val) {
      return Boolean(val && val.type === ValueType3.Array);
    }
    __name(isArray, "isArray");
    exports2.isArray = isArray;
    function unwrappedSchemaSupportsOptions(schema) {
      return Boolean(schema === null || schema === void 0 ? void 0 : schema.codaType) && [ValueHintType4.SelectList, ValueHintType4.Reference].includes(schema.codaType);
    }
    __name(unwrappedSchemaSupportsOptions, "unwrappedSchemaSupportsOptions");
    exports2.unwrappedSchemaSupportsOptions = unwrappedSchemaSupportsOptions;
    function maybeSchemaOptionsValue(schema) {
      const unwrappedSchema = maybeUnwrapArraySchema(schema);
      if (unwrappedSchemaSupportsOptions(unwrappedSchema)) {
        return unwrappedSchema.options;
      }
    }
    __name(maybeSchemaOptionsValue, "maybeSchemaOptionsValue");
    exports2.maybeSchemaOptionsValue = maybeSchemaOptionsValue;
    function maybeUnwrapArraySchema(val) {
      if (!isArray(val)) {
        return val;
      }
      if (!isArray(val.items)) {
        return val.items;
      }
    }
    __name(maybeUnwrapArraySchema, "maybeUnwrapArraySchema");
    exports2.maybeUnwrapArraySchema = maybeUnwrapArraySchema;
    function generateSchema(obj) {
      if (Array.isArray(obj)) {
        if (obj.length === 0) {
          throw new Error("Must have representative value.");
        }
        return { type: ValueType3.Array, items: generateSchema(obj[0]) };
      }
      if (typeof obj === "object") {
        const properties = {};
        if (obj === null) {
          return { type: ValueType3.String };
        }
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            properties[key] = generateSchema(obj[key]);
          }
        }
        return { type: ValueType3.Object, properties };
      } else if (typeof obj === "string") {
        return { type: ValueType3.String };
      } else if (typeof obj === "boolean") {
        return { type: ValueType3.Boolean };
      } else if (typeof obj === "number") {
        return { type: ValueType3.Number };
      }
      return (0, ensure_5.ensureUnreachable)(obj);
    }
    __name(generateSchema, "generateSchema");
    exports2.generateSchema = generateSchema;
    function makeSchema(schema) {
      return schema;
    }
    __name(makeSchema, "makeSchema");
    exports2.makeSchema = makeSchema;
    function makeObjectSchema3(schemaDef) {
      const schema = { ...schemaDef, type: ValueType3.Object };
      for (const key of Object.keys(schema.properties)) {
        if (key !== "type") {
          const typedKey = key;
          const schemaForOptions = maybeUnwrapArraySchema(schema.properties[key]);
          const optionsValue = schemaForOptions === null || schemaForOptions === void 0 ? void 0 : schemaForOptions.options;
          const optionsFunction = typeof optionsValue === "function" ? optionsValue : void 0;
          schema.properties[typedKey] = (0, object_utils_1.deepCopy)(schema.properties[key]);
          if (optionsFunction) {
            const schemaCopyForOptions = maybeUnwrapArraySchema(schema.properties[typedKey]);
            (0, ensure_2.ensureExists)(schemaCopyForOptions, "deepCopy() broke maybeUnwrapArraySchema?...");
            schemaCopyForOptions.options = optionsFunction;
          }
        }
      }
      validateObjectSchema(schema);
      return schema;
    }
    __name(makeObjectSchema3, "makeObjectSchema");
    exports2.makeObjectSchema = makeObjectSchema3;
    function validateObjectSchema(schema) {
      if (schema.codaType === ValueHintType4.Reference) {
        const { id, identity, primary } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkRequiredFieldInObjectSchema(identity, "identity", schema.codaType);
        checkRequiredFieldInObjectSchema(primary, "displayProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(primary), schema, "displayProperty");
      }
      if (schema.codaType === ValueHintType4.Person) {
        const { id } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
      }
      for (const [_propertyKey, propertySchema] of Object.entries(schema.properties)) {
        if (propertySchema.type === ValueType3.Object) {
          validateObjectSchema(propertySchema);
        }
      }
    }
    __name(validateObjectSchema, "validateObjectSchema");
    function checkRequiredFieldInObjectSchema(field, fieldName, codaType) {
      (0, ensure_2.ensureExists)(field, `Objects with codaType "${codaType}" require a "${fieldName}" property in the schema definition.`);
    }
    __name(checkRequiredFieldInObjectSchema, "checkRequiredFieldInObjectSchema");
    function checkSchemaPropertyIsRequired(field, schema, referencedByPropertyName) {
      const { properties, codaType } = schema;
      (0, ensure_1.assertCondition)(properties[field], `${referencedByPropertyName} set to undefined field "${field}"`);
      (0, ensure_1.assertCondition)(properties[field].required, `Field "${field}" must be marked as required in schema with codaType "${codaType}".`);
    }
    __name(checkSchemaPropertyIsRequired, "checkSchemaPropertyIsRequired");
    function normalizeSchemaKey(key) {
      return (0, pascalcase_1.default)(key).replace(/:/g, "_");
    }
    __name(normalizeSchemaKey, "normalizeSchemaKey");
    exports2.normalizeSchemaKey = normalizeSchemaKey;
    function normalizeSchemaKeyPath(key, normalizedProperties) {
      if (normalizedProperties.hasOwnProperty(normalizeSchemaKey(key))) {
        return normalizeSchemaKey(key);
      }
      return key.split(".").map((val) => {
        let partToNormalize = val;
        let partToIgnoreNormalization = "";
        if (val.includes("[")) {
          partToNormalize = val.substring(0, val.indexOf("["));
          partToIgnoreNormalization = val.substring(val.indexOf("["));
        }
        return normalizeSchemaKey(partToNormalize) + partToIgnoreNormalization;
      }).join(".");
    }
    __name(normalizeSchemaKeyPath, "normalizeSchemaKeyPath");
    exports2.normalizeSchemaKeyPath = normalizeSchemaKeyPath;
    function normalizeSchemaPropertyIdentifier(key, normalizedProperties) {
      if (typeof key === "string") {
        return normalizeSchemaKeyPath(key, normalizedProperties);
      }
      const { label, property: value, placeholder, ...rest } = key;
      (0, ensure_3.ensureNever)();
      return {
        property: normalizeSchemaKeyPath(value, normalizedProperties),
        label,
        placeholder
      };
    }
    __name(normalizeSchemaPropertyIdentifier, "normalizeSchemaPropertyIdentifier");
    function normalizeIndexProperty(value, normalizedProperties) {
      if (typeof value === "object" && "strategy" in value) {
        const { property, strategy, ...rest } = value;
        (0, ensure_3.ensureNever)();
        return {
          property: normalizeSchemaPropertyIdentifier(property, normalizedProperties),
          strategy
        };
      }
      return normalizeSchemaPropertyIdentifier(value, normalizedProperties);
    }
    __name(normalizeIndexProperty, "normalizeIndexProperty");
    function normalizeIndexDefinition(index, normalizedProperties) {
      const { properties, contextProperties, popularityRankProperty, ...rest } = index;
      (0, ensure_3.ensureNever)();
      return {
        properties: properties.map((prop) => normalizeIndexProperty(prop, normalizedProperties)),
        contextProperties: contextProperties ? contextProperties.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties)) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0
      };
    }
    __name(normalizeIndexDefinition, "normalizeIndexDefinition");
    function normalizePropertyValuePathIntoSchemaPath(propertyValue) {
      const normalizedValue = propertyValue.split(".").map((val) => {
        return val.replace(/\[(.*?)\]/, ".items");
      }).join(".properties.");
      return normalizedValue;
    }
    __name(normalizePropertyValuePathIntoSchemaPath, "normalizePropertyValuePathIntoSchemaPath");
    exports2.normalizePropertyValuePathIntoSchemaPath = normalizePropertyValuePathIntoSchemaPath;
    function normalizeSchema(schema) {
      if (isArray(schema)) {
        return {
          ...schema,
          type: ValueType3.Array,
          items: normalizeSchema(schema.items)
        };
      } else if (isObject(schema)) {
        return normalizeObjectSchema(schema);
      }
      return { ...schema };
    }
    __name(normalizeSchema, "normalizeSchema");
    exports2.normalizeSchema = normalizeSchema;
    function normalizeObjectSchema(schema) {
      const normalizedProperties = {};
      const {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty,
        featured,
        featuredProperties,
        id,
        identity,
        idProperty,
        parentIdProperty,
        imageProperty,
        includeUnknownProperties,
        linkProperty,
        primary,
        properties,
        snippetProperty,
        subtitleProperties,
        titleProperty,
        type,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        __packId,
        createdAtProperty,
        createdByProperty,
        modifiedAtProperty,
        modifiedByProperty,
        userEmailProperty,
        userIdProperty,
        groupIdProperty,
        memberGroupIdProperty,
        bodyTextProperty,
        popularityRankProperty,
        versionProperty,
        index,
        ...rest
      } = schema;
      (0, ensure_3.ensureNever)();
      for (const key of Object.keys(properties)) {
        const normalizedKey = normalizeSchemaKey(key);
        const property = properties[key];
        const { displayName, fixedId, fromKey, mutable, originalKey, required } = property;
        if (originalKey) {
          throw new Error("Original key is only for internal use.");
        }
        const normalizedPropertyAttrs = {
          displayName,
          fixedId,
          fromKey: fromKey || (normalizedKey !== key ? key : void 0),
          mutable,
          originalKey: key,
          required
        };
        normalizedProperties[normalizedKey] = Object.assign(normalizeSchema(property), normalizedPropertyAttrs);
      }
      return {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty: displayProperty ? normalizeSchemaKey(displayProperty) : void 0,
        featured: featured ? featured.map(normalizeSchemaKey) : void 0,
        featuredProperties: featuredProperties ? featuredProperties.map(normalizeSchemaKey) : void 0,
        id: id ? normalizeSchemaKey(id) : void 0,
        identity,
        idProperty: idProperty ? normalizeSchemaKey(idProperty) : void 0,
        parentIdProperty: parentIdProperty ? normalizeSchemaKey(parentIdProperty) : void 0,
        imageProperty: imageProperty ? normalizeSchemaPropertyIdentifier(imageProperty, normalizedProperties) : void 0,
        includeUnknownProperties,
        linkProperty: linkProperty ? normalizeSchemaPropertyIdentifier(linkProperty, normalizedProperties) : void 0,
        primary: primary ? normalizeSchemaKey(primary) : void 0,
        properties: normalizedProperties,
        snippetProperty: snippetProperty ? normalizeSchemaPropertyIdentifier(snippetProperty, normalizedProperties) : void 0,
        subtitleProperties: subtitleProperties ? subtitleProperties.map((subProp) => normalizeSchemaPropertyIdentifier(subProp, normalizedProperties)) : void 0,
        titleProperty: titleProperty ? normalizeSchemaPropertyIdentifier(titleProperty, normalizedProperties) : void 0,
        createdAtProperty: createdAtProperty ? normalizeSchemaPropertyIdentifier(createdAtProperty, normalizedProperties) : void 0,
        createdByProperty: createdByProperty ? normalizeSchemaPropertyIdentifier(createdByProperty, normalizedProperties) : void 0,
        modifiedAtProperty: modifiedAtProperty ? normalizeSchemaPropertyIdentifier(modifiedAtProperty, normalizedProperties) : void 0,
        modifiedByProperty: modifiedByProperty ? normalizeSchemaPropertyIdentifier(modifiedByProperty, normalizedProperties) : void 0,
        userEmailProperty: userEmailProperty ? normalizeSchemaPropertyIdentifier(userEmailProperty, normalizedProperties) : void 0,
        userIdProperty: userIdProperty ? normalizeSchemaPropertyIdentifier(userIdProperty, normalizedProperties) : void 0,
        groupIdProperty: groupIdProperty ? normalizeSchemaPropertyIdentifier(groupIdProperty, normalizedProperties) : void 0,
        memberGroupIdProperty: memberGroupIdProperty ? normalizeSchemaPropertyIdentifier(memberGroupIdProperty, normalizedProperties) : void 0,
        bodyTextProperty: bodyTextProperty ? normalizeSchemaPropertyIdentifier(bodyTextProperty, normalizedProperties) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0,
        versionProperty: versionProperty ? normalizeSchemaPropertyIdentifier(versionProperty, normalizedProperties) : void 0,
        index: index ? normalizeIndexDefinition(index, normalizedProperties) : void 0,
        type: ValueType3.Object
      };
    }
    __name(normalizeObjectSchema, "normalizeObjectSchema");
    exports2.normalizeObjectSchema = normalizeObjectSchema;
    function makeReferenceSchemaFromObjectSchema(schema, identityName) {
      const { type, id, primary, identity, properties, options, requireForUpdates } = (0, migration_1.objectSchemaHelper)(schema);
      const { mutable } = schema;
      (0, ensure_2.ensureExists)(identity || identityName, "Source schema must have an identity field, or you must provide an identity name for the reference.");
      const validId = (0, ensure_2.ensureExists)(id);
      const referenceProperties = { [validId]: properties[validId] };
      if (primary && primary !== id) {
        (0, ensure_2.ensureExists)(properties[primary], `Display property "${primary}" must refer to a valid property schema.`);
        referenceProperties[primary] = properties[primary];
      }
      const referenceSchema = {
        codaType: ValueHintType4.Reference,
        displayProperty: primary,
        identity: identity || { name: (0, ensure_2.ensureExists)(identityName) },
        idProperty: id,
        mutable,
        options,
        properties: referenceProperties,
        type,
        requireForUpdates
      };
      return makeObjectSchema3(referenceSchema);
    }
    __name(makeReferenceSchemaFromObjectSchema, "makeReferenceSchemaFromObjectSchema");
    exports2.makeReferenceSchemaFromObjectSchema = makeReferenceSchemaFromObjectSchema;
    function withIdentity(schema, identityName) {
      return makeObjectSchema3({
        ...(0, object_utils_1.deepCopy)(schema),
        identity: { name: (0, ensure_4.ensureNonEmptyString)(identityName) }
      });
    }
    __name(withIdentity, "withIdentity");
    exports2.withIdentity = withIdentity;
    function throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema, parentKey) {
      if (!dynamicSchema) {
        return;
      }
      if (Array.isArray(dynamicSchema)) {
        dynamicSchema.forEach((item) => throwOnDynamicSchemaWithJsOptionsFunction(item));
        return;
      }
      if (typeof dynamicSchema === "object") {
        for (const key of Object.keys(dynamicSchema)) {
          throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema[key], key);
        }
      }
      if (typeof dynamicSchema === "function" && parentKey === "options") {
        throw new Error('Sync tables with dynamic schemas must use "options: OptionsType.Dynamic" instead of "options: () => {...}');
      }
    }
    __name(throwOnDynamicSchemaWithJsOptionsFunction, "throwOnDynamicSchemaWithJsOptionsFunction");
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = throwOnDynamicSchemaWithJsOptionsFunction;
  }
});

// node_modules/clone/clone.js
var require_clone = __commonJS({
  "node_modules/clone/clone.js"(exports2, module2) {
    init_crypto_shim();
    var clone = function() {
      "use strict";
      function _instanceof(obj, type) {
        return type != null && obj instanceof type;
      }
      __name(_instanceof, "_instanceof");
      var nativeMap;
      try {
        nativeMap = Map;
      } catch (_) {
        nativeMap = /* @__PURE__ */ __name(function() {
        }, "nativeMap");
      }
      var nativeSet;
      try {
        nativeSet = Set;
      } catch (_) {
        nativeSet = /* @__PURE__ */ __name(function() {
        }, "nativeSet");
      }
      var nativePromise;
      try {
        nativePromise = Promise;
      } catch (_) {
        nativePromise = /* @__PURE__ */ __name(function() {
        }, "nativePromise");
      }
      function clone2(parent, circular, depth, prototype, includeNonEnumerable) {
        if (typeof circular === "object") {
          depth = circular.depth;
          prototype = circular.prototype;
          includeNonEnumerable = circular.includeNonEnumerable;
          circular = circular.circular;
        }
        var allParents = [];
        var allChildren = [];
        var useBuffer = typeof Buffer != "undefined";
        if (typeof circular == "undefined")
          circular = true;
        if (typeof depth == "undefined")
          depth = Infinity;
        function _clone(parent2, depth2) {
          if (parent2 === null)
            return null;
          if (depth2 === 0)
            return parent2;
          var child;
          var proto;
          if (typeof parent2 != "object") {
            return parent2;
          }
          if (_instanceof(parent2, nativeMap)) {
            child = new nativeMap();
          } else if (_instanceof(parent2, nativeSet)) {
            child = new nativeSet();
          } else if (_instanceof(parent2, nativePromise)) {
            child = new nativePromise(function(resolve, reject) {
              parent2.then(function(value) {
                resolve(_clone(value, depth2 - 1));
              }, function(err) {
                reject(_clone(err, depth2 - 1));
              });
            });
          } else if (clone2.__isArray(parent2)) {
            child = [];
          } else if (clone2.__isRegExp(parent2)) {
            child = new RegExp(parent2.source, __getRegExpFlags(parent2));
            if (parent2.lastIndex)
              child.lastIndex = parent2.lastIndex;
          } else if (clone2.__isDate(parent2)) {
            child = new Date(parent2.getTime());
          } else if (useBuffer && Buffer.isBuffer(parent2)) {
            if (Buffer.allocUnsafe) {
              child = Buffer.allocUnsafe(parent2.length);
            } else {
              child = new Buffer(parent2.length);
            }
            parent2.copy(child);
            return child;
          } else if (_instanceof(parent2, Error)) {
            child = Object.create(parent2);
          } else {
            if (typeof prototype == "undefined") {
              proto = Object.getPrototypeOf(parent2);
              child = Object.create(proto);
            } else {
              child = Object.create(prototype);
              proto = prototype;
            }
          }
          if (circular) {
            var index = allParents.indexOf(parent2);
            if (index != -1) {
              return allChildren[index];
            }
            allParents.push(parent2);
            allChildren.push(child);
          }
          if (_instanceof(parent2, nativeMap)) {
            parent2.forEach(function(value, key) {
              var keyChild = _clone(key, depth2 - 1);
              var valueChild = _clone(value, depth2 - 1);
              child.set(keyChild, valueChild);
            });
          }
          if (_instanceof(parent2, nativeSet)) {
            parent2.forEach(function(value) {
              var entryChild = _clone(value, depth2 - 1);
              child.add(entryChild);
            });
          }
          for (var i in parent2) {
            var attrs;
            if (proto) {
              attrs = Object.getOwnPropertyDescriptor(proto, i);
            }
            if (attrs && attrs.set == null) {
              continue;
            }
            child[i] = _clone(parent2[i], depth2 - 1);
          }
          if (Object.getOwnPropertySymbols) {
            var symbols = Object.getOwnPropertySymbols(parent2);
            for (var i = 0; i < symbols.length; i++) {
              var symbol = symbols[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, symbol);
              if (descriptor && !descriptor.enumerable && !includeNonEnumerable) {
                continue;
              }
              child[symbol] = _clone(parent2[symbol], depth2 - 1);
              if (!descriptor.enumerable) {
                Object.defineProperty(child, symbol, {
                  enumerable: false
                });
              }
            }
          }
          if (includeNonEnumerable) {
            var allPropertyNames = Object.getOwnPropertyNames(parent2);
            for (var i = 0; i < allPropertyNames.length; i++) {
              var propertyName = allPropertyNames[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, propertyName);
              if (descriptor && descriptor.enumerable) {
                continue;
              }
              child[propertyName] = _clone(parent2[propertyName], depth2 - 1);
              Object.defineProperty(child, propertyName, {
                enumerable: false
              });
            }
          }
          return child;
        }
        __name(_clone, "_clone");
        return _clone(parent, depth);
      }
      __name(clone2, "clone");
      clone2.clonePrototype = /* @__PURE__ */ __name(function clonePrototype(parent) {
        if (parent === null)
          return null;
        var c = /* @__PURE__ */ __name(function() {
        }, "c");
        c.prototype = parent;
        return new c();
      }, "clonePrototype");
      function __objToStr(o) {
        return Object.prototype.toString.call(o);
      }
      __name(__objToStr, "__objToStr");
      clone2.__objToStr = __objToStr;
      function __isDate(o) {
        return typeof o === "object" && __objToStr(o) === "[object Date]";
      }
      __name(__isDate, "__isDate");
      clone2.__isDate = __isDate;
      function __isArray(o) {
        return typeof o === "object" && __objToStr(o) === "[object Array]";
      }
      __name(__isArray, "__isArray");
      clone2.__isArray = __isArray;
      function __isRegExp(o) {
        return typeof o === "object" && __objToStr(o) === "[object RegExp]";
      }
      __name(__isRegExp, "__isRegExp");
      clone2.__isRegExp = __isRegExp;
      function __getRegExpFlags(re) {
        var flags = "";
        if (re.global)
          flags += "g";
        if (re.ignoreCase)
          flags += "i";
        if (re.multiline)
          flags += "m";
        return flags;
      }
      __name(__getRegExpFlags, "__getRegExpFlags");
      clone2.__getRegExpFlags = __getRegExpFlags;
      return clone2;
    }();
    if (typeof module2 === "object" && module2.exports) {
      module2.exports = clone;
    }
  }
});

// node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/es-errors/type.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = TypeError;
  }
});

// node_modules/object-inspect/util.inspect.js
var require_util_inspect = __commonJS({
  "node_modules/object-inspect/util.inspect.js"(exports2, module2) {
    init_crypto_shim();
    module2.exports = require("util").inspect;
  }
});

// node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/object-inspect/index.js"(exports2, module2) {
    init_crypto_shim();
    var hasMap = typeof Map === "function" && Map.prototype;
    var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
    var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
    var mapForEach = hasMap && Map.prototype.forEach;
    var hasSet = typeof Set === "function" && Set.prototype;
    var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
    var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
    var setForEach = hasSet && Set.prototype.forEach;
    var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
    var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
    var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
    var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
    var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
    var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
    var booleanValueOf = Boolean.prototype.valueOf;
    var objectToString = Object.prototype.toString;
    var functionToString = Function.prototype.toString;
    var $match = String.prototype.match;
    var $slice = String.prototype.slice;
    var $replace = String.prototype.replace;
    var $toUpperCase = String.prototype.toUpperCase;
    var $toLowerCase = String.prototype.toLowerCase;
    var $test = RegExp.prototype.test;
    var $concat = Array.prototype.concat;
    var $join = Array.prototype.join;
    var $arrSlice = Array.prototype.slice;
    var $floor = Math.floor;
    var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
    var gOPS = Object.getOwnPropertySymbols;
    var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
    var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
    var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hasShammedSymbols ? "object" : "symbol") ? Symbol.toStringTag : null;
    var isEnumerable = Object.prototype.propertyIsEnumerable;
    var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
      return O.__proto__;
    } : null);
    function addNumericSeparator(num, str) {
      if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
        return str;
      }
      var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
      if (typeof num === "number") {
        var int = num < 0 ? -$floor(-num) : $floor(num);
        if (int !== num) {
          var intStr = String(int);
          var dec = $slice.call(str, intStr.length + 1);
          return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
      }
      return $replace.call(str, sepRegex, "$&_");
    }
    __name(addNumericSeparator, "addNumericSeparator");
    var utilInspect = require_util_inspect();
    var inspectCustom = utilInspect.custom;
    var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
    var quotes = {
      __proto__: null,
      "double": '"',
      single: "'"
    };
    var quoteREs = {
      __proto__: null,
      "double": /(["\\])/g,
      single: /(['\\])/g
    };
    module2.exports = /* @__PURE__ */ __name(function inspect_(obj, options, depth, seen) {
      var opts = options || {};
      if (has(opts, "quoteStyle") && !has(quotes, opts.quoteStyle)) {
        throw new TypeError('option "quoteStyle" must be "single" or "double"');
      }
      if (has(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
        throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
      }
      var customInspect = has(opts, "customInspect") ? opts.customInspect : true;
      if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
        throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
      }
      if (has(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
        throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
      }
      if (has(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
        throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
      }
      var numericSeparator = opts.numericSeparator;
      if (typeof obj === "undefined") {
        return "undefined";
      }
      if (obj === null) {
        return "null";
      }
      if (typeof obj === "boolean") {
        return obj ? "true" : "false";
      }
      if (typeof obj === "string") {
        return inspectString(obj, opts);
      }
      if (typeof obj === "number") {
        if (obj === 0) {
          return Infinity / obj > 0 ? "0" : "-0";
        }
        var str = String(obj);
        return numericSeparator ? addNumericSeparator(obj, str) : str;
      }
      if (typeof obj === "bigint") {
        var bigIntStr = String(obj) + "n";
        return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
      }
      var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
      if (typeof depth === "undefined") {
        depth = 0;
      }
      if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
        return isArray(obj) ? "[Array]" : "[Object]";
      }
      var indent = getIndent(opts, depth);
      if (typeof seen === "undefined") {
        seen = [];
      } else if (indexOf(seen, obj) >= 0) {
        return "[Circular]";
      }
      function inspect(value, from, noIndent) {
        if (from) {
          seen = $arrSlice.call(seen);
          seen.push(from);
        }
        if (noIndent) {
          var newOpts = {
            depth: opts.depth
          };
          if (has(opts, "quoteStyle")) {
            newOpts.quoteStyle = opts.quoteStyle;
          }
          return inspect_(value, newOpts, depth + 1, seen);
        }
        return inspect_(value, opts, depth + 1, seen);
      }
      __name(inspect, "inspect");
      if (typeof obj === "function" && !isRegExp(obj)) {
        var name = nameOf(obj);
        var keys = arrObjKeys(obj, inspect);
        return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
      }
      if (isSymbol(obj)) {
        var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
        return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
      }
      if (isElement(obj)) {
        var s = "<" + $toLowerCase.call(String(obj.nodeName));
        var attrs = obj.attributes || [];
        for (var i = 0; i < attrs.length; i++) {
          s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
        }
        s += ">";
        if (obj.childNodes && obj.childNodes.length) {
          s += "...";
        }
        s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
        return s;
      }
      if (isArray(obj)) {
        if (obj.length === 0) {
          return "[]";
        }
        var xs = arrObjKeys(obj, inspect);
        if (indent && !singleLineValues(xs)) {
          return "[" + indentedJoin(xs, indent) + "]";
        }
        return "[ " + $join.call(xs, ", ") + " ]";
      }
      if (isError(obj)) {
        var parts = arrObjKeys(obj, inspect);
        if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
          return "{ [" + String(obj) + "] " + $join.call($concat.call("[cause]: " + inspect(obj.cause), parts), ", ") + " }";
        }
        if (parts.length === 0) {
          return "[" + String(obj) + "]";
        }
        return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
      }
      if (typeof obj === "object" && customInspect) {
        if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
          return utilInspect(obj, { depth: maxDepth - depth });
        } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
          return obj.inspect();
        }
      }
      if (isMap(obj)) {
        var mapParts = [];
        if (mapForEach) {
          mapForEach.call(obj, function(value, key) {
            mapParts.push(inspect(key, obj, true) + " => " + inspect(value, obj));
          });
        }
        return collectionOf("Map", mapSize.call(obj), mapParts, indent);
      }
      if (isSet(obj)) {
        var setParts = [];
        if (setForEach) {
          setForEach.call(obj, function(value) {
            setParts.push(inspect(value, obj));
          });
        }
        return collectionOf("Set", setSize.call(obj), setParts, indent);
      }
      if (isWeakMap(obj)) {
        return weakCollectionOf("WeakMap");
      }
      if (isWeakSet(obj)) {
        return weakCollectionOf("WeakSet");
      }
      if (isWeakRef(obj)) {
        return weakCollectionOf("WeakRef");
      }
      if (isNumber(obj)) {
        return markBoxed(inspect(Number(obj)));
      }
      if (isBigInt(obj)) {
        return markBoxed(inspect(bigIntValueOf.call(obj)));
      }
      if (isBoolean(obj)) {
        return markBoxed(booleanValueOf.call(obj));
      }
      if (isString(obj)) {
        return markBoxed(inspect(String(obj)));
      }
      if (typeof window !== "undefined" && obj === window) {
        return "{ [object Window] }";
      }
      if (typeof globalThis !== "undefined" && obj === globalThis || typeof global !== "undefined" && obj === global) {
        return "{ [object globalThis] }";
      }
      if (!isDate(obj) && !isRegExp(obj)) {
        var ys = arrObjKeys(obj, inspect);
        var isPlainObject = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
        var protoTag = obj instanceof Object ? "" : "null prototype";
        var stringTag = !isPlainObject && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
        var constructorTag = isPlainObject || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
        var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
        if (ys.length === 0) {
          return tag + "{}";
        }
        if (indent) {
          return tag + "{" + indentedJoin(ys, indent) + "}";
        }
        return tag + "{ " + $join.call(ys, ", ") + " }";
      }
      return String(obj);
    }, "inspect_");
    function wrapQuotes(s, defaultStyle, opts) {
      var style = opts.quoteStyle || defaultStyle;
      var quoteChar = quotes[style];
      return quoteChar + s + quoteChar;
    }
    __name(wrapQuotes, "wrapQuotes");
    function quote(s) {
      return $replace.call(String(s), /"/g, "&quot;");
    }
    __name(quote, "quote");
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isArray, "isArray");
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isDate, "isDate");
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isRegExp, "isRegExp");
    function isError(obj) {
      return toStr(obj) === "[object Error]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isError, "isError");
    function isString(obj) {
      return toStr(obj) === "[object String]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isString, "isString");
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isNumber, "isNumber");
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isBoolean, "isBoolean");
    function isSymbol(obj) {
      if (hasShammedSymbols) {
        return obj && typeof obj === "object" && obj instanceof Symbol;
      }
      if (typeof obj === "symbol") {
        return true;
      }
      if (!obj || typeof obj !== "object" || !symToString) {
        return false;
      }
      try {
        symToString.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isSymbol, "isSymbol");
    function isBigInt(obj) {
      if (!obj || typeof obj !== "object" || !bigIntValueOf) {
        return false;
      }
      try {
        bigIntValueOf.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isBigInt, "isBigInt");
    var hasOwn = Object.prototype.hasOwnProperty || function(key) {
      return key in this;
    };
    function has(obj, key) {
      return hasOwn.call(obj, key);
    }
    __name(has, "has");
    function toStr(obj) {
      return objectToString.call(obj);
    }
    __name(toStr, "toStr");
    function nameOf(f) {
      if (f.name) {
        return f.name;
      }
      var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
      if (m) {
        return m[1];
      }
      return null;
    }
    __name(nameOf, "nameOf");
    function indexOf(xs, x) {
      if (xs.indexOf) {
        return xs.indexOf(x);
      }
      for (var i = 0, l = xs.length; i < l; i++) {
        if (xs[i] === x) {
          return i;
        }
      }
      return -1;
    }
    __name(indexOf, "indexOf");
    function isMap(x) {
      if (!mapSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        mapSize.call(x);
        try {
          setSize.call(x);
        } catch (s) {
          return true;
        }
        return x instanceof Map;
      } catch (e) {
      }
      return false;
    }
    __name(isMap, "isMap");
    function isWeakMap(x) {
      if (!weakMapHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakMapHas.call(x, weakMapHas);
        try {
          weakSetHas.call(x, weakSetHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakMap;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakMap, "isWeakMap");
    function isWeakRef(x) {
      if (!weakRefDeref || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakRefDeref.call(x);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakRef, "isWeakRef");
    function isSet(x) {
      if (!setSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        setSize.call(x);
        try {
          mapSize.call(x);
        } catch (m) {
          return true;
        }
        return x instanceof Set;
      } catch (e) {
      }
      return false;
    }
    __name(isSet, "isSet");
    function isWeakSet(x) {
      if (!weakSetHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakSetHas.call(x, weakSetHas);
        try {
          weakMapHas.call(x, weakMapHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakSet;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakSet, "isWeakSet");
    function isElement(x) {
      if (!x || typeof x !== "object") {
        return false;
      }
      if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
        return true;
      }
      return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
    }
    __name(isElement, "isElement");
    function inspectString(str, opts) {
      if (str.length > opts.maxStringLength) {
        var remaining = str.length - opts.maxStringLength;
        var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
        return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
      }
      var quoteRE = quoteREs[opts.quoteStyle || "single"];
      quoteRE.lastIndex = 0;
      var s = $replace.call($replace.call(str, quoteRE, "\\$1"), /[\x00-\x1f]/g, lowbyte);
      return wrapQuotes(s, "single", opts);
    }
    __name(inspectString, "inspectString");
    function lowbyte(c) {
      var n = c.charCodeAt(0);
      var x = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[n];
      if (x) {
        return "\\" + x;
      }
      return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
    }
    __name(lowbyte, "lowbyte");
    function markBoxed(str) {
      return "Object(" + str + ")";
    }
    __name(markBoxed, "markBoxed");
    function weakCollectionOf(type) {
      return type + " { ? }";
    }
    __name(weakCollectionOf, "weakCollectionOf");
    function collectionOf(type, size, entries, indent) {
      var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
      return type + " (" + size + ") {" + joinedEntries + "}";
    }
    __name(collectionOf, "collectionOf");
    function singleLineValues(xs) {
      for (var i = 0; i < xs.length; i++) {
        if (indexOf(xs[i], "\n") >= 0) {
          return false;
        }
      }
      return true;
    }
    __name(singleLineValues, "singleLineValues");
    function getIndent(opts, depth) {
      var baseIndent;
      if (opts.indent === "	") {
        baseIndent = "	";
      } else if (typeof opts.indent === "number" && opts.indent > 0) {
        baseIndent = $join.call(Array(opts.indent + 1), " ");
      } else {
        return null;
      }
      return {
        base: baseIndent,
        prev: $join.call(Array(depth + 1), baseIndent)
      };
    }
    __name(getIndent, "getIndent");
    function indentedJoin(xs, indent) {
      if (xs.length === 0) {
        return "";
      }
      var lineJoiner = "\n" + indent.prev + indent.base;
      return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
    }
    __name(indentedJoin, "indentedJoin");
    function arrObjKeys(obj, inspect) {
      var isArr = isArray(obj);
      var xs = [];
      if (isArr) {
        xs.length = obj.length;
        for (var i = 0; i < obj.length; i++) {
          xs[i] = has(obj, i) ? inspect(obj[i], obj) : "";
        }
      }
      var syms = typeof gOPS === "function" ? gOPS(obj) : [];
      var symMap;
      if (hasShammedSymbols) {
        symMap = {};
        for (var k = 0; k < syms.length; k++) {
          symMap["$" + syms[k]] = syms[k];
        }
      }
      for (var key in obj) {
        if (!has(obj, key)) {
          continue;
        }
        if (isArr && String(Number(key)) === key && key < obj.length) {
          continue;
        }
        if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
          continue;
        } else if ($test.call(/[^\w$]/, key)) {
          xs.push(inspect(key, obj) + ": " + inspect(obj[key], obj));
        } else {
          xs.push(key + ": " + inspect(obj[key], obj));
        }
      }
      if (typeof gOPS === "function") {
        for (var j = 0; j < syms.length; j++) {
          if (isEnumerable.call(obj, syms[j])) {
            xs.push("[" + inspect(syms[j]) + "]: " + inspect(obj[syms[j]], obj));
          }
        }
      }
      return xs;
    }
    __name(arrObjKeys, "arrObjKeys");
  }
});

// node_modules/side-channel-list/index.js
var require_side_channel_list = __commonJS({
  "node_modules/side-channel-list/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var listGetNode = /* @__PURE__ */ __name(function(list, key, isDelete) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) != null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          if (!isDelete) {
            curr.next = /** @type {NonNullable<typeof list.next>} */
            list.next;
            list.next = curr;
          }
          return curr;
        }
      }
    }, "listGetNode");
    var listGet = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return void 0;
      }
      var node = listGetNode(objects, key);
      return node && node.value;
    }, "listGet");
    var listSet = /* @__PURE__ */ __name(function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('./list.d.ts').ListNode<typeof value, typeof key>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    }, "listSet");
    var listHas = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return false;
      }
      return !!listGetNode(objects, key);
    }, "listHas");
    var listDelete = /* @__PURE__ */ __name(function(objects, key) {
      if (objects) {
        return listGetNode(objects, key, true);
      }
    }, "listDelete");
    module2.exports = /* @__PURE__ */ __name(function getSideChannelList() {
      var $o;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          var root = $o && $o.next;
          var deletedNode = listDelete($o, key);
          if (deletedNode && root && root === deletedNode) {
            $o = void 0;
          }
          return !!deletedNode;
        },
        get: function(key) {
          return listGet($o, key);
        },
        has: function(key) {
          return listHas($o, key);
        },
        set: function(key, value) {
          if (!$o) {
            $o = {
              next: void 0
            };
          }
          listSet(
            /** @type {NonNullable<typeof $o>} */
            $o,
            key,
            value
          );
        }
      };
      return channel;
    }, "getSideChannelList");
  }
});

// node_modules/es-object-atoms/index.js
var require_es_object_atoms = __commonJS({
  "node_modules/es-object-atoms/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Object;
  }
});

// node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/es-errors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Error;
  }
});

// node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/es-errors/eval.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = EvalError;
  }
});

// node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/es-errors/range.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = RangeError;
  }
});

// node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/es-errors/ref.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = ReferenceError;
  }
});

// node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/es-errors/syntax.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = SyntaxError;
  }
});

// node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/es-errors/uri.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = URIError;
  }
});

// node_modules/math-intrinsics/abs.js
var require_abs = __commonJS({
  "node_modules/math-intrinsics/abs.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.abs;
  }
});

// node_modules/math-intrinsics/floor.js
var require_floor = __commonJS({
  "node_modules/math-intrinsics/floor.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.floor;
  }
});

// node_modules/math-intrinsics/max.js
var require_max = __commonJS({
  "node_modules/math-intrinsics/max.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.max;
  }
});

// node_modules/math-intrinsics/min.js
var require_min = __commonJS({
  "node_modules/math-intrinsics/min.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.min;
  }
});

// node_modules/math-intrinsics/pow.js
var require_pow = __commonJS({
  "node_modules/math-intrinsics/pow.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.pow;
  }
});

// node_modules/gopd/gOPD.js
var require_gOPD = __commonJS({
  "node_modules/gopd/gOPD.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Object.getOwnPropertyDescriptor;
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $gOPD = require_gOPD();
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module2.exports = $gOPD;
  }
});

// node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/es-define-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = Object.defineProperty || false;
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = false;
      }
    }
    module2.exports = $defineProperty;
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (var _ in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = (
          /** @type {PropertyDescriptor} */
          Object.getOwnPropertyDescriptor(obj, sym)
        );
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    }, "hasSymbols");
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module2.exports = /* @__PURE__ */ __name(function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    }, "hasNativeSymbols");
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var toStr = Object.prototype.toString;
    var max = Math.max;
    var funcType = "[object Function]";
    var concatty = /* @__PURE__ */ __name(function concatty2(a, b) {
      var arr = [];
      for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
      }
      for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
      }
      return arr;
    }, "concatty");
    var slicy = /* @__PURE__ */ __name(function slicy2(arrLike, offset) {
      var arr = [];
      for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
      }
      return arr;
    }, "slicy");
    var joiny = /* @__PURE__ */ __name(function(arr, joiner) {
      var str = "";
      for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
          str += joiner;
        }
      }
      return str;
    }, "joiny");
    module2.exports = /* @__PURE__ */ __name(function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slicy(arguments, 1);
      var bound;
      var binder = /* @__PURE__ */ __name(function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            concatty(args, arguments)
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        }
        return target.apply(
          that,
          concatty(args, arguments)
        );
      }, "binder");
      var boundLength = max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = "$" + i;
      }
      bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = /* @__PURE__ */ __name(function Empty2() {
        }, "Empty");
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    }, "bind");
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var implementation = require_implementation();
    module2.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/call-bind-apply-helpers/functionCall.js
var require_functionCall = __commonJS({
  "node_modules/call-bind-apply-helpers/functionCall.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Function.prototype.call;
  }
});

// node_modules/call-bind-apply-helpers/functionApply.js
var require_functionApply = __commonJS({
  "node_modules/call-bind-apply-helpers/functionApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Function.prototype.apply;
  }
});

// node_modules/call-bind-apply-helpers/reflectApply.js
var require_reflectApply = __commonJS({
  "node_modules/call-bind-apply-helpers/reflectApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
  }
});

// node_modules/call-bind-apply-helpers/actualApply.js
var require_actualApply = __commonJS({
  "node_modules/call-bind-apply-helpers/actualApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var $reflectApply = require_reflectApply();
    module2.exports = $reflectApply || bind.call($call, $apply);
  }
});

// node_modules/call-bind-apply-helpers/index.js
var require_call_bind_apply_helpers = __commonJS({
  "node_modules/call-bind-apply-helpers/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $TypeError = require_type();
    var $call = require_functionCall();
    var $actualApply = require_actualApply();
    module2.exports = /* @__PURE__ */ __name(function callBindBasic(args) {
      if (args.length < 1 || typeof args[0] !== "function") {
        throw new $TypeError("a function is required");
      }
      return $actualApply(bind, $call, args);
    }, "callBindBasic");
  }
});

// node_modules/dunder-proto/get.js
var require_get = __commonJS({
  "node_modules/dunder-proto/get.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var callBind = require_call_bind_apply_helpers();
    var gOPD = require_gopd();
    var hasProtoAccessor = (
      /** @type {{ __proto__?: typeof Array.prototype }} */
      [].__proto__ === Array.prototype
    );
    var desc = hasProtoAccessor && gOPD && gOPD(
      Object.prototype,
      /** @type {keyof typeof Object.prototype} */
      "__proto__"
    );
    var $Object = Object;
    var $getPrototypeOf = $Object.getPrototypeOf;
    module2.exports = desc && typeof desc.get === "function" ? callBind([desc.get]) : typeof $getPrototypeOf === "function" ? (
      /** @type {import('./get')} */
      /* @__PURE__ */ __name(function getDunder(value) {
        return $getPrototypeOf(value == null ? value : $Object(value));
      }, "getDunder")
    ) : false;
  }
});

// node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/hasown/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module2.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var undefined2;
    var $Object = require_es_object_atoms();
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var abs = require_abs();
    var floor = require_floor();
    var max = require_max();
    var min = require_min();
    var pow = require_pow();
    var $Function = Function;
    var getEvalledConstructor = /* @__PURE__ */ __name(function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    }, "getEvalledConstructor");
    var $gOPD = require_gopd();
    var $defineProperty = require_es_define_property();
    var throwTypeError = /* @__PURE__ */ __name(function() {
      throw new $TypeError();
    }, "throwTypeError");
    var ThrowTypeError = $gOPD ? function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    }() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var getDunderProto = require_get();
    var getProto = typeof Reflect === "function" && Reflect.getPrototypeOf || $Object.getPrototypeOf || getDunderProto;
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": $Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": $EvalError,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": $Object,
      "%Object.getOwnPropertyDescriptor%": $gOPD,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": $RangeError,
      "%ReferenceError%": $ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": $URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet,
      "%Function.prototype.call%": $call,
      "%Function.prototype.apply%": $apply,
      "%Object.defineProperty%": $defineProperty,
      "%Math.abs%": abs,
      "%Math.floor%": floor,
      "%Math.max%": max,
      "%Math.min%": min,
      "%Math.pow%": pow
    };
    if (getProto) {
      try {
        null.error;
      } catch (e) {
        errorProto = getProto(getProto(e));
        INTRINSICS["%Error.prototype%"] = errorProto;
      }
    }
    var errorProto;
    var doEval = /* @__PURE__ */ __name(function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen && getProto) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    }, "doEval");
    var LEGACY_ALIASES = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_hasown();
    var $concat = bind.call($call, Array.prototype.concat);
    var $spliceApply = bind.call($apply, Array.prototype.splice);
    var $replace = bind.call($call, String.prototype.replace);
    var $strSlice = bind.call($call, String.prototype.slice);
    var $exec = bind.call($call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = /* @__PURE__ */ __name(function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    }, "stringToPath");
    var getBaseIntrinsic = /* @__PURE__ */ __name(function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    }, "getBaseIntrinsic");
    module2.exports = /* @__PURE__ */ __name(function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void 0;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    }, "GetIntrinsic");
  }
});

// node_modules/define-data-property/index.js
var require_define_data_property = __commonJS({
  "node_modules/define-data-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = require_es_define_property();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var gopd = require_gopd();
    module2.exports = /* @__PURE__ */ __name(function defineDataProperty(obj, property, value) {
      if (!obj || typeof obj !== "object" && typeof obj !== "function") {
        throw new $TypeError("`obj` must be an object or a function`");
      }
      if (typeof property !== "string" && typeof property !== "symbol") {
        throw new $TypeError("`property` must be a string or a symbol`");
      }
      if (arguments.length > 3 && typeof arguments[3] !== "boolean" && arguments[3] !== null) {
        throw new $TypeError("`nonEnumerable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 4 && typeof arguments[4] !== "boolean" && arguments[4] !== null) {
        throw new $TypeError("`nonWritable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 5 && typeof arguments[5] !== "boolean" && arguments[5] !== null) {
        throw new $TypeError("`nonConfigurable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 6 && typeof arguments[6] !== "boolean") {
        throw new $TypeError("`loose`, if provided, must be a boolean");
      }
      var nonEnumerable = arguments.length > 3 ? arguments[3] : null;
      var nonWritable = arguments.length > 4 ? arguments[4] : null;
      var nonConfigurable = arguments.length > 5 ? arguments[5] : null;
      var loose = arguments.length > 6 ? arguments[6] : false;
      var desc = !!gopd && gopd(obj, property);
      if ($defineProperty) {
        $defineProperty(obj, property, {
          configurable: nonConfigurable === null && desc ? desc.configurable : !nonConfigurable,
          enumerable: nonEnumerable === null && desc ? desc.enumerable : !nonEnumerable,
          value,
          writable: nonWritable === null && desc ? desc.writable : !nonWritable
        });
      } else if (loose || !nonEnumerable && !nonWritable && !nonConfigurable) {
        obj[property] = value;
      } else {
        throw new $SyntaxError("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
      }
    }, "defineDataProperty");
  }
});

// node_modules/has-property-descriptors/index.js
var require_has_property_descriptors = __commonJS({
  "node_modules/has-property-descriptors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = require_es_define_property();
    var hasPropertyDescriptors = /* @__PURE__ */ __name(function hasPropertyDescriptors2() {
      return !!$defineProperty;
    }, "hasPropertyDescriptors");
    hasPropertyDescriptors.hasArrayLengthDefineBug = /* @__PURE__ */ __name(function hasArrayLengthDefineBug() {
      if (!$defineProperty) {
        return null;
      }
      try {
        return $defineProperty([], "length", { value: 1 }).length !== 1;
      } catch (e) {
        return true;
      }
    }, "hasArrayLengthDefineBug");
    module2.exports = hasPropertyDescriptors;
  }
});

// node_modules/set-function-length/index.js
var require_set_function_length = __commonJS({
  "node_modules/set-function-length/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var define = require_define_data_property();
    var hasDescriptors = require_has_property_descriptors()();
    var gOPD = require_gopd();
    var $TypeError = require_type();
    var $floor = GetIntrinsic("%Math.floor%");
    module2.exports = /* @__PURE__ */ __name(function setFunctionLength(fn, length) {
      if (typeof fn !== "function") {
        throw new $TypeError("`fn` is not a function");
      }
      if (typeof length !== "number" || length < 0 || length > 4294967295 || $floor(length) !== length) {
        throw new $TypeError("`length` must be a positive 32-bit integer");
      }
      var loose = arguments.length > 2 && !!arguments[2];
      var functionLengthIsConfigurable = true;
      var functionLengthIsWritable = true;
      if ("length" in fn && gOPD) {
        var desc = gOPD(fn, "length");
        if (desc && !desc.configurable) {
          functionLengthIsConfigurable = false;
        }
        if (desc && !desc.writable) {
          functionLengthIsWritable = false;
        }
      }
      if (functionLengthIsConfigurable || functionLengthIsWritable || !loose) {
        if (hasDescriptors) {
          define(
            /** @type {Parameters<define>[0]} */
            fn,
            "length",
            length,
            true,
            true
          );
        } else {
          define(
            /** @type {Parameters<define>[0]} */
            fn,
            "length",
            length
          );
        }
      }
      return fn;
    }, "setFunctionLength");
  }
});

// node_modules/call-bind-apply-helpers/applyBind.js
var require_applyBind = __commonJS({
  "node_modules/call-bind-apply-helpers/applyBind.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $apply = require_functionApply();
    var actualApply = require_actualApply();
    module2.exports = /* @__PURE__ */ __name(function applyBind() {
      return actualApply(bind, $apply, arguments);
    }, "applyBind");
  }
});

// node_modules/call-bind/index.js
var require_call_bind = __commonJS({
  "node_modules/call-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var setFunctionLength = require_set_function_length();
    var $defineProperty = require_es_define_property();
    var callBindBasic = require_call_bind_apply_helpers();
    var applyBind = require_applyBind();
    module2.exports = /* @__PURE__ */ __name(function callBind(originalFunction) {
      var func = callBindBasic(arguments);
      var adjustedLength = originalFunction.length - (arguments.length - 1);
      return setFunctionLength(
        func,
        1 + (adjustedLength > 0 ? adjustedLength : 0),
        true
      );
    }, "callBind");
    if ($defineProperty) {
      $defineProperty(module2.exports, "apply", { value: applyBind });
    } else {
      module2.exports.apply = applyBind;
    }
  }
});

// node_modules/call-bound/index.js
var require_call_bound = __commonJS({
  "node_modules/call-bound/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBind = require_call_bind();
    var $indexOf = callBind(
      /** @type {typeof String.prototype.indexOf} */
      GetIntrinsic("String.prototype.indexOf")
    );
    module2.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = (
        /** @type {Parameters<typeof callBind>[0]} */
        GetIntrinsic(name, !!allowMissing)
      );
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBind(intrinsic);
      }
      return intrinsic;
    }, "callBoundIntrinsic");
  }
});

// node_modules/side-channel-map/index.js
var require_side_channel_map = __commonJS({
  "node_modules/side-channel-map/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $Map = GetIntrinsic("%Map%", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var $mapDelete = callBound("Map.prototype.delete", true);
    var $mapSize = callBound("Map.prototype.size", true);
    module2.exports = !!$Map && /** @type {Exclude<import('.'), false>} */
    /* @__PURE__ */ __name(function getSideChannelMap() {
      var $m;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          if ($m) {
            var result = $mapDelete($m, key);
            if ($mapSize($m) === 0) {
              $m = void 0;
            }
            return result;
          }
          return false;
        },
        get: function(key) {
          if ($m) {
            return $mapGet($m, key);
          }
        },
        has: function(key) {
          if ($m) {
            return $mapHas($m, key);
          }
          return false;
        },
        set: function(key, value) {
          if (!$m) {
            $m = new $Map();
          }
          $mapSet($m, key, value);
        }
      };
      return channel;
    }, "getSideChannelMap");
  }
});

// node_modules/side-channel-weakmap/index.js
var require_side_channel_weakmap = __commonJS({
  "node_modules/side-channel-weakmap/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var getSideChannelMap = require_side_channel_map();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $weakMapDelete = callBound("WeakMap.prototype.delete", true);
    module2.exports = $WeakMap ? (
      /** @type {Exclude<import('.'), false>} */
      /* @__PURE__ */ __name(function getSideChannelWeakMap() {
        var $wm;
        var $m;
        var channel = {
          assert: function(key) {
            if (!channel.has(key)) {
              throw new $TypeError("Side channel does not contain " + inspect(key));
            }
          },
          "delete": function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapDelete($wm, key);
              }
            } else if (getSideChannelMap) {
              if ($m) {
                return $m["delete"](key);
              }
            }
            return false;
          },
          get: function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapGet($wm, key);
              }
            }
            return $m && $m.get(key);
          },
          has: function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapHas($wm, key);
              }
            }
            return !!$m && $m.has(key);
          },
          set: function(key, value) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if (!$wm) {
                $wm = new $WeakMap();
              }
              $weakMapSet($wm, key, value);
            } else if (getSideChannelMap) {
              if (!$m) {
                $m = getSideChannelMap();
              }
              $m.set(key, value);
            }
          }
        };
        return channel;
      }, "getSideChannelWeakMap")
    ) : getSideChannelMap;
  }
});

// node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/side-channel/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $TypeError = require_type();
    var inspect = require_object_inspect();
    var getSideChannelList = require_side_channel_list();
    var getSideChannelMap = require_side_channel_map();
    var getSideChannelWeakMap = require_side_channel_weakmap();
    var makeChannel = getSideChannelWeakMap || getSideChannelMap || getSideChannelList;
    module2.exports = /* @__PURE__ */ __name(function getSideChannel() {
      var $channelData;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          return !!$channelData && $channelData["delete"](key);
        },
        get: function(key) {
          return $channelData && $channelData.get(key);
        },
        has: function(key) {
          return !!$channelData && $channelData.has(key);
        },
        set: function(key, value) {
          if (!$channelData) {
            $channelData = makeChannel();
          }
          $channelData.set(key, value);
        }
      };
      return channel;
    }, "getSideChannel");
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/formats.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var replace = String.prototype.replace;
    var percentTwenties = /%20/g;
    var Format = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986"
    };
    module2.exports = {
      "default": Format.RFC3986,
      formatters: {
        RFC1738: function(value) {
          return replace.call(value, percentTwenties, "+");
        },
        RFC3986: function(value) {
          return String(value);
        }
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/utils.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var hexTable = function() {
      var array = [];
      for (var i = 0; i < 256; ++i) {
        array.push("%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
      }
      return array;
    }();
    var compactQueue = /* @__PURE__ */ __name(function compactQueue2(queue) {
      while (queue.length > 1) {
        var item = queue.pop();
        var obj = item.obj[item.prop];
        if (isArray(obj)) {
          var compacted = [];
          for (var j = 0; j < obj.length; ++j) {
            if (typeof obj[j] !== "undefined") {
              compacted.push(obj[j]);
            }
          }
          item.obj[item.prop] = compacted;
        }
      }
    }, "compactQueue");
    var arrayToObject = /* @__PURE__ */ __name(function arrayToObject2(source, options) {
      var obj = options && options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      for (var i = 0; i < source.length; ++i) {
        if (typeof source[i] !== "undefined") {
          obj[i] = source[i];
        }
      }
      return obj;
    }, "arrayToObject");
    var merge = /* @__PURE__ */ __name(function merge2(target, source, options) {
      if (!source) {
        return target;
      }
      if (typeof source !== "object") {
        if (isArray(target)) {
          target.push(source);
        } else if (target && typeof target === "object") {
          if (options && (options.plainObjects || options.allowPrototypes) || !has.call(Object.prototype, source)) {
            target[source] = true;
          }
        } else {
          return [target, source];
        }
        return target;
      }
      if (!target || typeof target !== "object") {
        return [target].concat(source);
      }
      var mergeTarget = target;
      if (isArray(target) && !isArray(source)) {
        mergeTarget = arrayToObject(target, options);
      }
      if (isArray(target) && isArray(source)) {
        source.forEach(function(item, i) {
          if (has.call(target, i)) {
            var targetItem = target[i];
            if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
              target[i] = merge2(targetItem, item, options);
            } else {
              target.push(item);
            }
          } else {
            target[i] = item;
          }
        });
        return target;
      }
      return Object.keys(source).reduce(function(acc, key) {
        var value = source[key];
        if (has.call(acc, key)) {
          acc[key] = merge2(acc[key], value, options);
        } else {
          acc[key] = value;
        }
        return acc;
      }, mergeTarget);
    }, "merge");
    var assign = /* @__PURE__ */ __name(function assignSingleSource(target, source) {
      return Object.keys(source).reduce(function(acc, key) {
        acc[key] = source[key];
        return acc;
      }, target);
    }, "assignSingleSource");
    var decode = /* @__PURE__ */ __name(function(str, decoder, charset) {
      var strWithoutPlus = str.replace(/\+/g, " ");
      if (charset === "iso-8859-1") {
        return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
      }
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (e) {
        return strWithoutPlus;
      }
    }, "decode");
    var encode = /* @__PURE__ */ __name(function encode2(str, defaultEncoder, charset, kind, format) {
      if (str.length === 0) {
        return str;
      }
      var string = str;
      if (typeof str === "symbol") {
        string = Symbol.prototype.toString.call(str);
      } else if (typeof str !== "string") {
        string = String(str);
      }
      if (charset === "iso-8859-1") {
        return escape(string).replace(/%u[0-9a-f]{4}/gi, function($0) {
          return "%26%23" + parseInt($0.slice(2), 16) + "%3B";
        });
      }
      var out = "";
      for (var i = 0; i < string.length; ++i) {
        var c = string.charCodeAt(i);
        if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats.RFC1738 && (c === 40 || c === 41)) {
          out += string.charAt(i);
          continue;
        }
        if (c < 128) {
          out = out + hexTable[c];
          continue;
        }
        if (c < 2048) {
          out = out + (hexTable[192 | c >> 6] + hexTable[128 | c & 63]);
          continue;
        }
        if (c < 55296 || c >= 57344) {
          out = out + (hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63]);
          continue;
        }
        i += 1;
        c = 65536 + ((c & 1023) << 10 | string.charCodeAt(i) & 1023);
        out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
      }
      return out;
    }, "encode");
    var compact = /* @__PURE__ */ __name(function compact2(value) {
      var queue = [{ obj: { o: value }, prop: "o" }];
      var refs = [];
      for (var i = 0; i < queue.length; ++i) {
        var item = queue[i];
        var obj = item.obj[item.prop];
        var keys = Object.keys(obj);
        for (var j = 0; j < keys.length; ++j) {
          var key = keys[j];
          var val = obj[key];
          if (typeof val === "object" && val !== null && refs.indexOf(val) === -1) {
            queue.push({ obj, prop: key });
            refs.push(val);
          }
        }
      }
      compactQueue(queue);
      return value;
    }, "compact");
    var isRegExp = /* @__PURE__ */ __name(function isRegExp2(obj) {
      return Object.prototype.toString.call(obj) === "[object RegExp]";
    }, "isRegExp");
    var isBuffer = /* @__PURE__ */ __name(function isBuffer2(obj) {
      if (!obj || typeof obj !== "object") {
        return false;
      }
      return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
    }, "isBuffer");
    var combine = /* @__PURE__ */ __name(function combine2(a, b) {
      return [].concat(a, b);
    }, "combine");
    var maybeMap = /* @__PURE__ */ __name(function maybeMap2(val, fn) {
      if (isArray(val)) {
        var mapped = [];
        for (var i = 0; i < val.length; i += 1) {
          mapped.push(fn(val[i]));
        }
        return mapped;
      }
      return fn(val);
    }, "maybeMap");
    module2.exports = {
      arrayToObject,
      assign,
      combine,
      compact,
      decode,
      encode,
      isBuffer,
      isRegExp,
      maybeMap,
      merge
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/stringify.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var arrayPrefixGenerators = {
      brackets: /* @__PURE__ */ __name(function brackets(prefix) {
        return prefix + "[]";
      }, "brackets"),
      comma: "comma",
      indices: /* @__PURE__ */ __name(function indices(prefix, key) {
        return prefix + "[" + key + "]";
      }, "indices"),
      repeat: /* @__PURE__ */ __name(function repeat(prefix) {
        return prefix;
      }, "repeat")
    };
    var isArray = Array.isArray;
    var push = Array.prototype.push;
    var pushToArray = /* @__PURE__ */ __name(function(arr, valueOrArray) {
      push.apply(arr, isArray(valueOrArray) ? valueOrArray : [valueOrArray]);
    }, "pushToArray");
    var toISO = Date.prototype.toISOString;
    var defaultFormat = formats["default"];
    var defaults = {
      addQueryPrefix: false,
      allowDots: false,
      charset: "utf-8",
      charsetSentinel: false,
      delimiter: "&",
      encode: true,
      encoder: utils.encode,
      encodeValuesOnly: false,
      format: defaultFormat,
      formatter: formats.formatters[defaultFormat],
      // deprecated
      indices: false,
      serializeDate: /* @__PURE__ */ __name(function serializeDate(date) {
        return toISO.call(date);
      }, "serializeDate"),
      skipNulls: false,
      strictNullHandling: false
    };
    var isNonNullishPrimitive = /* @__PURE__ */ __name(function isNonNullishPrimitive2(v) {
      return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
    }, "isNonNullishPrimitive");
    var sentinel = {};
    var stringify = /* @__PURE__ */ __name(function stringify2(object, prefix, generateArrayPrefix, commaRoundTrip, strictNullHandling, skipNulls, encoder, filter, sort, allowDots, serializeDate, format, formatter, encodeValuesOnly, charset, sideChannel) {
      var obj = object;
      var tmpSc = sideChannel;
      var step = 0;
      var findFlag = false;
      while ((tmpSc = tmpSc.get(sentinel)) !== void 0 && !findFlag) {
        var pos = tmpSc.get(object);
        step += 1;
        if (typeof pos !== "undefined") {
          if (pos === step) {
            throw new RangeError("Cyclic object value");
          } else {
            findFlag = true;
          }
        }
        if (typeof tmpSc.get(sentinel) === "undefined") {
          step = 0;
        }
      }
      if (typeof filter === "function") {
        obj = filter(prefix, obj);
      } else if (obj instanceof Date) {
        obj = serializeDate(obj);
      } else if (generateArrayPrefix === "comma" && isArray(obj)) {
        obj = utils.maybeMap(obj, function(value2) {
          if (value2 instanceof Date) {
            return serializeDate(value2);
          }
          return value2;
        });
      }
      if (obj === null) {
        if (strictNullHandling) {
          return encoder && !encodeValuesOnly ? encoder(prefix, defaults.encoder, charset, "key", format) : prefix;
        }
        obj = "";
      }
      if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
        if (encoder) {
          var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults.encoder, charset, "key", format);
          return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults.encoder, charset, "value", format))];
        }
        return [formatter(prefix) + "=" + formatter(String(obj))];
      }
      var values = [];
      if (typeof obj === "undefined") {
        return values;
      }
      var objKeys;
      if (generateArrayPrefix === "comma" && isArray(obj)) {
        if (encodeValuesOnly && encoder) {
          obj = utils.maybeMap(obj, encoder);
        }
        objKeys = [{ value: obj.length > 0 ? obj.join(",") || null : void 0 }];
      } else if (isArray(filter)) {
        objKeys = filter;
      } else {
        var keys = Object.keys(obj);
        objKeys = sort ? keys.sort(sort) : keys;
      }
      var adjustedPrefix = commaRoundTrip && isArray(obj) && obj.length === 1 ? prefix + "[]" : prefix;
      for (var j = 0; j < objKeys.length; ++j) {
        var key = objKeys[j];
        var value = typeof key === "object" && typeof key.value !== "undefined" ? key.value : obj[key];
        if (skipNulls && value === null) {
          continue;
        }
        var keyPrefix = isArray(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, key) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + key : "[" + key + "]");
        sideChannel.set(object, step);
        var valueSideChannel = getSideChannel();
        valueSideChannel.set(sentinel, sideChannel);
        pushToArray(values, stringify2(
          value,
          keyPrefix,
          generateArrayPrefix,
          commaRoundTrip,
          strictNullHandling,
          skipNulls,
          generateArrayPrefix === "comma" && encodeValuesOnly && isArray(obj) ? null : encoder,
          filter,
          sort,
          allowDots,
          serializeDate,
          format,
          formatter,
          encodeValuesOnly,
          charset,
          valueSideChannel
        ));
      }
      return values;
    }, "stringify");
    var normalizeStringifyOptions = /* @__PURE__ */ __name(function normalizeStringifyOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
        throw new TypeError("Encoder has to be a function.");
      }
      var charset = opts.charset || defaults.charset;
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var format = formats["default"];
      if (typeof opts.format !== "undefined") {
        if (!has.call(formats.formatters, opts.format)) {
          throw new TypeError("Unknown format option provided.");
        }
        format = opts.format;
      }
      var formatter = formats.formatters[format];
      var filter = defaults.filter;
      if (typeof opts.filter === "function" || isArray(opts.filter)) {
        filter = opts.filter;
      }
      return {
        addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
        encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
        encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
        encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults.encodeValuesOnly,
        filter,
        format,
        formatter,
        serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
        skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
        sort: typeof opts.sort === "function" ? opts.sort : null,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeStringifyOptions");
    module2.exports = function(object, opts) {
      var obj = object;
      var options = normalizeStringifyOptions(opts);
      var objKeys;
      var filter;
      if (typeof options.filter === "function") {
        filter = options.filter;
        obj = filter("", obj);
      } else if (isArray(options.filter)) {
        filter = options.filter;
        objKeys = filter;
      }
      var keys = [];
      if (typeof obj !== "object" || obj === null) {
        return "";
      }
      var arrayFormat;
      if (opts && opts.arrayFormat in arrayPrefixGenerators) {
        arrayFormat = opts.arrayFormat;
      } else if (opts && "indices" in opts) {
        arrayFormat = opts.indices ? "indices" : "repeat";
      } else {
        arrayFormat = "indices";
      }
      var generateArrayPrefix = arrayPrefixGenerators[arrayFormat];
      if (opts && "commaRoundTrip" in opts && typeof opts.commaRoundTrip !== "boolean") {
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      }
      var commaRoundTrip = generateArrayPrefix === "comma" && opts && opts.commaRoundTrip;
      if (!objKeys) {
        objKeys = Object.keys(obj);
      }
      if (options.sort) {
        objKeys.sort(options.sort);
      }
      var sideChannel = getSideChannel();
      for (var i = 0; i < objKeys.length; ++i) {
        var key = objKeys[i];
        if (options.skipNulls && obj[key] === null) {
          continue;
        }
        pushToArray(keys, stringify(
          obj[key],
          key,
          generateArrayPrefix,
          commaRoundTrip,
          options.strictNullHandling,
          options.skipNulls,
          options.encode ? options.encoder : null,
          options.filter,
          options.sort,
          options.allowDots,
          options.serializeDate,
          options.format,
          options.formatter,
          options.encodeValuesOnly,
          options.charset,
          sideChannel
        ));
      }
      var joined = keys.join(options.delimiter);
      var prefix = options.addQueryPrefix === true ? "?" : "";
      if (options.charsetSentinel) {
        if (options.charset === "iso-8859-1") {
          prefix += "utf8=%26%2310003%3B&";
        } else {
          prefix += "utf8=%E2%9C%93&";
        }
      }
      return joined.length > 0 ? prefix + joined : "";
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/parse.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var utils = require_utils();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var defaults = {
      allowDots: false,
      allowPrototypes: false,
      allowSparse: false,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: false,
      comma: false,
      decoder: utils.decode,
      delimiter: "&",
      depth: 5,
      ignoreQueryPrefix: false,
      interpretNumericEntities: false,
      parameterLimit: 1e3,
      parseArrays: true,
      plainObjects: false,
      strictNullHandling: false
    };
    var interpretNumericEntities = /* @__PURE__ */ __name(function(str) {
      return str.replace(/&#(\d+);/g, function($0, numberStr) {
        return String.fromCharCode(parseInt(numberStr, 10));
      });
    }, "interpretNumericEntities");
    var parseArrayValue = /* @__PURE__ */ __name(function(val, options) {
      if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
        return val.split(",");
      }
      return val;
    }, "parseArrayValue");
    var isoSentinel = "utf8=%26%2310003%3B";
    var charsetSentinel = "utf8=%E2%9C%93";
    var parseValues = /* @__PURE__ */ __name(function parseQueryStringValues(str, options) {
      var obj = { __proto__: null };
      var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
      var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
      var parts = cleanStr.split(options.delimiter, limit);
      var skipIndex = -1;
      var i;
      var charset = options.charset;
      if (options.charsetSentinel) {
        for (i = 0; i < parts.length; ++i) {
          if (parts[i].indexOf("utf8=") === 0) {
            if (parts[i] === charsetSentinel) {
              charset = "utf-8";
            } else if (parts[i] === isoSentinel) {
              charset = "iso-8859-1";
            }
            skipIndex = i;
            i = parts.length;
          }
        }
      }
      for (i = 0; i < parts.length; ++i) {
        if (i === skipIndex) {
          continue;
        }
        var part = parts[i];
        var bracketEqualsPos = part.indexOf("]=");
        var pos = bracketEqualsPos === -1 ? part.indexOf("=") : bracketEqualsPos + 1;
        var key, val;
        if (pos === -1) {
          key = options.decoder(part, defaults.decoder, charset, "key");
          val = options.strictNullHandling ? null : "";
        } else {
          key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
          val = utils.maybeMap(
            parseArrayValue(part.slice(pos + 1), options),
            function(encodedVal) {
              return options.decoder(encodedVal, defaults.decoder, charset, "value");
            }
          );
        }
        if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
          val = interpretNumericEntities(val);
        }
        if (part.indexOf("[]=") > -1) {
          val = isArray(val) ? [val] : val;
        }
        if (has.call(obj, key)) {
          obj[key] = utils.combine(obj[key], val);
        } else {
          obj[key] = val;
        }
      }
      return obj;
    }, "parseQueryStringValues");
    var parseObject = /* @__PURE__ */ __name(function(chain, val, options, valuesParsed) {
      var leaf = valuesParsed ? val : parseArrayValue(val, options);
      for (var i = chain.length - 1; i >= 0; --i) {
        var obj;
        var root = chain[i];
        if (root === "[]" && options.parseArrays) {
          obj = [].concat(leaf);
        } else {
          obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
          var cleanRoot = root.charAt(0) === "[" && root.charAt(root.length - 1) === "]" ? root.slice(1, -1) : root;
          var index = parseInt(cleanRoot, 10);
          if (!options.parseArrays && cleanRoot === "") {
            obj = { 0: leaf };
          } else if (!isNaN(index) && root !== cleanRoot && String(index) === cleanRoot && index >= 0 && (options.parseArrays && index <= options.arrayLimit)) {
            obj = [];
            obj[index] = leaf;
          } else if (cleanRoot !== "__proto__") {
            obj[cleanRoot] = leaf;
          }
        }
        leaf = obj;
      }
      return leaf;
    }, "parseObject");
    var parseKeys = /* @__PURE__ */ __name(function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
      if (!givenKey) {
        return;
      }
      var key = options.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
      var brackets = /(\[[^[\]]*])/;
      var child = /(\[[^[\]]*])/g;
      var segment = options.depth > 0 && brackets.exec(key);
      var parent = segment ? key.slice(0, segment.index) : key;
      var keys = [];
      if (parent) {
        if (!options.plainObjects && has.call(Object.prototype, parent)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(parent);
      }
      var i = 0;
      while (options.depth > 0 && (segment = child.exec(key)) !== null && i < options.depth) {
        i += 1;
        if (!options.plainObjects && has.call(Object.prototype, segment[1].slice(1, -1))) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(segment[1]);
      }
      if (segment) {
        keys.push("[" + key.slice(segment.index) + "]");
      }
      return parseObject(keys, val, options, valuesParsed);
    }, "parseQueryStringKeys");
    var normalizeParseOptions = /* @__PURE__ */ __name(function normalizeParseOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.decoder !== null && opts.decoder !== void 0 && typeof opts.decoder !== "function") {
        throw new TypeError("Decoder has to be a function.");
      }
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
      return {
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
        allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
        arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
        decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
        delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
        // eslint-disable-next-line no-implicit-coercion, no-extra-parens
        depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
        ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
        interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
        parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
        parseArrays: opts.parseArrays !== false,
        plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeParseOptions");
    module2.exports = function(str, opts) {
      var options = normalizeParseOptions(opts);
      if (str === "" || str === null || typeof str === "undefined") {
        return options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      }
      var tempObj = typeof str === "string" ? parseValues(str, options) : str;
      var obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var keys = Object.keys(tempObj);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        var newObj = parseKeys(key, tempObj[key], options, typeof str === "string");
        obj = utils.merge(obj, newObj, options);
      }
      if (options.allowSparse === true) {
        return obj;
      }
      return utils.compact(obj);
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var stringify = require_stringify();
    var parse = require_parse();
    var formats = require_formats();
    module2.exports = {
      formats,
      parse,
      stringify
    };
  }
});

// node_modules/requires-port/index.js
var require_requires_port = __commonJS({
  "node_modules/requires-port/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function required(port, protocol) {
      protocol = protocol.split(":")[0];
      port = +port;
      if (!port)
        return false;
      switch (protocol) {
        case "http":
        case "ws":
          return port !== 80;
        case "https":
        case "wss":
          return port !== 443;
        case "ftp":
          return port !== 21;
        case "gopher":
          return port !== 70;
        case "file":
          return false;
      }
      return port !== 0;
    }, "required");
  }
});

// node_modules/querystringify/index.js
var require_querystringify = __commonJS({
  "node_modules/querystringify/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var has = Object.prototype.hasOwnProperty;
    var undef;
    function decode(input) {
      try {
        return decodeURIComponent(input.replace(/\+/g, " "));
      } catch (e) {
        return null;
      }
    }
    __name(decode, "decode");
    function encode(input) {
      try {
        return encodeURIComponent(input);
      } catch (e) {
        return null;
      }
    }
    __name(encode, "encode");
    function querystring(query) {
      var parser = /([^=?#&]+)=?([^&]*)/g, result = {}, part;
      while (part = parser.exec(query)) {
        var key = decode(part[1]), value = decode(part[2]);
        if (key === null || value === null || key in result)
          continue;
        result[key] = value;
      }
      return result;
    }
    __name(querystring, "querystring");
    function querystringify(obj, prefix) {
      prefix = prefix || "";
      var pairs = [], value, key;
      if ("string" !== typeof prefix)
        prefix = "?";
      for (key in obj) {
        if (has.call(obj, key)) {
          value = obj[key];
          if (!value && (value === null || value === undef || isNaN(value))) {
            value = "";
          }
          key = encode(key);
          value = encode(value);
          if (key === null || value === null)
            continue;
          pairs.push(key + "=" + value);
        }
      }
      return pairs.length ? prefix + pairs.join("&") : "";
    }
    __name(querystringify, "querystringify");
    exports2.stringify = querystringify;
    exports2.parse = querystring;
  }
});

// node_modules/url-parse/index.js
var require_url_parse = __commonJS({
  "node_modules/url-parse/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var required = require_requires_port();
    var qs = require_querystringify();
    var controlOrWhitespace = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
    var CRHTLF = /[\n\r\t]/g;
    var slashes = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//;
    var port = /:\d+$/;
    var protocolre = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i;
    var windowsDriveLetter = /^[a-zA-Z]:/;
    function trimLeft(str) {
      return (str ? str : "").toString().replace(controlOrWhitespace, "");
    }
    __name(trimLeft, "trimLeft");
    var rules = [
      ["#", "hash"],
      // Extract from the back.
      ["?", "query"],
      // Extract from the back.
      /* @__PURE__ */ __name(function sanitize(address, url) {
        return isSpecial(url.protocol) ? address.replace(/\\/g, "/") : address;
      }, "sanitize"),
      ["/", "pathname"],
      // Extract from the back.
      ["@", "auth", 1],
      // Extract from the front.
      [NaN, "host", void 0, 1, 1],
      // Set left over value.
      [/:(\d*)$/, "port", void 0, 1],
      // RegExp the back.
      [NaN, "hostname", void 0, 1, 1]
      // Set left over.
    ];
    var ignore = { hash: 1, query: 1 };
    function lolcation(loc) {
      var globalVar;
      if (typeof window !== "undefined")
        globalVar = window;
      else if (typeof global !== "undefined")
        globalVar = global;
      else if (typeof self !== "undefined")
        globalVar = self;
      else
        globalVar = {};
      var location = globalVar.location || {};
      loc = loc || location;
      var finaldestination = {}, type = typeof loc, key;
      if ("blob:" === loc.protocol) {
        finaldestination = new Url(unescape(loc.pathname), {});
      } else if ("string" === type) {
        finaldestination = new Url(loc, {});
        for (key in ignore)
          delete finaldestination[key];
      } else if ("object" === type) {
        for (key in loc) {
          if (key in ignore)
            continue;
          finaldestination[key] = loc[key];
        }
        if (finaldestination.slashes === void 0) {
          finaldestination.slashes = slashes.test(loc.href);
        }
      }
      return finaldestination;
    }
    __name(lolcation, "lolcation");
    function isSpecial(scheme) {
      return scheme === "file:" || scheme === "ftp:" || scheme === "http:" || scheme === "https:" || scheme === "ws:" || scheme === "wss:";
    }
    __name(isSpecial, "isSpecial");
    function extractProtocol(address, location) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      location = location || {};
      var match = protocolre.exec(address);
      var protocol = match[1] ? match[1].toLowerCase() : "";
      var forwardSlashes = !!match[2];
      var otherSlashes = !!match[3];
      var slashesCount = 0;
      var rest;
      if (forwardSlashes) {
        if (otherSlashes) {
          rest = match[2] + match[3] + match[4];
          slashesCount = match[2].length + match[3].length;
        } else {
          rest = match[2] + match[4];
          slashesCount = match[2].length;
        }
      } else {
        if (otherSlashes) {
          rest = match[3] + match[4];
          slashesCount = match[3].length;
        } else {
          rest = match[4];
        }
      }
      if (protocol === "file:") {
        if (slashesCount >= 2) {
          rest = rest.slice(2);
        }
      } else if (isSpecial(protocol)) {
        rest = match[4];
      } else if (protocol) {
        if (forwardSlashes) {
          rest = rest.slice(2);
        }
      } else if (slashesCount >= 2 && isSpecial(location.protocol)) {
        rest = match[4];
      }
      return {
        protocol,
        slashes: forwardSlashes || isSpecial(protocol),
        slashesCount,
        rest
      };
    }
    __name(extractProtocol, "extractProtocol");
    function resolve(relative, base) {
      if (relative === "")
        return base;
      var path = (base || "/").split("/").slice(0, -1).concat(relative.split("/")), i = path.length, last = path[i - 1], unshift = false, up = 0;
      while (i--) {
        if (path[i] === ".") {
          path.splice(i, 1);
        } else if (path[i] === "..") {
          path.splice(i, 1);
          up++;
        } else if (up) {
          if (i === 0)
            unshift = true;
          path.splice(i, 1);
          up--;
        }
      }
      if (unshift)
        path.unshift("");
      if (last === "." || last === "..")
        path.push("");
      return path.join("/");
    }
    __name(resolve, "resolve");
    function Url(address, location, parser) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      if (!(this instanceof Url)) {
        return new Url(address, location, parser);
      }
      var relative, extracted, parse, instruction, index, key, instructions = rules.slice(), type = typeof location, url = this, i = 0;
      if ("object" !== type && "string" !== type) {
        parser = location;
        location = null;
      }
      if (parser && "function" !== typeof parser)
        parser = qs.parse;
      location = lolcation(location);
      extracted = extractProtocol(address || "", location);
      relative = !extracted.protocol && !extracted.slashes;
      url.slashes = extracted.slashes || relative && location.slashes;
      url.protocol = extracted.protocol || location.protocol || "";
      address = extracted.rest;
      if (extracted.protocol === "file:" && (extracted.slashesCount !== 2 || windowsDriveLetter.test(address)) || !extracted.slashes && (extracted.protocol || extracted.slashesCount < 2 || !isSpecial(url.protocol))) {
        instructions[3] = [/(.*)/, "pathname"];
      }
      for (; i < instructions.length; i++) {
        instruction = instructions[i];
        if (typeof instruction === "function") {
          address = instruction(address, url);
          continue;
        }
        parse = instruction[0];
        key = instruction[1];
        if (parse !== parse) {
          url[key] = address;
        } else if ("string" === typeof parse) {
          index = parse === "@" ? address.lastIndexOf(parse) : address.indexOf(parse);
          if (~index) {
            if ("number" === typeof instruction[2]) {
              url[key] = address.slice(0, index);
              address = address.slice(index + instruction[2]);
            } else {
              url[key] = address.slice(index);
              address = address.slice(0, index);
            }
          }
        } else if (index = parse.exec(address)) {
          url[key] = index[1];
          address = address.slice(0, index.index);
        }
        url[key] = url[key] || (relative && instruction[3] ? location[key] || "" : "");
        if (instruction[4])
          url[key] = url[key].toLowerCase();
      }
      if (parser)
        url.query = parser(url.query);
      if (relative && location.slashes && url.pathname.charAt(0) !== "/" && (url.pathname !== "" || location.pathname !== "")) {
        url.pathname = resolve(url.pathname, location.pathname);
      }
      if (url.pathname.charAt(0) !== "/" && isSpecial(url.protocol)) {
        url.pathname = "/" + url.pathname;
      }
      if (!required(url.port, url.protocol)) {
        url.host = url.hostname;
        url.port = "";
      }
      url.username = url.password = "";
      if (url.auth) {
        index = url.auth.indexOf(":");
        if (~index) {
          url.username = url.auth.slice(0, index);
          url.username = encodeURIComponent(decodeURIComponent(url.username));
          url.password = url.auth.slice(index + 1);
          url.password = encodeURIComponent(decodeURIComponent(url.password));
        } else {
          url.username = encodeURIComponent(decodeURIComponent(url.auth));
        }
        url.auth = url.password ? url.username + ":" + url.password : url.username;
      }
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
    }
    __name(Url, "Url");
    function set(part, value, fn) {
      var url = this;
      switch (part) {
        case "query":
          if ("string" === typeof value && value.length) {
            value = (fn || qs.parse)(value);
          }
          url[part] = value;
          break;
        case "port":
          url[part] = value;
          if (!required(value, url.protocol)) {
            url.host = url.hostname;
            url[part] = "";
          } else if (value) {
            url.host = url.hostname + ":" + value;
          }
          break;
        case "hostname":
          url[part] = value;
          if (url.port)
            value += ":" + url.port;
          url.host = value;
          break;
        case "host":
          url[part] = value;
          if (port.test(value)) {
            value = value.split(":");
            url.port = value.pop();
            url.hostname = value.join(":");
          } else {
            url.hostname = value;
            url.port = "";
          }
          break;
        case "protocol":
          url.protocol = value.toLowerCase();
          url.slashes = !fn;
          break;
        case "pathname":
        case "hash":
          if (value) {
            var char = part === "pathname" ? "/" : "#";
            url[part] = value.charAt(0) !== char ? char + value : value;
          } else {
            url[part] = value;
          }
          break;
        case "username":
        case "password":
          url[part] = encodeURIComponent(value);
          break;
        case "auth":
          var index = value.indexOf(":");
          if (~index) {
            url.username = value.slice(0, index);
            url.username = encodeURIComponent(decodeURIComponent(url.username));
            url.password = value.slice(index + 1);
            url.password = encodeURIComponent(decodeURIComponent(url.password));
          } else {
            url.username = encodeURIComponent(decodeURIComponent(value));
          }
      }
      for (var i = 0; i < rules.length; i++) {
        var ins = rules[i];
        if (ins[4])
          url[ins[1]] = url[ins[1]].toLowerCase();
      }
      url.auth = url.password ? url.username + ":" + url.password : url.username;
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
      return url;
    }
    __name(set, "set");
    function toString(stringify) {
      if (!stringify || "function" !== typeof stringify)
        stringify = qs.stringify;
      var query, url = this, host = url.host, protocol = url.protocol;
      if (protocol && protocol.charAt(protocol.length - 1) !== ":")
        protocol += ":";
      var result = protocol + (url.protocol && url.slashes || isSpecial(url.protocol) ? "//" : "");
      if (url.username) {
        result += url.username;
        if (url.password)
          result += ":" + url.password;
        result += "@";
      } else if (url.password) {
        result += ":" + url.password;
        result += "@";
      } else if (url.protocol !== "file:" && isSpecial(url.protocol) && !host && url.pathname !== "/") {
        result += "@";
      }
      if (host[host.length - 1] === ":" || port.test(url.hostname) && !url.port) {
        host += ":";
      }
      result += host + url.pathname;
      query = "object" === typeof url.query ? stringify(url.query) : url.query;
      if (query)
        result += "?" !== query.charAt(0) ? "?" + query : query;
      if (url.hash)
        result += url.hash;
      return result;
    }
    __name(toString, "toString");
    Url.prototype = { set, toString };
    Url.extractProtocol = extractProtocol;
    Url.location = lolcation;
    Url.trimLeft = trimLeft;
    Url.qs = qs;
    module2.exports = Url;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/url.js
var require_url = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/url.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.join = exports2.getQueryParams = exports2.withQueryParams = void 0;
    var ensure_1 = require_ensure();
    var qs_1 = __importDefault(require_lib());
    var url_parse_1 = __importDefault(require_url_parse());
    function withQueryParams4(url, params) {
      if (!params) {
        return url;
      }
      const parsedUrl = (0, url_parse_1.default)(url);
      const updatedParams = Object.assign({}, qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true }), params);
      parsedUrl.set("query", qs_1.default.stringify(JSON.parse(JSON.stringify(updatedParams)), { addQueryPrefix: true }));
      return parsedUrl.toString();
    }
    __name(withQueryParams4, "withQueryParams");
    exports2.withQueryParams = withQueryParams4;
    function getQueryParams(url) {
      const parsedUrl = (0, url_parse_1.default)(url);
      return qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true });
    }
    __name(getQueryParams, "getQueryParams");
    exports2.getQueryParams = getQueryParams;
    function join(...tokens) {
      if (!tokens || !tokens.length) {
        return "";
      }
      const combinedTokens = [];
      for (const token of tokens) {
        (0, ensure_1.ensureNonEmptyString)(token);
        if (combinedTokens.length === 0) {
          combinedTokens.push(token);
        } else {
          combinedTokens.push(token.replace(/^\/+/, ""));
        }
        if (!token.endsWith("/")) {
          combinedTokens.push("/");
        }
      }
      const combined = combinedTokens.join("");
      if (!tokens[tokens.length - 1].endsWith("/")) {
        return combined.slice(0, combined.length - 1);
      }
      return combined;
    }
    __name(join, "join");
    exports2.join = join;
  }
});

// node_modules/@codahq/packs-sdk/dist/handler_templates.js
var require_handler_templates = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/handler_templates.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generateObjectResponseHandler = exports2.untransformKeys = exports2.untransformBody = exports2.transformBody = exports2.generateRequestHandler = void 0;
    var clone_1 = __importDefault(require_clone());
    var object_utils_1 = require_object_utils();
    var ensure_1 = require_ensure();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var url_1 = require_url();
    function generateParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = val;
      });
      return map;
    }
    __name(generateParamMap, "generateParamMap");
    function generateQueryParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = encodeURIComponent(String(val));
      });
      return map;
    }
    __name(generateQueryParamMap, "generateQueryParamMap");
    function formatString(template, params) {
      let result = template;
      for (const [key, value] of Object.entries(params)) {
        result = result.replace(`{${key}}`, value);
      }
      return result;
    }
    __name(formatString, "formatString");
    function generateRequestHandler(request, parameters) {
      const { url, queryParams, nameMapping: paramNameMapping, bodyTemplate, bodyParams, method, headers, transforms } = request;
      const indexToNameMap = /* @__PURE__ */ new Map();
      const names = /* @__PURE__ */ new Set();
      const optionalNames = /* @__PURE__ */ new Set();
      parameters.forEach((arg, index) => {
        const name = paramNameMapping && paramNameMapping[arg.name] || arg.name;
        if (names.has(name)) {
          throw new Error(`Duplicate name ${name} detected`);
        }
        names.add(name);
        if (arg.optional) {
          optionalNames.add(name);
        }
        indexToNameMap.set(index, name);
      });
      const hasQueryParams = Boolean(queryParams && queryParams.length);
      const hasBodyParams = Boolean(bodyParams && bodyParams.length);
      return /* @__PURE__ */ __name(function requestHandler(params) {
        const nameMapping = {};
        params.forEach((param, index) => {
          const paramName = (0, ensure_1.ensureExists)(indexToNameMap.get(index));
          const paramTransform = transforms ? transforms[paramName] : void 0;
          if (paramTransform) {
            const transformResult = paramTransform(param);
            if (transformResult && typeof transformResult === "object") {
              Object.assign(nameMapping, transformResult);
            } else {
              nameMapping[paramName] = transformResult;
            }
          } else {
            nameMapping[paramName] = param;
          }
        });
        const baseUrl = formatString(url, generateQueryParamMap(Object.keys(nameMapping), nameMapping));
        const fullUrl = hasQueryParams ? (0, url_1.withQueryParams)(baseUrl, generateQueryParamMap((0, ensure_1.ensureExists)(queryParams), nameMapping, optionalNames)) : baseUrl;
        let body;
        if (bodyTemplate) {
          body = (0, clone_1.default)(bodyTemplate);
        }
        if (hasBodyParams) {
          const currentBodyParams = generateParamMap((0, ensure_1.ensureExists)(bodyParams), nameMapping, optionalNames);
          body = body ? { ...body, ...currentBodyParams } : currentBodyParams;
        }
        return {
          url: fullUrl,
          method,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...headers
          },
          body: body ? JSON.stringify(body) : void 0
        };
      }, "requestHandler");
    }
    __name(generateRequestHandler, "generateRequestHandler");
    exports2.generateRequestHandler = generateRequestHandler;
    function mapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const { properties } = schema;
      const remappedKeys = /* @__PURE__ */ new Map();
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(fromKey, [...remappedKeys.get(fromKey) || [], key]);
        }
      }
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const mappedKeys = remappedKeys.get(key) || [key];
        for (const newKey of mappedKeys) {
          if (!schema.properties[newKey] && !schema.includeUnknownProperties) {
            continue;
          }
          remappedObject[newKey] = mappedKeys.length > 1 ? (0, object_utils_1.deepCopy)(obj[key]) : obj[key];
          const keySchema = schema.properties[newKey];
          const currentValue = remappedObject[newKey];
          if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
            remappedObject[newKey] = currentValue.map((val) => mapKeys(val, keySchema.items));
          } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
            remappedObject[newKey] = mapKeys(currentValue, keySchema);
          }
        }
      }
      return remappedObject;
    }
    __name(mapKeys, "mapKeys");
    function transformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => mapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return mapKeys(body, schema);
      }
      return body;
    }
    __name(transformBody, "transformBody");
    exports2.transformBody = transformBody;
    function getUnmapKeyLookup(schema) {
      const remappedKeys = /* @__PURE__ */ new Map();
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return remappedKeys;
      }
      const { properties } = schema;
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(key, fromKey);
        }
      }
      return remappedKeys;
    }
    __name(getUnmapKeyLookup, "getUnmapKeyLookup");
    function unmapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const remappedKeys = getUnmapKeyLookup(schema);
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const newKey = remappedKeys.get(key) || key;
        if (!schema.properties[key] && !schema.includeUnknownProperties) {
          continue;
        }
        remappedObject[newKey] = (0, object_utils_1.deepCopy)(obj[key]);
        const keySchema = schema.properties[key];
        const currentValue = remappedObject[newKey];
        if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
          remappedObject[newKey] = currentValue.map((val) => unmapKeys(val, keySchema.items));
        } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
          remappedObject[newKey] = unmapKeys(currentValue, keySchema);
        }
      }
      return remappedObject;
    }
    __name(unmapKeys, "unmapKeys");
    function untransformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => unmapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return unmapKeys(body, schema);
      }
      return body;
    }
    __name(untransformBody, "untransformBody");
    exports2.untransformBody = untransformBody;
    function untransformKeys(keys, schema) {
      const schemaObject = (0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items) ? schema.items : schema;
      const remappedKeys = getUnmapKeyLookup(schemaObject);
      return keys.map((key) => remappedKeys.get(key) || key);
    }
    __name(untransformKeys, "untransformKeys");
    exports2.untransformKeys = untransformKeys;
    function generateObjectResponseHandler(response) {
      const { projectKey } = response;
      return /* @__PURE__ */ __name(function objectResponseHandler(resp) {
        const { body } = resp;
        if (typeof body !== "object") {
          return body;
        }
        const projectedBody = projectKey ? body[projectKey] : body;
        return projectedBody;
      }, "objectResponseHandler");
    }
    __name(generateObjectResponseHandler, "generateObjectResponseHandler");
    exports2.generateObjectResponseHandler = generateObjectResponseHandler;
  }
});

// node_modules/@codahq/packs-sdk/dist/api.js
var require_api = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.maybeRewriteConnectionForFormula = exports2.maybeRewriteConnectionForNamedPropertyOptions = exports2.makeEmptyFormula = exports2.makeTranslateObjectFormula = exports2.makeDynamicSyncTable = exports2.makeSyncTableLegacy = exports2.makeSyncTable = exports2.makeObjectFormula = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.simpleAutocomplete = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.normalizePropertyOptionsResults = exports2.makeFormula = exports2.makeStringFormula = exports2.makeNumericFormula = exports2.UpdateOutcome = exports2.isSyncPackFormula = exports2.isStringPackFormula = exports2.isObjectPackFormula = exports2.check = exports2.makeUserVisibleError = exports2.makeFileArrayParameter = exports2.makeFileParameter = exports2.makeImageArrayParameter = exports2.makeImageParameter = exports2.makeHtmlArrayParameter = exports2.makeHtmlParameter = exports2.makeDateArrayParameter = exports2.makeDateParameter = exports2.makeBooleanArrayParameter = exports2.makeBooleanParameter = exports2.makeNumericArrayParameter = exports2.makeNumericParameter = exports2.makeStringArrayParameter = exports2.makeStringParameter = exports2.makeParameter = exports2.wrapGetSchema = exports2.wrapMetadataFunction = exports2.isDynamicSyncTable = exports2.isUserVisibleError = exports2.ResponseSizeTooLargeError = exports2.MissingScopesError = exports2.StatusCodeError = exports2.UserVisibleError = void 0;
    var api_types_1 = require_api_types();
    var api_types_2 = require_api_types();
    var api_types_3 = require_api_types();
    var api_types_4 = require_api_types();
    var api_types_5 = require_api_types();
    var api_types_6 = require_api_types();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var ensure_1 = require_ensure();
    var api_types_7 = require_api_types();
    var api_types_8 = require_api_types();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var api_types_9 = require_api_types();
    var handler_templates_1 = require_handler_templates();
    var handler_templates_2 = require_handler_templates();
    var api_types_10 = require_api_types();
    var api_types_11 = require_api_types();
    var object_utils_2 = require_object_utils();
    var schema_3 = require_schema();
    var schema_4 = require_schema();
    var schema_5 = require_schema();
    var schema_6 = require_schema();
    var api_types_12 = require_api_types();
    var migration_1 = require_migration();
    var api_types_13 = require_api_types();
    var schema_7 = require_schema();
    var _UserVisibleError = class _UserVisibleError extends Error {
      /**
       * Use to construct a user-visible error.
       */
      constructor(message, internalError) {
        super(message);
        this.isUserVisible = true;
        this.internalError = internalError;
      }
    };
    __name(_UserVisibleError, "UserVisibleError");
    var UserVisibleError4 = _UserVisibleError;
    exports2.UserVisibleError = UserVisibleError4;
    var _StatusCodeError = class _StatusCodeError extends Error {
      /** @hidden */
      constructor(statusCode, body, options, response) {
        super(`${statusCode} - ${JSON.stringify(body)}`);
        this.name = "StatusCodeError";
        this.statusCode = statusCode;
        this.body = body;
        this.error = body;
        this.options = options;
        let responseBody = response === null || response === void 0 ? void 0 : response.body;
        if (typeof responseBody === "object") {
          responseBody = JSON.stringify(responseBody);
        }
        this.response = { ...response, body: responseBody };
      }
      /** Returns if the error is an instance of StatusCodeError. Note that `instanceof` may not work. */
      static isStatusCodeError(err) {
        return "name" in err && err.name === _StatusCodeError.name;
      }
    };
    __name(_StatusCodeError, "StatusCodeError");
    var StatusCodeError = _StatusCodeError;
    exports2.StatusCodeError = StatusCodeError;
    var _MissingScopesError = class _MissingScopesError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Additional permissions are required");
        this.name = "MissingScopesError";
      }
      /** Returns if the error is an instance of MissingScopesError. Note that `instanceof` may not work. */
      static isMissingScopesError(err) {
        return "name" in err && err.name === _MissingScopesError.name;
      }
    };
    __name(_MissingScopesError, "MissingScopesError");
    var MissingScopesError = _MissingScopesError;
    exports2.MissingScopesError = MissingScopesError;
    var _ResponseSizeTooLargeError = class _ResponseSizeTooLargeError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Response size too large");
        this.name = "ResponseSizeTooLargeError";
      }
      /** Returns if the error is an instance of ResponseSizeTooLargeError. Note that `instanceof` may not work. */
      static isResponseSizeTooLargeError(err) {
        return "name" in err && err.name === _ResponseSizeTooLargeError.name;
      }
    };
    __name(_ResponseSizeTooLargeError, "ResponseSizeTooLargeError");
    var ResponseSizeTooLargeError = _ResponseSizeTooLargeError;
    exports2.ResponseSizeTooLargeError = ResponseSizeTooLargeError;
    function isUserVisibleError(error) {
      return "isUserVisible" in error && error.isUserVisible;
    }
    __name(isUserVisibleError, "isUserVisibleError");
    exports2.isUserVisibleError = isUserVisibleError;
    function isDynamicSyncTable(syncTable) {
      return "isDynamic" in syncTable;
    }
    __name(isDynamicSyncTable, "isDynamicSyncTable");
    exports2.isDynamicSyncTable = isDynamicSyncTable;
    function wrapMetadataFunction(fnOrFormula) {
      return typeof fnOrFormula === "function" ? makeMetadataFormula(fnOrFormula) : fnOrFormula;
    }
    __name(wrapMetadataFunction, "wrapMetadataFunction");
    exports2.wrapMetadataFunction = wrapMetadataFunction;
    function transformToArraySchema(schema) {
      if ((schema === null || schema === void 0 ? void 0 : schema.type) === schema_2.ValueType.Array) {
        return schema;
      } else {
        return {
          type: schema_2.ValueType.Array,
          items: schema
        };
      }
    }
    __name(transformToArraySchema, "transformToArraySchema");
    function wrapGetSchema(getSchema) {
      if (!getSchema) {
        return;
      }
      return {
        ...getSchema,
        execute(params, context) {
          const schema = getSchema.execute(params, context);
          if ((0, object_utils_2.isPromise)(schema)) {
            return schema.then((value) => transformToArraySchema(value));
          } else {
            return transformToArraySchema(schema);
          }
        }
      };
    }
    __name(wrapGetSchema, "wrapGetSchema");
    exports2.wrapGetSchema = wrapGetSchema;
    function makeParameter2(paramDefinition) {
      const { type, autocomplete: autocompleteDefOrItems, crawlStrategy: crawlStrategyDef, allowManualInput: allowManualInputDef, ...rest } = paramDefinition;
      const actualType = api_types_4.ParameterTypeInputMap[type];
      let autocomplete;
      if (Array.isArray(autocompleteDefOrItems)) {
        const autocompleteDef = makeSimpleAutocompleteMetadataFormula(autocompleteDefOrItems);
        autocomplete = wrapMetadataFunction(autocompleteDef);
      } else {
        autocomplete = wrapMetadataFunction(autocompleteDefOrItems);
      }
      let crawlStrategy;
      if (crawlStrategyDef) {
        if (crawlStrategyDef.parentTable) {
          const { tableName, propertyKey, inheritPermissions } = crawlStrategyDef.parentTable;
          crawlStrategy = {
            parentTable: {
              tableName,
              propertyKey: (0, schema_6.normalizeSchemaKey)(propertyKey),
              inheritPermissions
            }
          };
        } else {
          crawlStrategy = crawlStrategyDef;
        }
      }
      const allowManualInput = !(allowManualInputDef === false);
      return Object.freeze({
        ...rest,
        allowManualInput,
        autocomplete,
        type: actualType,
        crawlStrategy
      });
    }
    __name(makeParameter2, "makeParameter");
    exports2.makeParameter = makeParameter2;
    function makeStringParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.string });
    }
    __name(makeStringParameter, "makeStringParameter");
    exports2.makeStringParameter = makeStringParameter;
    function makeStringArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_13.stringArray });
    }
    __name(makeStringArrayParameter, "makeStringArrayParameter");
    exports2.makeStringArrayParameter = makeStringArrayParameter;
    function makeNumericParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.number });
    }
    __name(makeNumericParameter, "makeNumericParameter");
    exports2.makeNumericParameter = makeNumericParameter;
    function makeNumericArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_12.numberArray });
    }
    __name(makeNumericArrayParameter, "makeNumericArrayParameter");
    exports2.makeNumericArrayParameter = makeNumericArrayParameter;
    function makeBooleanParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.boolean });
    }
    __name(makeBooleanParameter, "makeBooleanParameter");
    exports2.makeBooleanParameter = makeBooleanParameter;
    function makeBooleanArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_7.booleanArray });
    }
    __name(makeBooleanArrayParameter, "makeBooleanArrayParameter");
    exports2.makeBooleanArrayParameter = makeBooleanArrayParameter;
    function makeDateParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.date });
    }
    __name(makeDateParameter, "makeDateParameter");
    exports2.makeDateParameter = makeDateParameter;
    function makeDateArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_8.dateArray });
    }
    __name(makeDateArrayParameter, "makeDateArrayParameter");
    exports2.makeDateArrayParameter = makeDateArrayParameter;
    function makeHtmlParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.html });
    }
    __name(makeHtmlParameter, "makeHtmlParameter");
    exports2.makeHtmlParameter = makeHtmlParameter;
    function makeHtmlArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_10.htmlArray });
    }
    __name(makeHtmlArrayParameter, "makeHtmlArrayParameter");
    exports2.makeHtmlArrayParameter = makeHtmlArrayParameter;
    function makeImageParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.image });
    }
    __name(makeImageParameter, "makeImageParameter");
    exports2.makeImageParameter = makeImageParameter;
    function makeImageArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_11.imageArray });
    }
    __name(makeImageArrayParameter, "makeImageArrayParameter");
    exports2.makeImageArrayParameter = makeImageArrayParameter;
    function makeFileParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.file });
    }
    __name(makeFileParameter, "makeFileParameter");
    exports2.makeFileParameter = makeFileParameter;
    function makeFileArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_9.fileArray });
    }
    __name(makeFileArrayParameter, "makeFileArrayParameter");
    exports2.makeFileArrayParameter = makeFileArrayParameter;
    function makeUserVisibleError(msg) {
      return new UserVisibleError4(msg);
    }
    __name(makeUserVisibleError, "makeUserVisibleError");
    exports2.makeUserVisibleError = makeUserVisibleError;
    function check(condition, msg) {
      if (!condition) {
        throw makeUserVisibleError(msg);
      }
    }
    __name(check, "check");
    exports2.check = check;
    function isObjectPackFormula(fn) {
      return fn.resultType === api_types_6.Type.object;
    }
    __name(isObjectPackFormula, "isObjectPackFormula");
    exports2.isObjectPackFormula = isObjectPackFormula;
    function isStringPackFormula(fn) {
      return fn.resultType === api_types_6.Type.string;
    }
    __name(isStringPackFormula, "isStringPackFormula");
    exports2.isStringPackFormula = isStringPackFormula;
    function isSyncPackFormula(fn) {
      return Boolean(fn.isSyncFormula);
    }
    __name(isSyncPackFormula, "isSyncPackFormula");
    exports2.isSyncPackFormula = isSyncPackFormula;
    var UpdateOutcome;
    (function(UpdateOutcome2) {
      UpdateOutcome2["Success"] = "success";
      UpdateOutcome2["Error"] = "error";
    })(UpdateOutcome || (exports2.UpdateOutcome = UpdateOutcome = {}));
    function makeNumericFormula(definition) {
      return Object.assign({}, definition, { resultType: api_types_6.Type.number });
    }
    __name(makeNumericFormula, "makeNumericFormula");
    exports2.makeNumericFormula = makeNumericFormula;
    function makeStringFormula(definition) {
      const { response } = definition;
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.string,
        ...response && { schema: response.schema }
      });
    }
    __name(makeStringFormula, "makeStringFormula");
    exports2.makeStringFormula = makeStringFormula;
    function makeFormula2(fullDefinition) {
      let formula;
      switch (fullDefinition.resultType) {
        case schema_2.ValueType.String: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          (0, ensure_1.assertCondition)(codaType !== schema_1.ValueHintType.SelectList, "ValueHintType.SelectList is not supported for formula result types.");
          const stringFormula = {
            ...rest,
            resultType: api_types_6.Type.string,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.String, codaType } : void 0)
          };
          formula = stringFormula;
          break;
        }
        case schema_2.ValueType.Number: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          const numericFormula = {
            ...rest,
            resultType: api_types_6.Type.number,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.Number, codaType } : void 0)
          };
          formula = numericFormula;
          break;
        }
        case schema_2.ValueType.Boolean: {
          const { onError: _, resultType: unused, ...rest } = fullDefinition;
          const booleanFormula = {
            ...rest,
            resultType: api_types_6.Type.boolean
          };
          formula = booleanFormula;
          break;
        }
        case schema_2.ValueType.Array: {
          const { onError: _, resultType: unused, items, ...rest } = fullDefinition;
          const arrayFormula = {
            ...rest,
            // TypeOf<SchemaType<ArraySchema<SchemaT>>> is always Type.object but TS can't infer this.
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)({ type: schema_2.ValueType.Array, items }))
          };
          formula = arrayFormula;
          break;
        }
        case schema_2.ValueType.Object: {
          const { onError: _, resultType: unused, schema, ...rest } = fullDefinition;
          const objectFormula = {
            ...rest,
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)(schema))
          };
          formula = objectFormula;
          break;
        }
        default:
          return (0, ensure_2.ensureUnreachable)(fullDefinition);
      }
      const onError = fullDefinition.onError;
      if (onError) {
        const wrappedExecute = formula.execute;
        formula.execute = async function(params, context) {
          try {
            return await wrappedExecute(params, context);
          } catch (err) {
            return onError(err);
          }
        };
      }
      return maybeRewriteConnectionForFormula(formula, fullDefinition.connectionRequirement);
    }
    __name(makeFormula2, "makeFormula");
    exports2.makeFormula = makeFormula2;
    function normalizePropertyOptionsResultsArray(results) {
      return results.map((r) => {
        if (typeof r === "object" && Object.keys(r).length === 2 && "display" in r && "value" in r) {
          return { display: r.display, value: r.value };
        }
        return { display: void 0, value: r };
      });
    }
    __name(normalizePropertyOptionsResultsArray, "normalizePropertyOptionsResultsArray");
    function normalizePropertyOptionsResults(results) {
      if (Array.isArray(results)) {
        return {
          results: normalizePropertyOptionsResultsArray(results)
        };
      }
      const { result: resultsArray, ...otherProps } = results;
      return {
        results: normalizePropertyOptionsResultsArray(resultsArray),
        ...otherProps
      };
    }
    __name(normalizePropertyOptionsResults, "normalizePropertyOptionsResults");
    exports2.normalizePropertyOptionsResults = normalizePropertyOptionsResults;
    function makeMetadataFormula(execute, options) {
      return makeObjectFormula({
        name: "getMetadata",
        description: "Gets metadata",
        // Formula context is serialized here because we do not want to pass objects into
        // regular pack functions (which this is)
        execute([search, serializedFormulaContext], context) {
          let formulaContext = {};
          try {
            formulaContext = JSON.parse(serializedFormulaContext || "");
          } catch (err) {
          }
          return execute(context, search, formulaContext);
        },
        parameters: [
          makeParameter2({
            type: api_types_3.ParameterType.String,
            name: "search",
            description: "Metadata to search for.",
            optional: true
          }),
          makeParameter2({
            type: api_types_3.ParameterType.String,
            name: "formulaContext",
            description: "Serialized JSON for metadata.",
            optional: true
          })
        ],
        examples: [],
        connectionRequirement: (options === null || options === void 0 ? void 0 : options.connectionRequirement) || api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeMetadataFormula, "makeMetadataFormula");
    exports2.makeMetadataFormula = makeMetadataFormula;
    function makePropertyOptionsFormula({ execute, schema, name }) {
      if (!(execute instanceof Function)) {
        throw new Error(`Value for execute must be a function`);
      }
      const executeRetyped = execute;
      const innerExecute = /* @__PURE__ */ __name(async ([], context) => executeRetyped(context), "innerExecute");
      const formulaDefn = {
        connectionRequirement: api_types_1.ConnectionRequirement.Optional,
        execute: innerExecute,
        name,
        description: `A property options function for ${name}`,
        parameters: [],
        resultType: schema_2.ValueType.Array,
        items: schema
      };
      const formula = makeFormula2(formulaDefn);
      return formula;
    }
    __name(makePropertyOptionsFormula, "makePropertyOptionsFormula");
    exports2.makePropertyOptionsFormula = makePropertyOptionsFormula;
    function simpleAutocomplete(search, options) {
      const normalizedSearch = (search || "").toLowerCase();
      const filtered = options.filter((option) => {
        const display = typeof option === "string" || typeof option === "number" ? option : option.display;
        return display.toString().toLowerCase().includes(normalizedSearch);
      });
      const metadataResults = [];
      for (const option of filtered) {
        if (typeof option === "string") {
          metadataResults.push({
            value: option,
            display: option
          });
        } else if (typeof option === "number") {
          metadataResults.push({
            value: option,
            display: option.toString()
          });
        } else {
          metadataResults.push(option);
        }
      }
      return Promise.resolve(metadataResults);
    }
    __name(simpleAutocomplete, "simpleAutocomplete");
    exports2.simpleAutocomplete = simpleAutocomplete;
    async function autocompleteSearchObjects2(search, objs, displayKey, valueKey) {
      if (typeof search !== "string") {
        throw new TypeError(`Expecting a string for "search" parameter but received ${search}`);
      }
      const normalizedSearch = search.toLowerCase();
      const metadataResults = [];
      for (const obj of objs) {
        const display = obj[displayKey];
        if (!display.toLowerCase().includes(normalizedSearch)) {
          continue;
        }
        const value = obj[valueKey];
        metadataResults.push({ display, value });
      }
      return metadataResults;
    }
    __name(autocompleteSearchObjects2, "autocompleteSearchObjects");
    exports2.autocompleteSearchObjects = autocompleteSearchObjects2;
    function makeSimpleAutocompleteMetadataFormula(options) {
      return makeMetadataFormula((_context, search) => simpleAutocomplete(search, options), {
        // A connection won't be used here, but if the parent formula uses a connection
        // the execution code is going to try to pass it here. We should fix that.
        connectionRequirement: api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeSimpleAutocompleteMetadataFormula, "makeSimpleAutocompleteMetadataFormula");
    exports2.makeSimpleAutocompleteMetadataFormula = makeSimpleAutocompleteMetadataFormula;
    function isResponseHandlerTemplate(obj) {
      return obj && obj.schema;
    }
    __name(isResponseHandlerTemplate, "isResponseHandlerTemplate");
    function isResponseExampleTemplate(obj) {
      return obj && obj.example;
    }
    __name(isResponseExampleTemplate, "isResponseExampleTemplate");
    function makeObjectFormula({ response, ...definition }) {
      let schema;
      if (response) {
        if (isResponseHandlerTemplate(response) && response.schema) {
          const inputSchema = (0, object_utils_1.deepCopy)(response.schema);
          response.schema = (0, schema_5.normalizeSchema)(inputSchema);
          schema = response.schema;
        } else if (isResponseExampleTemplate(response)) {
        }
      }
      let execute = definition.execute;
      if (isResponseHandlerTemplate(response)) {
        const { onError } = response;
        const wrappedExecute = execute;
        const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
        execute = /* @__PURE__ */ __name(async function exec(params, context) {
          let result;
          try {
            result = await wrappedExecute(params, context);
          } catch (err) {
            if (onError) {
              result = onError(err);
            } else {
              throw err;
            }
          }
          return responseHandler({ body: result || {}, status: 200, headers: {} });
        }, "exec");
      }
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.object,
        execute,
        schema
      });
    }
    __name(makeObjectFormula, "makeObjectFormula");
    exports2.makeObjectFormula = makeObjectFormula;
    function makeSyncTable({ name, description, identityName, schema: inputSchema, formula, connectionRequirement, dynamicOptions = {}, role }) {
      const { getSchema: getSchemaDef, entityName, defaultAddDynamicColumns } = dynamicOptions;
      const { execute: wrappedExecute, executeUpdate: wrappedExecuteUpdate, executeGetPermissions, onError, ...definition } = maybeRewriteConnectionForFormula(formula, connectionRequirement);
      const schemaDef = (0, object_utils_1.deepCopy)(inputSchema);
      if (!identityName) {
        throw new Error(`Sync table schemas must set an identityName`);
      }
      if (schemaDef.identity) {
        if (schemaDef.identity.name && schemaDef.identity.name !== identityName) {
          throw new Error(`Identity name mismatch for sync table ${name}. Either remove the schema's identity.name (${schemaDef.identity.name}) or ensure it matches the table's identityName (${identityName}).`);
        }
        schemaDef.identity = { ...schemaDef.identity, name: identityName };
      } else {
        schemaDef.identity = { name: identityName };
      }
      if (role === api_types_5.TableRole.Users) {
        if (!schemaDef.userEmailProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userEmailProperty`);
        }
        if (!schemaDef.userIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userIdProperty`);
        }
      }
      if (role === api_types_5.TableRole.GroupMembers) {
        if (!schemaDef.groupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a groupIdProperty`);
        }
        if (!schemaDef.userIdProperty && !schemaDef.memberGroupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a userIdProperty or memberGroupIdProperty`);
        }
      }
      const getSchema = wrapGetSchema(wrapMetadataFunction(getSchemaDef));
      const schema = (0, schema_3.makeObjectSchema)(schemaDef);
      let namedPropertyOptions = moveJsPropertyOptionsFunctionsToFormulas({
        inputSchema,
        schema,
        identityName
      });
      if (dynamicOptions.propertyOptions) {
        namedPropertyOptions !== null && namedPropertyOptions !== void 0 ? namedPropertyOptions : namedPropertyOptions = {};
        namedPropertyOptions[api_types_2.OptionsType.Dynamic] = makePropertyOptionsFormula({
          execute: dynamicOptions.propertyOptions,
          schema: (0, schema_3.makeObjectSchema)({
            // A dynamic autocomplete formula can return different result types depending
            // on which property is being autocompleted, so there's no accurate schema
            // type to set on the formula. We just use an empty object schema, but it could
            // be anything.
            properties: {}
          }),
          name: `${identityName}.DynamicPropertyOptions`
        });
      }
      const normalizedSchema = (0, schema_5.normalizeSchema)(schema);
      const formulaSchema = getSchema ? void 0 : { type: schema_2.ValueType.Array, items: normalizedSchema };
      const { identity, id, primary } = (0, migration_1.objectSchemaHelper)(schema);
      if (!(primary && id)) {
        throw new Error(`Sync table schemas should have defined properties for idProperty and displayProperty`);
      }
      if (!identity) {
        throw new Error(`Unknown error creating sync table identity`);
      }
      if (name.includes(" ")) {
        throw new Error("Sync table name should not include spaces");
      }
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)({ schema: formulaSchema });
      const execute = /* @__PURE__ */ __name(async function exec(params, context) {
        let syncResult;
        try {
          syncResult = await wrappedExecute(params, context) || {};
        } catch (err) {
          onError === null || onError === void 0 ? void 0 : onError(err);
          throw err;
        }
        const appliedSchema = context.sync.schema;
        const result = responseHandler({ body: syncResult.result || [], status: 200, headers: {} }, appliedSchema);
        const { continuation, completion, deletedItemIds, deletedRowIds, deletionPredicate } = syncResult;
        const returnValue = {
          result
        };
        if (continuation) {
          returnValue.continuation = continuation;
        }
        if (completion) {
          returnValue.completion = completion;
        }
        if (deletedRowIds !== null && deletedRowIds !== void 0 ? deletedRowIds : deletedItemIds) {
          returnValue.deletedRowIds = deletedRowIds !== null && deletedRowIds !== void 0 ? deletedRowIds : deletedItemIds;
          returnValue.deletedItemIds = returnValue.deletedRowIds;
        }
        if (deletionPredicate) {
          returnValue.deletionPredicate = deletionPredicate;
        }
        return returnValue;
      }, "exec");
      const executeUpdate = wrappedExecuteUpdate ? /* @__PURE__ */ __name(async function execUpdate(params, updates, context) {
        const { result } = await wrappedExecuteUpdate(params, updates, context) || {};
        const appliedSchema = context.sync.schema;
        return {
          result: responseHandler({ body: result || [], status: 200, headers: {} }, appliedSchema)
        };
      }, "execUpdate") : void 0;
      return {
        name,
        description,
        schema: normalizedSchema,
        identityName,
        getter: {
          ...definition,
          cacheTtlSecs: 0,
          execute,
          executeUpdate,
          schema: formulaSchema,
          isSyncFormula: true,
          supportsUpdates: Boolean(executeUpdate),
          supportsGetPermissions: Boolean(executeGetPermissions),
          connectionRequirement: definition.connectionRequirement || connectionRequirement,
          resultType: api_types_6.Type.object,
          executeGetPermissions
        },
        getSchema: maybeRewriteConnectionForFormula(getSchema, connectionRequirement),
        entityName,
        defaultAddDynamicColumns,
        namedPropertyOptions: maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement),
        role
      };
    }
    __name(makeSyncTable, "makeSyncTable");
    exports2.makeSyncTable = makeSyncTable;
    function makeSyncTableLegacy(name, schema, formula, connectionRequirement, dynamicOptions = {}) {
      var _a;
      if (!((_a = schema.identity) === null || _a === void 0 ? void 0 : _a.name)) {
        throw new Error("Legacy sync tables must specify identity.name");
      }
      if (schema.__packId) {
        throw new Error("Do not use the __packId field, it is only for internal Coda use.");
      }
      return makeSyncTable({
        name,
        identityName: schema.identity.name,
        schema,
        formula,
        connectionRequirement,
        dynamicOptions
      });
    }
    __name(makeSyncTableLegacy, "makeSyncTableLegacy");
    exports2.makeSyncTableLegacy = makeSyncTableLegacy;
    function makeDynamicSyncTable({ name, description, getName: getNameDef, getSchema: getSchemaDef, identityName, getDisplayUrl: getDisplayUrlDef, formula, listDynamicUrls: listDynamicUrlsDef, searchDynamicUrls: searchDynamicUrlsDef, entityName, connectionRequirement, defaultAddDynamicColumns, placeholderSchema: placeholderSchemaInput, propertyOptions }) {
      const placeholderSchema = placeholderSchemaInput || // default placeholder only shows a column of id, which will be replaced later by the dynamic schema.
      (0, schema_3.makeObjectSchema)({
        type: schema_2.ValueType.Object,
        idProperty: "id",
        displayProperty: "id",
        identity: { name: identityName },
        properties: {
          id: { type: schema_2.ValueType.String }
        }
      });
      const getName = wrapMetadataFunction(getNameDef);
      const getSchema = wrapMetadataFunction(getSchemaDef);
      const getDisplayUrl = wrapMetadataFunction(getDisplayUrlDef);
      const listDynamicUrls = wrapMetadataFunction(listDynamicUrlsDef);
      const searchDynamicUrls = wrapMetadataFunction(searchDynamicUrlsDef);
      const table = makeSyncTable({
        name,
        description,
        identityName,
        schema: placeholderSchema,
        formula,
        connectionRequirement,
        dynamicOptions: { getSchema, entityName, defaultAddDynamicColumns, propertyOptions }
      });
      return {
        ...table,
        isDynamic: true,
        getDisplayUrl: maybeRewriteConnectionForFormula(getDisplayUrl, connectionRequirement),
        listDynamicUrls: maybeRewriteConnectionForFormula(listDynamicUrls, connectionRequirement),
        searchDynamicUrls: maybeRewriteConnectionForFormula(searchDynamicUrls, connectionRequirement),
        getName: maybeRewriteConnectionForFormula(getName, connectionRequirement)
      };
    }
    __name(makeDynamicSyncTable, "makeDynamicSyncTable");
    exports2.makeDynamicSyncTable = makeDynamicSyncTable;
    function makeTranslateObjectFormula({ response, ...definition }) {
      const { request, ...rest } = definition;
      const { parameters } = rest;
      response.schema = response.schema ? (0, schema_5.normalizeSchema)(response.schema) : void 0;
      const { onError } = response;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request, parameters);
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).catch((err) => {
          onError === null || onError === void 0 ? void 0 : onError(err);
          throw err;
        }).then(responseHandler);
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.object,
        schema: response.schema
      });
    }
    __name(makeTranslateObjectFormula, "makeTranslateObjectFormula");
    exports2.makeTranslateObjectFormula = makeTranslateObjectFormula;
    function makeEmptyFormula(definition) {
      const { request, ...rest } = definition;
      const { parameters } = rest;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request, parameters);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).then(() => "");
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.string
      });
    }
    __name(makeEmptyFormula, "makeEmptyFormula");
    exports2.makeEmptyFormula = makeEmptyFormula;
    function maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement) {
      if (!namedPropertyOptions) {
        return namedPropertyOptions;
      }
      const result = {};
      for (const name of Object.keys(namedPropertyOptions)) {
        result[name] = maybeRewriteConnectionForFormula(namedPropertyOptions[name], connectionRequirement);
      }
      return result;
    }
    __name(maybeRewriteConnectionForNamedPropertyOptions, "maybeRewriteConnectionForNamedPropertyOptions");
    exports2.maybeRewriteConnectionForNamedPropertyOptions = maybeRewriteConnectionForNamedPropertyOptions;
    function maybeRewriteConnectionForFormula(formula, connectionRequirement) {
      var _a;
      if (formula && connectionRequirement) {
        return {
          ...formula,
          parameters: formula.parameters.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          varargParameters: (_a = formula.varargParameters) === null || _a === void 0 ? void 0 : _a.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          connectionRequirement
        };
      }
      return formula;
    }
    __name(maybeRewriteConnectionForFormula, "maybeRewriteConnectionForFormula");
    exports2.maybeRewriteConnectionForFormula = maybeRewriteConnectionForFormula;
    function listPropertiesWithOptionsFunctions(schema) {
      const result = [];
      for (const propertyName of Object.keys(schema.properties)) {
        const propertySchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        if (!propertySchema || !("options" in propertySchema)) {
          continue;
        }
        const { options } = propertySchema;
        if (!options) {
          continue;
        }
        if (typeof options !== "function") {
          continue;
        }
        result.push(propertyName);
      }
      return result;
    }
    __name(listPropertiesWithOptionsFunctions, "listPropertiesWithOptionsFunctions");
    function moveJsPropertyOptionsFunctionsToFormulas({
      inputSchema,
      // DO NOT MUTATE inputSchema!
      schema,
      identityName
    }) {
      const namedPropertyOptions = {};
      const propertiesWithOptionsFunctions = listPropertiesWithOptionsFunctions(inputSchema);
      if (!propertiesWithOptionsFunctions.length) {
        return void 0;
      }
      for (const propertyName of propertiesWithOptionsFunctions) {
        const inputSchemaWithoutArray = (0, schema_4.maybeUnwrapArraySchema)(inputSchema.properties[propertyName]);
        const outputSchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(inputSchemaWithoutArray), `Property "${propertyName}" must have codaType of ValueHintType.SelectList or ValueHintType.Reference to configure property options`);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(outputSchema), `Property "${propertyName}" lost codaType on deep copy?...`);
        outputSchema.options = propertyName;
        namedPropertyOptions[propertyName] = makePropertyOptionsFormula({
          execute: inputSchemaWithoutArray.options,
          schema: schema.properties[propertyName],
          name: `${identityName}.${propertyName}.Options`
        });
      }
      return namedPropertyOptions;
    }
    __name(moveJsPropertyOptionsFunctionsToFormulas, "moveJsPropertyOptionsFunctionsToFormulas");
  }
});

// node_modules/@codahq/packs-sdk/dist/builder.js
var require_builder = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/builder.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PackDefinitionBuilder = exports2.newPack = void 0;
    var types_1 = require_types();
    var api_types_1 = require_api_types();
    var api_1 = require_api();
    var api_2 = require_api();
    var api_3 = require_api();
    var api_4 = require_api();
    var api_5 = require_api();
    var api_6 = require_api();
    var migration_1 = require_migration();
    var api_7 = require_api();
    function newPack2(definition) {
      return new PackDefinitionBuilder(definition);
    }
    __name(newPack2, "newPack");
    exports2.newPack = newPack2;
    var _PackDefinitionBuilder = class _PackDefinitionBuilder {
      /**
       * Constructs a {@link PackDefinitionBuilder}. However, `coda.newPack()` should be used instead
       * rather than constructing a builder directly.
       */
      constructor(definition) {
        const { formulas, formats, syncTables, networkDomains, defaultAuthentication, systemConnectionAuthentication, version, formulaNamespace } = definition || {};
        this.formulas = formulas || [];
        this.formats = formats || [];
        this.syncTables = syncTables || [];
        this.networkDomains = networkDomains || [];
        this.defaultAuthentication = defaultAuthentication;
        this.systemConnectionAuthentication = systemConnectionAuthentication;
        this.version = version;
        this.formulaNamespace = formulaNamespace || "Deprecated";
      }
      /**
       * Adds a formula definition to this pack.
       *
       * In the web editor, the `/Formula` shortcut will insert a snippet of a skeleton formula.
       *
       * @example
       * ```
       * pack.addFormula({
       *   resultType: ValueType.String,
       *    name: 'MyFormula',
       *    description: 'My description.',
       *    parameters: [
       *      makeParameter({
       *        type: ParameterType.String,
       *        name: 'myParam',
       *        description: 'My param description.',
       *      }),
       *    ],
       *    execute: async ([param]) => {
       *      return `Hello ${param}`;
       *    },
       * });
       * ```
       */
      addFormula(definition) {
        const formula = (0, api_3.makeFormula)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.formulas.push(formula);
        return this;
      }
      /**
       * Adds a sync table definition to this pack.
       *
       * In the web editor, the `/SyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addSyncTable({
       *   name: 'MySyncTable',
       *   identityName: 'EntityName',
       *   schema: coda.makeObjectSchema({
       *     ...
       *   }),
       *   formula: {
       *     ...
       *   },
       * });
       * ```
       */
      addSyncTable(definition) {
        const connectionRequirementToUse = definition.connectionRequirement || this._defaultConnectionRequirement;
        const syncTable = (0, api_4.makeSyncTable)({
          ...definition,
          connectionRequirement: connectionRequirementToUse
        });
        this.syncTables.push(syncTable);
        return this;
      }
      /**
       * Adds a dynamic sync table definition to this pack.
       *
       * In the web editor, the `/DynamicSyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addDynamicSyncTable({
       *   name: "MySyncTable",
       *   getName: async funciton (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.name;
       *   },
       *   getName: async function (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.browserLink;
       *   },
       *   ...
       * });
       * ```
       */
      addDynamicSyncTable(definition) {
        const dynamicSyncTable = (0, api_2.makeDynamicSyncTable)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.syncTables.push(dynamicSyncTable);
        return this;
      }
      /**
       * Adds a column format definition to this pack.
       *
       * In the web editor, the `/ColumnFormat` shortcut will insert a snippet of a skeleton format.
       *
       * @example
       * ```
       * pack.addColumnFormat({
       *   name: 'MyColumn',
       *   formulaName: 'MyFormula',
       * });
       * ```
       */
      addColumnFormat(format) {
        this.formats.push(format);
        return this;
      }
      _wrapAuthenticationFunctions(authentication2) {
        const { getConnectionName: getConnectionNameDef, getConnectionUserId: getConnectionUserIdDef, postSetup: postSetupDef, ...rest } = authentication2;
        const getConnectionName = (0, api_7.wrapMetadataFunction)(getConnectionNameDef);
        const getConnectionUserId = (0, api_7.wrapMetadataFunction)(getConnectionUserIdDef);
        const postSetup = postSetupDef === null || postSetupDef === void 0 ? void 0 : postSetupDef.map((step) => {
          const getOptions = (0, api_7.wrapMetadataFunction)((0, migration_1.setEndpointDefHelper)(step).getOptions);
          const getOptionsFormula = (0, api_7.wrapMetadataFunction)(step.getOptionsFormula);
          return { ...step, getOptions, getOptionsFormula };
        });
        return { ...rest, getConnectionName, getConnectionUserId, postSetup };
      }
      /**
       * Sets this pack to use authentication for individual users, using the
       * authentication method is the given definition.
       *
       * Each user will need to register an account in order to use this pack.
       *
       * In the web editor, the `/UserAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * By default, this will set a default connection (account) requirement, making a user account
       * required to invoke all formulas in this pack unless you specify differently on a particular
       * formula. To change the default, you can pass a `defaultConnectionRequirement` option into
       * this method.
       *
       * @example
       * ```
       * pack.setUserAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setUserAuthentication(authDef) {
        const { defaultConnectionRequirement = api_types_1.ConnectionRequirement.Required, ...authentication2 } = authDef;
        if (authentication2.type === types_1.AuthenticationType.None || authentication2.type === types_1.AuthenticationType.Various) {
          this.defaultAuthentication = authentication2;
        } else {
          this.defaultAuthentication = this._wrapAuthenticationFunctions(authentication2);
        }
        if (authentication2.type !== types_1.AuthenticationType.None) {
          this._setDefaultConnectionRequirement(defaultConnectionRequirement);
        }
        return this;
      }
      /**
       * Sets this pack to use authentication provided by you as the maker of this pack.
       *
       * You will need to register credentials to use with this pack. When users use the
       * pack, their requests will be authenticated with those system credentials, they need
       * not register their own account.
       *
       * In the web editor, the `/SystemAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * @example
       * ```
       * pack.setSystemAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setSystemAuthentication(systemAuthentication) {
        this.systemConnectionAuthentication = this._wrapAuthenticationFunctions(systemAuthentication);
        return this;
      }
      /**
       * TODO(patrick): Unhide this
       * @hidden
       */
      addAdminAuthentication(adminAuth) {
        if (!this.adminAuthentications) {
          this.adminAuthentications = [];
        }
        this.adminAuthentications.push({
          ...adminAuth,
          authentication: this._wrapAuthenticationFunctions(adminAuth.authentication)
        });
        return this;
      }
      /**
       * Adds the domain that this pack makes HTTP requests to.
       * For example, if your pack makes HTTP requests to "api.example.com",
       * use "example.com" as your network domain.
       *
       * If your pack make HTTP requests, it must declare a network domain,
       * for security purposes. Coda enforces that your pack cannot make requests to
       * any undeclared domains.
       *
       * You are allowed one network domain per pack by default. If your pack needs
       * to connect to multiple domains, contact Coda Support for approval.
       *
       * @example
       * ```
       * pack.addNetworkDomain('example.com');
       * ```
       */
      addNetworkDomain(...domain) {
        this.networkDomains.push(...domain);
        return this;
      }
      /**
       * Sets the semantic version of this pack version, e.g. `'1.2.3'`.
       *
       * This is optional, and you only need to provide a version if you are manually doing
       * semantic versioning, or using the CLI. If using the web editor, you can omit this
       * and the web editor will automatically provide an appropriate semantic version
       * each time you build a version.
       *
       * @example
       * ```
       * pack.setVersion('1.2.3');
       * ```
       */
      setVersion(version) {
        this.version = version;
        return this;
      }
      _setDefaultConnectionRequirement(connectionRequirement) {
        this._defaultConnectionRequirement = connectionRequirement;
        this.formulas = this.formulas.map((formula) => {
          return formula.connectionRequirement ? formula : (0, api_5.maybeRewriteConnectionForFormula)(formula, connectionRequirement);
        });
        this.syncTables = this.syncTables.map((syncTable) => {
          if (syncTable.getter.connectionRequirement) {
            return syncTable;
          } else if ((0, api_1.isDynamicSyncTable)(syncTable)) {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              // These 4 are metadata formulas, so they use ConnectionRequirement.Required
              // by default if you don't specify a connection requirement (a legacy behavior
              // that is confusing and perhaps undesirable now that we have better builders).
              // We don't know if the maker set Required explicitly or if was just the default,
              // so we don't know if we should overwrite the connection requirement. For lack
              // of a better option, we'll override it here regardless. This ensure that these
              // dynamic sync table metadata formulas have the same connetion requirement as the
              // sync table itself, which seems desirable basically 100% of the time and should
              // always work, but it does give rise to confusing behavior that calling
              // setDefaultConnectionRequirement() can wipe away an explicit connection
              // requirement override set on one of these 4 metadata formulas.
              getName: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getName, connectionRequirement),
              getDisplayUrl: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getDisplayUrl, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              listDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.listDynamicUrls, connectionRequirement),
              searchDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.searchDynamicUrls, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          } else {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          }
        });
        return this;
      }
    };
    __name(_PackDefinitionBuilder, "PackDefinitionBuilder");
    var PackDefinitionBuilder = _PackDefinitionBuilder;
    exports2.PackDefinitionBuilder = PackDefinitionBuilder;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/schema.js
var require_schema2 = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getEffectivePropertyKeysFromSchema = void 0;
    var schema_1 = require_schema();
    function getEffectivePropertyKeysFromSchema(schema) {
      if (schema.type === schema_1.ValueType.Array) {
        schema = schema.items;
      }
      if (schema.type !== schema_1.ValueType.Object) {
        return;
      }
      return [...new Set(Object.entries(schema.properties).map(([key, property]) => property.fromKey || key))];
    }
    __name(getEffectivePropertyKeysFromSchema, "getEffectivePropertyKeysFromSchema");
    exports2.getEffectivePropertyKeysFromSchema = getEffectivePropertyKeysFromSchema;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/svg.js
var require_svg = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/svg.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SvgConstants = void 0;
    var SvgConstants;
    (function(SvgConstants2) {
      SvgConstants2.DarkModeFragmentId = "DarkMode";
      SvgConstants2.DataUrlPrefix = "data:image/svg+xml;base64,";
      SvgConstants2.DataUrlPrefixWithDarkModeSupport = "data:image/svg+xml;supportsDarkMode=1;base64,";
    })(SvgConstants || (exports2.SvgConstants = SvgConstants = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/index.js
var require_dist = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.makeObjectSchema = exports2.makeAttributionNode = exports2.generateSchema = exports2.ValueType = exports2.ValueHintType = exports2.ScaleIconSet = exports2.PropertyLabelValueTemplate = exports2.LinkDisplayType = exports2.IndexingStrategy = exports2.ImageOutline = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.EmailDisplayType = exports2.DurationUnit = exports2.CurrencyFormat = exports2.AttributionNodeType = exports2.ensureUnreachable = exports2.ensureNonEmptyString = exports2.ensureExists = exports2.assertCondition = exports2.SvgConstants = exports2.getEffectivePropertyKeysFromSchema = exports2.withQueryParams = exports2.joinUrl = exports2.getQueryParams = exports2.simpleAutocomplete = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.makeParameter = exports2.makeTranslateObjectFormula = exports2.makeSyncTable = exports2.makeFormula = exports2.makeEmptyFormula = exports2.makeDynamicSyncTable = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.UserVisibleError = exports2.Type = exports2.MissingScopesError = exports2.StatusCodeError = exports2.PrecannedDateRange = exports2.ParameterType = exports2.NetworkConnection = exports2.UpdateOutcome = exports2.ConnectionRequirement = exports2.OptionsType = exports2.PackDefinitionBuilder = exports2.newPack = exports2.PostSetupType = exports2.AuthenticationType = void 0;
    exports2.TokenExchangeCredentialsLocation = exports2.ValidFetchMethods = exports2.withIdentity = exports2.makeSchema = exports2.makeReferenceSchemaFromObjectSchema = void 0;
    var types_1 = require_types();
    Object.defineProperty(exports2, "AuthenticationType", { enumerable: true, get: function() {
      return types_1.AuthenticationType;
    } });
    var types_2 = require_types();
    Object.defineProperty(exports2, "PostSetupType", { enumerable: true, get: function() {
      return types_2.PostSetupType;
    } });
    var builder_1 = require_builder();
    Object.defineProperty(exports2, "newPack", { enumerable: true, get: function() {
      return builder_1.newPack;
    } });
    var builder_2 = require_builder();
    Object.defineProperty(exports2, "PackDefinitionBuilder", { enumerable: true, get: function() {
      return builder_2.PackDefinitionBuilder;
    } });
    var api_types_1 = require_api_types();
    Object.defineProperty(exports2, "OptionsType", { enumerable: true, get: function() {
      return api_types_1.OptionsType;
    } });
    var api_types_2 = require_api_types();
    Object.defineProperty(exports2, "ConnectionRequirement", { enumerable: true, get: function() {
      return api_types_2.ConnectionRequirement;
    } });
    var api_1 = require_api();
    Object.defineProperty(exports2, "UpdateOutcome", { enumerable: true, get: function() {
      return api_1.UpdateOutcome;
    } });
    var api_types_3 = require_api_types();
    Object.defineProperty(exports2, "NetworkConnection", { enumerable: true, get: function() {
      return api_types_3.NetworkConnection;
    } });
    var api_types_4 = require_api_types();
    Object.defineProperty(exports2, "ParameterType", { enumerable: true, get: function() {
      return api_types_4.ParameterType;
    } });
    var api_types_5 = require_api_types();
    Object.defineProperty(exports2, "PrecannedDateRange", { enumerable: true, get: function() {
      return api_types_5.PrecannedDateRange;
    } });
    var api_2 = require_api();
    Object.defineProperty(exports2, "StatusCodeError", { enumerable: true, get: function() {
      return api_2.StatusCodeError;
    } });
    var api_3 = require_api();
    Object.defineProperty(exports2, "MissingScopesError", { enumerable: true, get: function() {
      return api_3.MissingScopesError;
    } });
    var api_types_6 = require_api_types();
    Object.defineProperty(exports2, "Type", { enumerable: true, get: function() {
      return api_types_6.Type;
    } });
    var api_4 = require_api();
    Object.defineProperty(exports2, "UserVisibleError", { enumerable: true, get: function() {
      return api_4.UserVisibleError;
    } });
    var api_5 = require_api();
    Object.defineProperty(exports2, "makeMetadataFormula", { enumerable: true, get: function() {
      return api_5.makeMetadataFormula;
    } });
    var api_6 = require_api();
    Object.defineProperty(exports2, "makePropertyOptionsFormula", { enumerable: true, get: function() {
      return api_6.makePropertyOptionsFormula;
    } });
    var api_7 = require_api();
    Object.defineProperty(exports2, "makeDynamicSyncTable", { enumerable: true, get: function() {
      return api_7.makeDynamicSyncTable;
    } });
    var api_8 = require_api();
    Object.defineProperty(exports2, "makeEmptyFormula", { enumerable: true, get: function() {
      return api_8.makeEmptyFormula;
    } });
    var api_9 = require_api();
    Object.defineProperty(exports2, "makeFormula", { enumerable: true, get: function() {
      return api_9.makeFormula;
    } });
    var api_10 = require_api();
    Object.defineProperty(exports2, "makeSyncTable", { enumerable: true, get: function() {
      return api_10.makeSyncTable;
    } });
    var api_11 = require_api();
    Object.defineProperty(exports2, "makeTranslateObjectFormula", { enumerable: true, get: function() {
      return api_11.makeTranslateObjectFormula;
    } });
    var api_12 = require_api();
    Object.defineProperty(exports2, "makeParameter", { enumerable: true, get: function() {
      return api_12.makeParameter;
    } });
    var api_13 = require_api();
    Object.defineProperty(exports2, "autocompleteSearchObjects", { enumerable: true, get: function() {
      return api_13.autocompleteSearchObjects;
    } });
    var api_14 = require_api();
    Object.defineProperty(exports2, "makeSimpleAutocompleteMetadataFormula", { enumerable: true, get: function() {
      return api_14.makeSimpleAutocompleteMetadataFormula;
    } });
    var api_15 = require_api();
    Object.defineProperty(exports2, "simpleAutocomplete", { enumerable: true, get: function() {
      return api_15.simpleAutocomplete;
    } });
    var url_1 = require_url();
    Object.defineProperty(exports2, "getQueryParams", { enumerable: true, get: function() {
      return url_1.getQueryParams;
    } });
    var url_2 = require_url();
    Object.defineProperty(exports2, "joinUrl", { enumerable: true, get: function() {
      return url_2.join;
    } });
    var url_3 = require_url();
    Object.defineProperty(exports2, "withQueryParams", { enumerable: true, get: function() {
      return url_3.withQueryParams;
    } });
    var schema_1 = require_schema2();
    Object.defineProperty(exports2, "getEffectivePropertyKeysFromSchema", { enumerable: true, get: function() {
      return schema_1.getEffectivePropertyKeysFromSchema;
    } });
    var svg_1 = require_svg();
    Object.defineProperty(exports2, "SvgConstants", { enumerable: true, get: function() {
      return svg_1.SvgConstants;
    } });
    var ensure_1 = require_ensure();
    Object.defineProperty(exports2, "assertCondition", { enumerable: true, get: function() {
      return ensure_1.assertCondition;
    } });
    var ensure_2 = require_ensure();
    Object.defineProperty(exports2, "ensureExists", { enumerable: true, get: function() {
      return ensure_2.ensureExists;
    } });
    var ensure_3 = require_ensure();
    Object.defineProperty(exports2, "ensureNonEmptyString", { enumerable: true, get: function() {
      return ensure_3.ensureNonEmptyString;
    } });
    var ensure_4 = require_ensure();
    Object.defineProperty(exports2, "ensureUnreachable", { enumerable: true, get: function() {
      return ensure_4.ensureUnreachable;
    } });
    var schema_2 = require_schema();
    Object.defineProperty(exports2, "AttributionNodeType", { enumerable: true, get: function() {
      return schema_2.AttributionNodeType;
    } });
    var schema_3 = require_schema();
    Object.defineProperty(exports2, "CurrencyFormat", { enumerable: true, get: function() {
      return schema_3.CurrencyFormat;
    } });
    var schema_4 = require_schema();
    Object.defineProperty(exports2, "DurationUnit", { enumerable: true, get: function() {
      return schema_4.DurationUnit;
    } });
    var schema_5 = require_schema();
    Object.defineProperty(exports2, "EmailDisplayType", { enumerable: true, get: function() {
      return schema_5.EmailDisplayType;
    } });
    var schema_6 = require_schema();
    Object.defineProperty(exports2, "ImageCornerStyle", { enumerable: true, get: function() {
      return schema_6.ImageCornerStyle;
    } });
    var schema_7 = require_schema();
    Object.defineProperty(exports2, "ImageShapeStyle", { enumerable: true, get: function() {
      return schema_7.ImageShapeStyle;
    } });
    var schema_8 = require_schema();
    Object.defineProperty(exports2, "ImageOutline", { enumerable: true, get: function() {
      return schema_8.ImageOutline;
    } });
    var schema_9 = require_schema();
    Object.defineProperty(exports2, "IndexingStrategy", { enumerable: true, get: function() {
      return schema_9.IndexingStrategy;
    } });
    var schema_10 = require_schema();
    Object.defineProperty(exports2, "LinkDisplayType", { enumerable: true, get: function() {
      return schema_10.LinkDisplayType;
    } });
    var schema_11 = require_schema();
    Object.defineProperty(exports2, "PropertyLabelValueTemplate", { enumerable: true, get: function() {
      return schema_11.PropertyLabelValueTemplate;
    } });
    var schema_12 = require_schema();
    Object.defineProperty(exports2, "ScaleIconSet", { enumerable: true, get: function() {
      return schema_12.ScaleIconSet;
    } });
    var schema_13 = require_schema();
    Object.defineProperty(exports2, "ValueHintType", { enumerable: true, get: function() {
      return schema_13.ValueHintType;
    } });
    var schema_14 = require_schema();
    Object.defineProperty(exports2, "ValueType", { enumerable: true, get: function() {
      return schema_14.ValueType;
    } });
    var schema_15 = require_schema();
    Object.defineProperty(exports2, "generateSchema", { enumerable: true, get: function() {
      return schema_15.generateSchema;
    } });
    var schema_16 = require_schema();
    Object.defineProperty(exports2, "makeAttributionNode", { enumerable: true, get: function() {
      return schema_16.makeAttributionNode;
    } });
    var schema_17 = require_schema();
    Object.defineProperty(exports2, "makeObjectSchema", { enumerable: true, get: function() {
      return schema_17.makeObjectSchema;
    } });
    var schema_18 = require_schema();
    Object.defineProperty(exports2, "makeReferenceSchemaFromObjectSchema", { enumerable: true, get: function() {
      return schema_18.makeReferenceSchemaFromObjectSchema;
    } });
    var schema_19 = require_schema();
    Object.defineProperty(exports2, "makeSchema", { enumerable: true, get: function() {
      return schema_19.makeSchema;
    } });
    var schema_20 = require_schema();
    Object.defineProperty(exports2, "withIdentity", { enumerable: true, get: function() {
      return schema_20.withIdentity;
    } });
    var api_types_7 = require_api_types();
    Object.defineProperty(exports2, "ValidFetchMethods", { enumerable: true, get: function() {
      return api_types_7.ValidFetchMethods;
    } });
    var types_3 = require_types();
    Object.defineProperty(exports2, "TokenExchangeCredentialsLocation", { enumerable: true, get: function() {
      return types_3.TokenExchangeCredentialsLocation;
    } });
  }
});

// src/pack.ts
var pack_exports = {};
__export(pack_exports, {
  pack: () => pack
});
module.exports = __toCommonJS(pack_exports);
init_crypto_shim();
var coda7 = __toESM(require_dist());

// src/auth/authentication.ts
init_crypto_shim();
var coda = __toESM(require_dist());
var authentication = {
  type: coda.AuthenticationType.None
};

// src/cards/ParcelCard.ts
init_crypto_shim();
var coda2 = __toESM(require_dist());
var ParcelCardSchema = coda2.makeObjectSchema({
  properties: {
    parcelId: { type: coda2.ValueType.String, description: "Parcel identifier" },
    address: { type: coda2.ValueType.String, description: "Property address" },
    owner: { type: coda2.ValueType.String, description: "Property owner" },
    landUse: { type: coda2.ValueType.String, description: "Land use designation" },
    zoning: { type: coda2.ValueType.String, description: "Zoning classification" },
    acreage: {
      type: coda2.ValueType.Number,
      description: "Property size in acres",
      precision: 2
    },
    value: {
      type: coda2.ValueType.Number,
      description: "Assessed value",
      codaType: coda2.ValueHintType.Currency
    },
    mapUrl: {
      type: coda2.ValueType.String,
      description: "Link to parcel on map",
      codaType: coda2.ValueHintType.Url
    },
    lastUpdated: {
      type: coda2.ValueType.String,
      description: "Last update date",
      codaType: coda2.ValueHintType.DateTime
    }
  },
  displayProperty: "address",
  featuredProperties: ["parcelId", "owner", "value", "mapUrl"],
  identity: {
    name: "Parcel"
  }
});
var formulaDef = {
  name: "ParcelCard",
  description: "Get detailed information about a parcel",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "parcelId",
      description: "The parcel identifier"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "provider",
      description: "The GIS service provider",
      autocomplete: async function(context, search) {
        const providers = await context.fetcher.fetch({
          method: "GET",
          url: "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services?f=pjson"
        });
        return coda2.autocompleteSearchObjects(
          search,
          providers.body.services,
          "name",
          "url"
        );
      }
    })
  ],
  resultType: coda2.ValueType.Object,
  schema: ParcelCardSchema,
  execute: async function([parcelId, provider], context) {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda2.withQueryParams(`${provider}/query`, {
        f: "json",
        where: `PIN='${parcelId}'`,
        outFields: "*"
      })
    });
    const parcel = response.body.features[0]?.attributes;
    if (!parcel) {
      throw new coda2.UserVisibleError(`Parcel ${parcelId} not found`);
    }
    return {
      parcelId: parcel.PIN || parcelId,
      address: parcel.SITUS || parcel.ADDRESS || "No address available",
      owner: parcel.OWNER || "Unknown owner",
      landUse: parcel.LANDUSE || parcel.LAND_USE || "Unknown",
      zoning: parcel.ZONING || "Unknown",
      acreage: parcel.ACRES || parcel.ACREAGE || 0,
      value: parcel.VALUE || parcel.TOTAL_VALUE || 0,
      mapUrl: `${provider}/map?parcel=${parcelId}`,
      lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
};
var ParcelCard = coda2.makeFormula(formulaDef);

// src/syncTables/GisRestServicesAggregator.ts
init_crypto_shim();
var coda4 = __toESM(require_dist());

// src/helpers.ts
init_crypto_shim();
var coda3 = __toESM(require_dist());
function makeStringSchema(options = {}) {
  return {
    type: coda3.ValueType.String,
    ...options
  };
}
__name(makeStringSchema, "makeStringSchema");
function makeNumberSchema(options = {}) {
  return {
    type: coda3.ValueType.Number,
    codaType: void 0,
    ...options
  };
}
__name(makeNumberSchema, "makeNumberSchema");
function makeObjectSchema2(options) {
  return {
    type: coda3.ValueType.Object,
    ...options
  };
}
__name(makeObjectSchema2, "makeObjectSchema");

// src/syncTables/GisRestServicesAggregator.ts
var AggregatedServicesSchema = makeObjectSchema2({
  properties: {
    name: makeStringSchema({
      description: "Name of the service"
    }),
    type: makeStringSchema({
      description: "Type of service (FeatureServer, MapServer, etc)"
    }),
    url: makeStringSchema({
      description: "URL of the service",
      codaType: coda4.ValueHintType.Url
    }),
    parentUrl: makeStringSchema({
      description: "URL of the parent service",
      codaType: coda4.ValueHintType.Url
    }),
    parentName: makeStringSchema({
      description: "Name of the parent service"
    }),
    depth: makeNumberSchema({
      description: "Depth in the service hierarchy (0 = root)"
    }),
    path: makeStringSchema({
      description: "Full path in the service hierarchy"
    }),
    hasChildren: makeStringSchema({
      description: "Whether this service has child services or layers"
    }),
    serviceType: makeStringSchema({
      description: "Type of service (Directory, Service, Layer)"
    }),
    itemCount: makeNumberSchema({
      description: "Number of child items"
    }),
    metadata: makeObjectSchema2({
      properties: {
        description: makeStringSchema({
          description: "Service description"
        }),
        copyrightText: makeStringSchema({
          description: "Copyright information"
        }),
        capabilities: makeStringSchema({
          description: "Service capabilities"
        }),
        version: makeNumberSchema({
          description: "Service version"
        }),
        lastUpdated: makeStringSchema({
          description: "Last update timestamp",
          codaType: coda4.ValueHintType.DateTime
        })
      },
      displayProperty: "description"
    })
  },
  displayProperty: "name",
  idProperty: "url",
  featuredProperties: ["name", "type", "parentName", "depth", "serviceType"]
});
var GisRestServicesAggregatorTable = {
  name: "AllGisServices",
  description: "Hierarchical view of all GIS services",
  identityName: "AllGisServices",
  schema: AggregatedServicesSchema,
  formula: {
    name: "SyncAllServices",
    description: "Syncs all available GIS services",
    parameters: [],
    execute: async function([], context) {
      const allServices = [];
      const MAX_CONCURRENT = 10;
      const MAX_DEPTH = 2;
      const CHUNK_SIZE = 25;
      const serviceInfoCache = /* @__PURE__ */ new Map();
      async function fetchServiceInfo(url) {
        if (serviceInfoCache.has(url)) {
          return serviceInfoCache.get(url);
        }
        const response = await context.fetcher.fetch({
          method: "GET",
          url: coda4.withQueryParams(url, { f: "json" })
        });
        serviceInfoCache.set(url, response.body);
        return response.body;
      }
      __name(fetchServiceInfo, "fetchServiceInfo");
      async function processServices(services, parentUrl = null, depth = 0) {
        if (depth > MAX_DEPTH)
          return [];
        const results = await Promise.all(
          services.map(async (service) => {
            try {
              const serviceInfo = await fetchServiceInfo(service.url);
              const results2 = [];
              results2.push({
                name: service.name,
                type: service.type,
                url: service.url,
                parentUrl,
                parentName: parentUrl ? (await fetchServiceInfo(parentUrl)).name : "Root",
                depth,
                path: parentUrl ? `${(await fetchServiceInfo(parentUrl)).name} / ${service.name}` : service.name,
                hasChildren: !!(serviceInfo.services || serviceInfo.layers),
                serviceType: getServiceType(serviceInfo),
                itemCount: (serviceInfo.services?.length || 0) + (serviceInfo.layers?.length || 0),
                metadata: {
                  description: serviceInfo.serviceDescription || serviceInfo.description,
                  copyrightText: serviceInfo.copyrightText,
                  capabilities: serviceInfo.capabilities,
                  version: serviceInfo.currentVersion,
                  lastUpdated: serviceInfo.currentVersion ? (/* @__PURE__ */ new Date()).toISOString() : void 0
                }
              });
              if (depth < MAX_DEPTH) {
                if (serviceInfo.services) {
                  const childServices = await processServices(serviceInfo.services, service.url, depth + 1);
                  results2.push(...childServices);
                }
                if (serviceInfo.layers) {
                  results2.push(...serviceInfo.layers.map((layer) => ({
                    name: layer.name,
                    type: "Layer",
                    url: `${service.url}/${layer.id}`,
                    parentUrl: service.url,
                    parentName: service.name,
                    depth: depth + 1,
                    path: `${service.name} / ${layer.name}`,
                    hasChildren: false,
                    serviceType: "Feature Layer",
                    itemCount: 0,
                    metadata: {
                      description: layer.description,
                      capabilities: layer.capabilities,
                      version: serviceInfo.currentVersion,
                      lastUpdated: serviceInfo.currentVersion ? (/* @__PURE__ */ new Date()).toISOString() : void 0
                    }
                  })));
                }
              }
              return results2;
            } catch (error) {
              console.error(`Error processing service ${service.url}:`, error);
              return [];
            }
          })
        );
        return results.flat();
      }
      __name(processServices, "processServices");
      try {
        console.log("Starting service crawl...");
        const rootUrl = "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services";
        const rootInfo = await fetchServiceInfo(rootUrl);
        if (!rootInfo.services) {
          throw new coda4.UserVisibleError("No services found at root URL");
        }
        const allServices2 = await processServices([{
          name: "Root",
          type: "Directory",
          url: rootUrl
        }], null, 0);
        console.log(`Completed crawl, found ${allServices2.length} services`);
        return {
          result: allServices2
        };
      } catch (error) {
        if (error instanceof Error) {
          throw new coda4.UserVisibleError(
            `Failed to fetch services: ${error.message}
Try checking the service endpoints manually`
          );
        }
        throw error;
      }
    }
  }
};
function getServiceType(serviceInfo) {
  if (serviceInfo.services)
    return "Directory";
  if (serviceInfo.layers)
    return "Service";
  if (serviceInfo.type === "Feature Layer")
    return "Layer";
  return "Unknown";
}
__name(getServiceType, "getServiceType");

// src/syncTables/GisRestServicesDirectory.ts
init_crypto_shim();
var coda6 = __toESM(require_dist());
var import_console = __toESM(require("console"));

// src/schemas/dynamicSchemas.ts
init_crypto_shim();
var coda5 = __toESM(require_dist());
async function getServiceSchema(context, url) {
  const response = await context.fetcher.fetch({
    method: "GET",
    url: `${url}?f=pjson`
  });
  const data = response.body;
  const properties = {
    name: makeStringSchema({
      description: "Name of the service or feature"
    }),
    type: makeStringSchema({
      description: "Type of the service or feature"
    }),
    url: makeStringSchema({
      description: "URL of the service or feature",
      codaType: coda5.ValueHintType.Url
    }),
    serviceType: makeStringSchema({
      description: "Category of service (Directory, Layer, Feature, etc)"
    })
  };
  if (data.serviceDescription) {
    properties.serviceDescription = makeStringSchema({
      description: "Description of the service"
    });
  }
  if (data.currentVersion) {
    properties.version = makeNumberSchema({
      description: "Version of the service"
    });
  }
  if (data.capabilities) {
    properties.capabilities = makeStringSchema({
      description: "Available capabilities of the service"
    });
  }
  if (data.layers) {
    properties.layerId = makeStringSchema({
      description: "Unique identifier for the layer"
    });
    properties.geometryType = makeStringSchema({
      description: "Type of geometry used in the layer"
    });
    properties.description = makeStringSchema({
      description: "Layer description"
    });
    properties.copyrightText = makeStringSchema({
      description: "Copyright information"
    });
    properties.minScale = makeNumberSchema({
      description: "Minimum scale for layer visibility"
    });
    properties.maxScale = makeNumberSchema({
      description: "Maximum scale for layer visibility"
    });
    properties.defaultVisibility = makeStringSchema({
      description: "Whether the layer is visible by default"
    });
  }
  properties.metadata = makeObjectSchema2({
    properties: {
      created: makeStringSchema({
        description: "Creation date",
        codaType: coda5.ValueHintType.DateTime
      }),
      modified: makeStringSchema({
        description: "Last modified date",
        codaType: coda5.ValueHintType.DateTime
      }),
      access: makeStringSchema({
        description: "Access level"
      }),
      status: makeStringSchema({
        description: "Service status"
      })
    },
    displayProperty: "modified"
  });
  if (data.fields) {
    data.fields.forEach((field) => {
      properties[field.name] = getFieldSchema(field);
    });
  }
  if (data.spatialReference) {
    properties.spatialReference = makeObjectSchema2({
      properties: {
        wkid: makeNumberSchema({
          description: "Well-known ID of the spatial reference system"
        }),
        latestWkid: makeNumberSchema({
          description: "Latest well-known ID"
        })
      },
      displayProperty: "wkid"
    });
  }
  return makeObjectSchema2({
    properties,
    displayProperty: "name",
    idProperty: "url",
    featuredProperties: [
      "name",
      "type",
      "serviceType",
      "description",
      "version",
      ...data.fields?.map((f) => f.name) || []
    ]
  });
}
__name(getServiceSchema, "getServiceSchema");
function getFieldSchema(field) {
  const baseSchema = {
    description: field.description || field.alias || field.name
  };
  switch (field.type) {
    case "esriFieldTypeOID":
    case "esriFieldTypeInteger":
    case "esriFieldTypeSmallInteger":
      return makeNumberSchema({
        ...baseSchema
      });
    case "esriFieldTypeDouble":
    case "esriFieldTypeSingle":
      return makeNumberSchema({
        ...baseSchema
      });
    case "esriFieldTypeDate":
      return makeStringSchema({
        ...baseSchema,
        codaType: coda5.ValueHintType.DateTime
      });
    case "esriFieldTypeString":
      return makeStringSchema({
        ...baseSchema,
        codaType: field.domain?.codedValues ? coda5.ValueHintType.SelectList : void 0,
        options: field.domain?.codedValues?.map((cv) => cv.name)
      });
    case "esriFieldTypeGeometry":
      return makeStringSchema({
        ...baseSchema,
        codaType: coda5.ValueHintType.Url
      });
    default:
      return makeStringSchema(baseSchema);
  }
}
__name(getFieldSchema, "getFieldSchema");

// src/syncTables/GisRestServicesDirectory.ts
var GisRestServicesDirectorySyncTable = {
  name: "GisRestServices",
  description: "Syncs with ArcGIS REST services directories",
  identityName: "GisRestService",
  listDynamicUrls: async function(context) {
    try {
      const response = await context.fetcher.fetch({
        method: "GET",
        url: "https://services6.arcgis.com/z6WYi9VRHfgwgtyW/ArcGIS/rest/services?f=pjson"
      });
      const services = response.body.services || [];
      const dynamicUrls = services.map((service) => ({
        display: `${service.name} (${service.type})`,
        value: service.url
      }));
      dynamicUrls.sort((a, b) => a.display.localeCompare(b.display));
      return dynamicUrls;
    } catch (error) {
      import_console.default.error("Error in listDynamicUrls:", error);
      throw new coda6.UserVisibleError(
        `Failed to fetch services: ${error.message}
Please check if the service endpoints are accessible.`
      );
    }
  },
  getName: async function(context) {
    if (!context.sync?.dynamicUrl) {
      throw new coda6.UserVisibleError("No dynamic URL provided");
    }
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${context.sync.dynamicUrl}?f=pjson`
    });
    const name = response.body.name;
    if (!name) {
      const urlParts = context.sync.dynamicUrl.split("/");
      return urlParts[urlParts.length - 2] || "ArcGIS Service";
    }
    return name;
  },
  getDisplayUrl: async function(context) {
    if (!context.sync?.dynamicUrl) {
      throw new coda6.UserVisibleError("No dynamic URL provided");
    }
    return context.sync.dynamicUrl;
  },
  getSchema: async function(context) {
    if (!context.sync?.dynamicUrl) {
      throw new coda6.UserVisibleError("No dynamic URL provided");
    }
    const schema = await getServiceSchema(context, context.sync.dynamicUrl);
    return {
      ...schema,
      identity: {
        name: "GisRestService",
        packId: 36680
      }
    };
  },
  formula: {
    name: "SyncGisService",
    description: "Syncs data from an ArcGIS REST service",
    parameters: [],
    execute: async function([], context) {
      if (!context.sync?.dynamicUrl) {
        throw new coda6.UserVisibleError("No dynamic URL provided");
      }
      try {
        const baseUrl = context.sync.dynamicUrl;
        import_console.default.log(`Fetching service info from: ${baseUrl}`);
        const serviceResponse = await context.fetcher.fetch({
          method: "GET",
          url: coda6.withQueryParams(baseUrl, { f: "json" })
        });
        const serviceInfo = serviceResponse.body;
        import_console.default.log(`Service type detected: ${serviceInfo.type || "Directory"}`);
        if (serviceInfo.services) {
          import_console.default.log(`Found ${serviceInfo.services.length} services in directory`);
          return {
            result: serviceInfo.services.map((service) => ({
              name: service.name,
              type: service.type,
              url: service.url,
              serviceType: "Directory Service",
              itemCount: serviceInfo.services.length
            }))
          };
        }
        if (serviceInfo.layers) {
          import_console.default.log(`Found ${serviceInfo.layers.length} layers in feature service`);
          return {
            result: serviceInfo.layers.map((layer) => ({
              name: layer.name,
              type: "Layer",
              url: `${baseUrl}/${layer.id}`,
              id: layer.id,
              geometryType: layer.geometryType,
              description: layer.description || "No description available",
              serviceType: "Feature Service Layer",
              minScale: layer.minScale,
              maxScale: layer.maxScale,
              defaultVisibility: layer.defaultVisibility
            }))
          };
        }
        if (serviceInfo.type === "Feature Layer") {
          const queryUrl = `${baseUrl}/query`;
          import_console.default.log(`Querying features from: ${queryUrl}`);
          const countResponse = await context.fetcher.fetch({
            method: "GET",
            url: coda6.withQueryParams(queryUrl, {
              f: "json",
              returnCountOnly: true,
              where: "1=1"
            })
          });
          const totalCount = countResponse.body.count || 0;
          const maxRecords = 1e3;
          import_console.default.log(`Found ${totalCount} features (fetching in batches of ${maxRecords})`);
          const allFeatures = [];
          let batchNumber = 1;
          for (let offset = 0; offset < totalCount; offset += maxRecords) {
            import_console.default.log(`Fetching batch ${batchNumber} (offset: ${offset})`);
            const response = await context.fetcher.fetch({
              method: "GET",
              url: coda6.withQueryParams(queryUrl, {
                f: "json",
                outFields: "*",
                where: "1=1",
                returnGeometry: false,
                resultOffset: offset,
                resultRecordCount: maxRecords
              })
            });
            if (response.body.features) {
              const features = response.body.features.map((feature) => ({
                ...feature.attributes,
                url: baseUrl,
                type: "Feature",
                name: feature.attributes.NAME || feature.attributes.name || `Feature ${feature.attributes.OBJECTID}`,
                serviceType: "Feature Layer Record",
                batchNumber,
                totalFeatures: totalCount
              }));
              allFeatures.push(...features);
              import_console.default.log(`Added ${features.length} features from batch ${batchNumber}`);
            }
            batchNumber++;
          }
          import_console.default.log(`Successfully fetched all ${allFeatures.length} features`);
          return {
            result: allFeatures
          };
        }
        import_console.default.log(`Unknown service type: ${JSON.stringify(serviceInfo, null, 2)}`);
        return {
          result: [{
            name: "Unknown Service Type",
            type: "Error",
            url: baseUrl,
            serviceType: "Unknown",
            error: "Could not determine service type",
            serviceInfo: JSON.stringify(serviceInfo, null, 2)
          }]
        };
      } catch (error) {
        import_console.default.error("Error in sync execution:", error);
        if (error instanceof Error) {
          throw new coda6.UserVisibleError(
            `Failed to fetch data: ${error.message}
URL: ${context.sync.dynamicUrl}
Try accessing the URL directly in a browser with ?f=json appended`
          );
        }
        throw error;
      }
    }
  }
};

// src/pack.ts
var pack = coda7.newPack();
pack.addNetworkDomain("arcgis.com");
pack.setUserAuthentication(authentication);
pack.addDynamicSyncTable(GisRestServicesDirectorySyncTable);
pack.addSyncTable(GisRestServicesAggregatorTable);
pack.addFormula(ParcelCard);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  pack
});
/*! Bundled license information:

pascalcase/index.js:
  (*!
   * pascalcase <https://github.com/jonschlinkert/pascalcase>
   *
   * Copyright (c) 2015-present, Jon ("Schlink") Schlinkert.
   * Licensed under the MIT License.
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL21lcnNlbm5lLXR3aXN0ZXIvc3JjL21lcnNlbm5lLXR3aXN0ZXIuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvdGVzdGluZy9pbmplY3Rpb25zL2NyeXB0b19zaGltLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L3R5cGVzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2FwaV90eXBlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL2Vuc3VyZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL29iamVjdF91dGlscy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL21pZ3JhdGlvbi5qcyIsICIuLi9ub2RlX21vZHVsZXMvcGFzY2FsY2FzZS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9zY2hlbWEuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nsb25lL2Nsb25lLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdHlwZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvb2JqZWN0LWluc3BlY3QvdXRpbC5pbnNwZWN0LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9vYmplY3QtaW5zcGVjdC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lkZS1jaGFubmVsLWxpc3QvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2VzLW9iamVjdC1hdG9tcy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvZXZhbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL3JhbmdlLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvcmVmLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvc3ludGF4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdXJpLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9tYXRoLWludHJpbnNpY3MvYWJzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9tYXRoLWludHJpbnNpY3MvZmxvb3IuanMiLCAiLi4vbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9tYXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9taW4uanMiLCAiLi4vbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9wb3cuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2dvcGQvZ09QRC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZ29wZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXMtZGVmaW5lLXByb3BlcnR5L2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9oYXMtc3ltYm9scy9zaGFtcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvaGFzLXN5bWJvbHMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Z1bmN0aW9uLWJpbmQvaW1wbGVtZW50YXRpb24uanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Z1bmN0aW9uLWJpbmQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2NhbGwtYmluZC1hcHBseS1oZWxwZXJzL2Z1bmN0aW9uQ2FsbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvZnVuY3Rpb25BcHBseS5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvcmVmbGVjdEFwcGx5LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9jYWxsLWJpbmQtYXBwbHktaGVscGVycy9hY3R1YWxBcHBseS5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2R1bmRlci1wcm90by9nZXQuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2hhc293bi9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZ2V0LWludHJpbnNpYy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZGVmaW5lLWRhdGEtcHJvcGVydHkvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2hhcy1wcm9wZXJ0eS1kZXNjcmlwdG9ycy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2V0LWZ1bmN0aW9uLWxlbmd0aC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvYXBwbHlCaW5kLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9jYWxsLWJpbmQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2NhbGwtYm91bmQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NpZGUtY2hhbm5lbC1tYXAvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NpZGUtY2hhbm5lbC13ZWFrbWFwL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9zaWRlLWNoYW5uZWwvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL25vZGVfbW9kdWxlcy9xcy9saWIvZm9ybWF0cy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvbm9kZV9tb2R1bGVzL3FzL2xpYi91dGlscy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvbm9kZV9tb2R1bGVzL3FzL2xpYi9zdHJpbmdpZnkuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL25vZGVfbW9kdWxlcy9xcy9saWIvcGFyc2UuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL25vZGVfbW9kdWxlcy9xcy9saWIvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3JlcXVpcmVzLXBvcnQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3F1ZXJ5c3RyaW5naWZ5L2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy91cmwtcGFyc2UvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaGVscGVycy91cmwuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaGFuZGxlcl90ZW1wbGF0ZXMuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvYXBpLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2J1aWxkZXIuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaGVscGVycy9zY2hlbWEuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaGVscGVycy9zdmcuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvaW5kZXguanMiLCAiLi4vc3JjL3BhY2sudHMiLCAiLi4vc3JjL2F1dGgvYXV0aGVudGljYXRpb24udHMiLCAiLi4vc3JjL2NhcmRzL1BhcmNlbENhcmQudHMiLCAiLi4vc3JjL3N5bmNUYWJsZXMvR2lzUmVzdFNlcnZpY2VzQWdncmVnYXRvci50cyIsICIuLi9zcmMvaGVscGVycy50cyIsICIuLi9zcmMvc3luY1RhYmxlcy9HaXNSZXN0U2VydmljZXNEaXJlY3RvcnkudHMiLCAiLi4vc3JjL3NjaGVtYXMvZHluYW1pY1NjaGVtYXMudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIi8qXG4gIGh0dHBzOi8vZ2l0aHViLmNvbS9iYW5rc2VhbiB3cmFwcGVkIE1ha290byBNYXRzdW1vdG8gYW5kIFRha3VqaSBOaXNoaW11cmEncyBjb2RlIGluIGEgbmFtZXNwYWNlXG4gIHNvIGl0J3MgYmV0dGVyIGVuY2Fwc3VsYXRlZC4gTm93IHlvdSBjYW4gaGF2ZSBtdWx0aXBsZSByYW5kb20gbnVtYmVyIGdlbmVyYXRvcnNcbiAgYW5kIHRoZXkgd29uJ3Qgc3RvbXAgYWxsIG92ZXIgZWFjaG90aGVyJ3Mgc3RhdGUuXG5cbiAgSWYgeW91IHdhbnQgdG8gdXNlIHRoaXMgYXMgYSBzdWJzdGl0dXRlIGZvciBNYXRoLnJhbmRvbSgpLCB1c2UgdGhlIHJhbmRvbSgpXG4gIG1ldGhvZCBsaWtlIHNvOlxuXG4gIHZhciBtID0gbmV3IE1lcnNlbm5lVHdpc3RlcigpO1xuICB2YXIgcmFuZG9tTnVtYmVyID0gbS5yYW5kb20oKTtcblxuICBZb3UgY2FuIGFsc28gY2FsbCB0aGUgb3RoZXIgZ2VucmFuZF97Zm9vfSgpIG1ldGhvZHMgb24gdGhlIGluc3RhbmNlLlxuXG4gIElmIHlvdSB3YW50IHRvIHVzZSBhIHNwZWNpZmljIHNlZWQgaW4gb3JkZXIgdG8gZ2V0IGEgcmVwZWF0YWJsZSByYW5kb21cbiAgc2VxdWVuY2UsIHBhc3MgYW4gaW50ZWdlciBpbnRvIHRoZSBjb25zdHJ1Y3RvcjpcblxuICB2YXIgbSA9IG5ldyBNZXJzZW5uZVR3aXN0ZXIoMTIzKTtcblxuICBhbmQgdGhhdCB3aWxsIGFsd2F5cyBwcm9kdWNlIHRoZSBzYW1lIHJhbmRvbSBzZXF1ZW5jZS5cblxuICBTZWFuIE1jQ3VsbG91Z2ggKGJhbmtzZWFuQGdtYWlsLmNvbSlcbiovXG5cbi8qXG4gICBBIEMtcHJvZ3JhbSBmb3IgTVQxOTkzNywgd2l0aCBpbml0aWFsaXphdGlvbiBpbXByb3ZlZCAyMDAyLzEvMjYuXG4gICBDb2RlZCBieSBUYWt1amkgTmlzaGltdXJhIGFuZCBNYWtvdG8gTWF0c3Vtb3RvLlxuXG4gICBCZWZvcmUgdXNpbmcsIGluaXRpYWxpemUgdGhlIHN0YXRlIGJ5IHVzaW5nIGluaXRfc2VlZChzZWVkKVxuICAgb3IgaW5pdF9ieV9hcnJheShpbml0X2tleSwga2V5X2xlbmd0aCkuXG5cbiAgIENvcHlyaWdodCAoQykgMTk5NyAtIDIwMDIsIE1ha290byBNYXRzdW1vdG8gYW5kIFRha3VqaSBOaXNoaW11cmEsXG4gICBBbGwgcmlnaHRzIHJlc2VydmVkLlxuXG4gICBSZWRpc3RyaWJ1dGlvbiBhbmQgdXNlIGluIHNvdXJjZSBhbmQgYmluYXJ5IGZvcm1zLCB3aXRoIG9yIHdpdGhvdXRcbiAgIG1vZGlmaWNhdGlvbiwgYXJlIHBlcm1pdHRlZCBwcm92aWRlZCB0aGF0IHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uc1xuICAgYXJlIG1ldDpcblxuICAgICAxLiBSZWRpc3RyaWJ1dGlvbnMgb2Ygc291cmNlIGNvZGUgbXVzdCByZXRhaW4gdGhlIGFib3ZlIGNvcHlyaWdodFxuICAgICAgICBub3RpY2UsIHRoaXMgbGlzdCBvZiBjb25kaXRpb25zIGFuZCB0aGUgZm9sbG93aW5nIGRpc2NsYWltZXIuXG5cbiAgICAgMi4gUmVkaXN0cmlidXRpb25zIGluIGJpbmFyeSBmb3JtIG11c3QgcmVwcm9kdWNlIHRoZSBhYm92ZSBjb3B5cmlnaHRcbiAgICAgICAgbm90aWNlLCB0aGlzIGxpc3Qgb2YgY29uZGl0aW9ucyBhbmQgdGhlIGZvbGxvd2luZyBkaXNjbGFpbWVyIGluIHRoZVxuICAgICAgICBkb2N1bWVudGF0aW9uIGFuZC9vciBvdGhlciBtYXRlcmlhbHMgcHJvdmlkZWQgd2l0aCB0aGUgZGlzdHJpYnV0aW9uLlxuXG4gICAgIDMuIFRoZSBuYW1lcyBvZiBpdHMgY29udHJpYnV0b3JzIG1heSBub3QgYmUgdXNlZCB0byBlbmRvcnNlIG9yIHByb21vdGVcbiAgICAgICAgcHJvZHVjdHMgZGVyaXZlZCBmcm9tIHRoaXMgc29mdHdhcmUgd2l0aG91dCBzcGVjaWZpYyBwcmlvciB3cml0dGVuXG4gICAgICAgIHBlcm1pc3Npb24uXG5cbiAgIFRISVMgU09GVFdBUkUgSVMgUFJPVklERUQgQlkgVEhFIENPUFlSSUdIVCBIT0xERVJTIEFORCBDT05UUklCVVRPUlNcbiAgIFwiQVMgSVNcIiBBTkQgQU5ZIEVYUFJFU1MgT1IgSU1QTElFRCBXQVJSQU5USUVTLCBJTkNMVURJTkcsIEJVVCBOT1RcbiAgIExJTUlURUQgVE8sIFRIRSBJTVBMSUVEIFdBUlJBTlRJRVMgT0YgTUVSQ0hBTlRBQklMSVRZIEFORCBGSVRORVNTIEZPUlxuICAgQSBQQVJUSUNVTEFSIFBVUlBPU0UgQVJFIERJU0NMQUlNRUQuICBJTiBOTyBFVkVOVCBTSEFMTCBUSEUgQ09QWVJJR0hUIE9XTkVSIE9SXG4gICBDT05UUklCVVRPUlMgQkUgTElBQkxFIEZPUiBBTlkgRElSRUNULCBJTkRJUkVDVCwgSU5DSURFTlRBTCwgU1BFQ0lBTCxcbiAgIEVYRU1QTEFSWSwgT1IgQ09OU0VRVUVOVElBTCBEQU1BR0VTIChJTkNMVURJTkcsIEJVVCBOT1QgTElNSVRFRCBUTyxcbiAgIFBST0NVUkVNRU5UIE9GIFNVQlNUSVRVVEUgR09PRFMgT1IgU0VSVklDRVM7IExPU1MgT0YgVVNFLCBEQVRBLCBPUlxuICAgUFJPRklUUzsgT1IgQlVTSU5FU1MgSU5URVJSVVBUSU9OKSBIT1dFVkVSIENBVVNFRCBBTkQgT04gQU5ZIFRIRU9SWSBPRlxuICAgTElBQklMSVRZLCBXSEVUSEVSIElOIENPTlRSQUNULCBTVFJJQ1QgTElBQklMSVRZLCBPUiBUT1JUIChJTkNMVURJTkdcbiAgIE5FR0xJR0VOQ0UgT1IgT1RIRVJXSVNFKSBBUklTSU5HIElOIEFOWSBXQVkgT1VUIE9GIFRIRSBVU0UgT0YgVEhJU1xuICAgU09GVFdBUkUsIEVWRU4gSUYgQURWSVNFRCBPRiBUSEUgUE9TU0lCSUxJVFkgT0YgU1VDSCBEQU1BR0UuXG5cblxuICAgQW55IGZlZWRiYWNrIGlzIHZlcnkgd2VsY29tZS5cbiAgIGh0dHA6Ly93d3cubWF0aC5zY2kuaGlyb3NoaW1hLXUuYWMuanAvfm0tbWF0L01UL2VtdC5odG1sXG4gICBlbWFpbDogbS1tYXQgQCBtYXRoLnNjaS5oaXJvc2hpbWEtdS5hYy5qcCAocmVtb3ZlIHNwYWNlKVxuKi9cblxudmFyIE1lcnNlbm5lVHdpc3RlciA9IGZ1bmN0aW9uKHNlZWQpIHtcblx0aWYgKHNlZWQgPT0gdW5kZWZpbmVkKSB7XG5cdFx0c2VlZCA9IG5ldyBEYXRlKCkuZ2V0VGltZSgpO1xuXHR9XG5cblx0LyogUGVyaW9kIHBhcmFtZXRlcnMgKi9cblx0dGhpcy5OID0gNjI0O1xuXHR0aGlzLk0gPSAzOTc7XG5cdHRoaXMuTUFUUklYX0EgPSAweDk5MDhiMGRmOyAgIC8qIGNvbnN0YW50IHZlY3RvciBhICovXG5cdHRoaXMuVVBQRVJfTUFTSyA9IDB4ODAwMDAwMDA7IC8qIG1vc3Qgc2lnbmlmaWNhbnQgdy1yIGJpdHMgKi9cblx0dGhpcy5MT1dFUl9NQVNLID0gMHg3ZmZmZmZmZjsgLyogbGVhc3Qgc2lnbmlmaWNhbnQgciBiaXRzICovXG5cblx0dGhpcy5tdCA9IG5ldyBBcnJheSh0aGlzLk4pOyAvKiB0aGUgYXJyYXkgZm9yIHRoZSBzdGF0ZSB2ZWN0b3IgKi9cblx0dGhpcy5tdGk9dGhpcy5OKzE7IC8qIG10aT09TisxIG1lYW5zIG10W05dIGlzIG5vdCBpbml0aWFsaXplZCAqL1xuXG5cdGlmIChzZWVkLmNvbnN0cnVjdG9yID09IEFycmF5KSB7XG5cdFx0dGhpcy5pbml0X2J5X2FycmF5KHNlZWQsIHNlZWQubGVuZ3RoKTtcblx0fVxuXHRlbHNlIHtcblx0XHR0aGlzLmluaXRfc2VlZChzZWVkKTtcblx0fVxufVxuXG4vKiBpbml0aWFsaXplcyBtdFtOXSB3aXRoIGEgc2VlZCAqL1xuLyogb3JpZ2luIG5hbWUgaW5pdF9nZW5yYW5kICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLmluaXRfc2VlZCA9IGZ1bmN0aW9uKHMpIHtcblx0dGhpcy5tdFswXSA9IHMgPj4+IDA7XG5cdGZvciAodGhpcy5tdGk9MTsgdGhpcy5tdGk8dGhpcy5OOyB0aGlzLm10aSsrKSB7XG5cdFx0dmFyIHMgPSB0aGlzLm10W3RoaXMubXRpLTFdIF4gKHRoaXMubXRbdGhpcy5tdGktMV0gPj4+IDMwKTtcblx0XHR0aGlzLm10W3RoaXMubXRpXSA9ICgoKCgocyAmIDB4ZmZmZjAwMDApID4+PiAxNikgKiAxODEyNDMzMjUzKSA8PCAxNikgKyAocyAmIDB4MDAwMGZmZmYpICogMTgxMjQzMzI1Mylcblx0XHQrIHRoaXMubXRpO1xuXHRcdC8qIFNlZSBLbnV0aCBUQU9DUCBWb2wyLiAzcmQgRWQuIFAuMTA2IGZvciBtdWx0aXBsaWVyLiAqL1xuXHRcdC8qIEluIHRoZSBwcmV2aW91cyB2ZXJzaW9ucywgTVNCcyBvZiB0aGUgc2VlZCBhZmZlY3QgICAqL1xuXHRcdC8qIG9ubHkgTVNCcyBvZiB0aGUgYXJyYXkgbXRbXS4gICAgICAgICAgICAgICAgICAgICAgICAqL1xuXHRcdC8qIDIwMDIvMDEvMDkgbW9kaWZpZWQgYnkgTWFrb3RvIE1hdHN1bW90byAgICAgICAgICAgICAqL1xuXHRcdHRoaXMubXRbdGhpcy5tdGldID4+Pj0gMDtcblx0XHQvKiBmb3IgPjMyIGJpdCBtYWNoaW5lcyAqL1xuXHR9XG59XG5cbi8qIGluaXRpYWxpemUgYnkgYW4gYXJyYXkgd2l0aCBhcnJheS1sZW5ndGggKi9cbi8qIGluaXRfa2V5IGlzIHRoZSBhcnJheSBmb3IgaW5pdGlhbGl6aW5nIGtleXMgKi9cbi8qIGtleV9sZW5ndGggaXMgaXRzIGxlbmd0aCAqL1xuLyogc2xpZ2h0IGNoYW5nZSBmb3IgQysrLCAyMDA0LzIvMjYgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUuaW5pdF9ieV9hcnJheSA9IGZ1bmN0aW9uKGluaXRfa2V5LCBrZXlfbGVuZ3RoKSB7XG5cdHZhciBpLCBqLCBrO1xuXHR0aGlzLmluaXRfc2VlZCgxOTY1MDIxOCk7XG5cdGk9MTsgaj0wO1xuXHRrID0gKHRoaXMuTj5rZXlfbGVuZ3RoID8gdGhpcy5OIDoga2V5X2xlbmd0aCk7XG5cdGZvciAoOyBrOyBrLS0pIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbaS0xXSBeICh0aGlzLm10W2ktMV0gPj4+IDMwKVxuXHRcdHRoaXMubXRbaV0gPSAodGhpcy5tdFtpXSBeICgoKCgocyAmIDB4ZmZmZjAwMDApID4+PiAxNikgKiAxNjY0NTI1KSA8PCAxNikgKyAoKHMgJiAweDAwMDBmZmZmKSAqIDE2NjQ1MjUpKSlcblx0XHQrIGluaXRfa2V5W2pdICsgajsgLyogbm9uIGxpbmVhciAqL1xuXHRcdHRoaXMubXRbaV0gPj4+PSAwOyAvKiBmb3IgV09SRFNJWkUgPiAzMiBtYWNoaW5lcyAqL1xuXHRcdGkrKzsgaisrO1xuXHRcdGlmIChpPj10aGlzLk4pIHsgdGhpcy5tdFswXSA9IHRoaXMubXRbdGhpcy5OLTFdOyBpPTE7IH1cblx0XHRpZiAoaj49a2V5X2xlbmd0aCkgaj0wO1xuXHR9XG5cdGZvciAoaz10aGlzLk4tMTsgazsgay0tKSB7XG5cdFx0dmFyIHMgPSB0aGlzLm10W2ktMV0gXiAodGhpcy5tdFtpLTFdID4+PiAzMCk7XG5cdFx0dGhpcy5tdFtpXSA9ICh0aGlzLm10W2ldIF4gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE1NjYwODM5NDEpIDw8IDE2KSArIChzICYgMHgwMDAwZmZmZikgKiAxNTY2MDgzOTQxKSlcblx0XHQtIGk7IC8qIG5vbiBsaW5lYXIgKi9cblx0XHR0aGlzLm10W2ldID4+Pj0gMDsgLyogZm9yIFdPUkRTSVpFID4gMzIgbWFjaGluZXMgKi9cblx0XHRpKys7XG5cdFx0aWYgKGk+PXRoaXMuTikgeyB0aGlzLm10WzBdID0gdGhpcy5tdFt0aGlzLk4tMV07IGk9MTsgfVxuXHR9XG5cblx0dGhpcy5tdFswXSA9IDB4ODAwMDAwMDA7IC8qIE1TQiBpcyAxOyBhc3N1cmluZyBub24temVybyBpbml0aWFsIGFycmF5ICovXG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMHhmZmZmZmZmZl0taW50ZXJ2YWwgKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfaW50MzIgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2ludCA9IGZ1bmN0aW9uKCkge1xuXHR2YXIgeTtcblx0dmFyIG1hZzAxID0gbmV3IEFycmF5KDB4MCwgdGhpcy5NQVRSSVhfQSk7XG5cdC8qIG1hZzAxW3hdID0geCAqIE1BVFJJWF9BICBmb3IgeD0wLDEgKi9cblxuXHRpZiAodGhpcy5tdGkgPj0gdGhpcy5OKSB7IC8qIGdlbmVyYXRlIE4gd29yZHMgYXQgb25lIHRpbWUgKi9cblx0XHR2YXIga2s7XG5cblx0XHRpZiAodGhpcy5tdGkgPT0gdGhpcy5OKzEpICAvKiBpZiBpbml0X3NlZWQoKSBoYXMgbm90IGJlZW4gY2FsbGVkLCAqL1xuXHRcdFx0dGhpcy5pbml0X3NlZWQoNTQ4OSk7ICAvKiBhIGRlZmF1bHQgaW5pdGlhbCBzZWVkIGlzIHVzZWQgKi9cblxuXHRcdGZvciAoa2s9MDtrazx0aGlzLk4tdGhpcy5NO2trKyspIHtcblx0XHRcdHkgPSAodGhpcy5tdFtra10mdGhpcy5VUFBFUl9NQVNLKXwodGhpcy5tdFtraysxXSZ0aGlzLkxPV0VSX01BU0spO1xuXHRcdFx0dGhpcy5tdFtra10gPSB0aGlzLm10W2trK3RoaXMuTV0gXiAoeSA+Pj4gMSkgXiBtYWcwMVt5ICYgMHgxXTtcblx0XHR9XG5cdFx0Zm9yICg7a2s8dGhpcy5OLTE7a2srKykge1xuXHRcdFx0eSA9ICh0aGlzLm10W2trXSZ0aGlzLlVQUEVSX01BU0spfCh0aGlzLm10W2trKzFdJnRoaXMuTE9XRVJfTUFTSyk7XG5cdFx0XHR0aGlzLm10W2trXSA9IHRoaXMubXRba2srKHRoaXMuTS10aGlzLk4pXSBeICh5ID4+PiAxKSBeIG1hZzAxW3kgJiAweDFdO1xuXHRcdH1cblx0XHR5ID0gKHRoaXMubXRbdGhpcy5OLTFdJnRoaXMuVVBQRVJfTUFTSyl8KHRoaXMubXRbMF0mdGhpcy5MT1dFUl9NQVNLKTtcblx0XHR0aGlzLm10W3RoaXMuTi0xXSA9IHRoaXMubXRbdGhpcy5NLTFdIF4gKHkgPj4+IDEpIF4gbWFnMDFbeSAmIDB4MV07XG5cblx0XHR0aGlzLm10aSA9IDA7XG5cdH1cblxuXHR5ID0gdGhpcy5tdFt0aGlzLm10aSsrXTtcblxuXHQvKiBUZW1wZXJpbmcgKi9cblx0eSBePSAoeSA+Pj4gMTEpO1xuXHR5IF49ICh5IDw8IDcpICYgMHg5ZDJjNTY4MDtcblx0eSBePSAoeSA8PCAxNSkgJiAweGVmYzYwMDAwO1xuXHR5IF49ICh5ID4+PiAxOCk7XG5cblx0cmV0dXJuIHkgPj4+IDA7XG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMHg3ZmZmZmZmZl0taW50ZXJ2YWwgKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfaW50MzEgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2ludDMxID0gZnVuY3Rpb24oKSB7XG5cdHJldHVybiAodGhpcy5yYW5kb21faW50KCk+Pj4xKTtcbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwxXS1yZWFsLWludGVydmFsICovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlYWwxICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9pbmNsID0gZnVuY3Rpb24oKSB7XG5cdHJldHVybiB0aGlzLnJhbmRvbV9pbnQoKSooMS4wLzQyOTQ5NjcyOTUuMCk7XG5cdC8qIGRpdmlkZWQgYnkgMl4zMi0xICovXG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMSktcmVhbC1pbnRlcnZhbCAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb20gPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuIHRoaXMucmFuZG9tX2ludCgpKigxLjAvNDI5NDk2NzI5Ni4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyICovXG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gKDAsMSktcmVhbC1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9yZWFsMyAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21fZXhjbCA9IGZ1bmN0aW9uKCkge1xuXHRyZXR1cm4gKHRoaXMucmFuZG9tX2ludCgpICsgMC41KSooMS4wLzQyOTQ5NjcyOTYuMCk7XG5cdC8qIGRpdmlkZWQgYnkgMl4zMiAqL1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDEpIHdpdGggNTMtYml0IHJlc29sdXRpb24qL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9yZXM1MyAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21fbG9uZyA9IGZ1bmN0aW9uKCkge1xuXHR2YXIgYT10aGlzLnJhbmRvbV9pbnQoKT4+PjUsIGI9dGhpcy5yYW5kb21faW50KCk+Pj42O1xuXHRyZXR1cm4oYSo2NzEwODg2NC4wK2IpKigxLjAvOTAwNzE5OTI1NDc0MDk5Mi4wKTtcbn1cblxuLyogVGhlc2UgcmVhbCB2ZXJzaW9ucyBhcmUgZHVlIHRvIElzYWt1IFdhZGEsIDIwMDIvMDEvMDkgYWRkZWQgKi9cblxubW9kdWxlLmV4cG9ydHMgPSBNZXJzZW5uZVR3aXN0ZXI7XG4iLCAiLy8gaXZtIGRvZW5zJ3QgaGF2ZSBhIGNyeXB0byBpbXBsZW1lbnRhdGlvbi4gc2luY2Ugd2UgYnJvd3NlcmlmeSBtb2R1bGVzIGFscmVhZHksIHRoaXMgc2hpbSBpbXBsZW1lbnRzIHRoZSBicm93c2VyIGNyeXB0byBpbnRlcmZhY2UuXG4vLyBpbnNwaXJlZCBieSBodHRwczovL2dpdGh1Yi5jb20va3VtYXZpcy9wb2x5ZmlsbC1jcnlwdG8uZ2V0cmFuZG9tdmFsdWVzL2Jsb2IvbWFzdGVyL2luZGV4LmpzXG5cbnZhciBNZXJzZW5uZVR3aXN0ZXIgPSByZXF1aXJlKCdtZXJzZW5uZS10d2lzdGVyJyk7XG5cbnZhciB0d2lzdGVyID0gbmV3IE1lcnNlbm5lVHdpc3RlcihNYXRoLnJhbmRvbSgpICogTnVtYmVyLk1BWF9TQUZFX0lOVEVHRVIpO1xuXG5mdW5jdGlvbiBnZXRSYW5kb21WYWx1ZXMoYWJ2KSB7XG4gIHZhciBsID0gYWJ2Lmxlbmd0aDtcbiAgd2hpbGUgKGwtLSkge1xuICAgIGFidltsXSA9IE1hdGguZmxvb3IocmFuZG9tRmxvYXQoKSAqIDI1Nik7XG4gIH1cbiAgcmV0dXJuIGFidjtcbn1cblxuZnVuY3Rpb24gcmFuZG9tRmxvYXQoKSB7XG4gIHJldHVybiB0d2lzdGVyLnJhbmRvbSgpO1xufVxuXG5leHBvcnQgY29uc3QgY3J5cHRvID0ge1xuICBnZXRSYW5kb21WYWx1ZXMsXG59O1xuXG4vLyBlc2J1aWxkIGlzbid0IGluamVjdGluZyB0aGUgc2hpbSBleHBvcnRzIGludG8gZ2xvYmFsLiBpbiB0aGlzIHBhcnRpY3VsYXIgY2FzZSwgY3J5cHRvXG4vLyBsaWJyYXJ5IGlzIHVzdWFsbHkgdXNlZCBhcyBnbG9iYWwuY3J5cHRvIHdoaWNoIHJldHVybnMgdW5kZWZpbmVkIG90aGVyd2lzZS5cbi8vXG4vLyBhbHRlcm5hdGl2ZWx5IGEgZmV3IG90aGVyIGFwcHJvYWNoZXMgYXJlIHRyaWVkOlxuLy8gLSBzaGltIGdsb2JhbDogd2hpY2ggZG9lc24ndCB3b3JrIHdpdGggVk0gc29tZWhvdyBzaW5jZSB0aGUgVk0gbWFuYWdlcyBjb250ZXh0Lmdsb2JhbCB3aGljaFxuLy8gICBzZWVtcyBhIGRpZmZlcmVudCBvYmplY3QgZnJvbSB0aGUgZ2xvYmFsIGhlcmUuIGNhdXNpbmcgbWFuaWZlc3QgdG8gYmUgdW5kZWZpbmVkLlxuLy8gLSB1c2UgZXNidWlsZCBkZWZpbmUgZ2xvYmFsLmNyeXB0bzogY3J5cHRvLiBkaWRuJ3Qgd29yay5cbi8vIC0gaHR0cHM6Ly9naXRodWIuY29tL2V2YW53L2VzYnVpbGQvaXNzdWVzLzI5NiBEaWRuJ3Qgd29yayBzaW5jZSB3ZSBiYW5uZWQgZXZhbCBpbiBWTS5cbi8vXG4vLyBMYXN0bHksIHdlIGNhbiBtb3ZlIHRoaXMgc2hpbSB0byB0aHVuayBidW5kbGUgYW5kIHJlZ2lzdGVyIGl0IGludG8gZ2xvYmFsIGZyb20gdGhlIHRodW5rIGJ1bmRsZS5cbi8vIEl0IGhhcyB0aGUgc2FtZSBzaWRlIGVmZmVjdCBvZiB0aGUgc2hpbSB0aG91Z2guXG4vL1xuLy8gcGxlYXNlIG5vdGUgdGhhdCB0aGlzIGNhdXNlcyBhIGdsb2JhbCBsZWFrIGFuZCBuZWVkcyBiZSBpZ25vcmVkIGluIHNvbWUgY29uZmlncy5cbi8vIE5vZGUgMTkgaGFzIG5hdGl2ZSBzdXBwb3J0IGZvciB0aGUgY3J5cHRvIG1vZHVsZS5cbmlmICghZ2xvYmFsLmNyeXB0bz8uZ2V0UmFuZG9tVmFsdWVzKSB7XG4gIGdsb2JhbC5jcnlwdG8gPSBjcnlwdG87XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLkh0dHBTdGF0dXNDb2RlID0gZXhwb3J0cy5TeW5jSW50ZXJ2YWwgPSBleHBvcnRzLlF1b3RhTGltaXRUeXBlID0gZXhwb3J0cy5GZWF0dXJlU2V0ID0gZXhwb3J0cy5SZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgPSBleHBvcnRzLlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uID0gZXhwb3J0cy5Qb3N0U2V0dXBUeXBlID0gZXhwb3J0cy5BdXRoZW50aWNhdGlvblR5cGUgPSBleHBvcnRzLlBhY2tDYXRlZ29yeSA9IHZvaWQgMDtcbi8qKlxuICogQGRlcHJlY2F0ZWRcbiAqL1xudmFyIFBhY2tDYXRlZ29yeTtcbihmdW5jdGlvbiAoUGFja0NhdGVnb3J5KSB7XG4gICAgUGFja0NhdGVnb3J5W1wiQ1JNXCJdID0gXCJDUk1cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJDYWxlbmRhclwiXSA9IFwiQ2FsZW5kYXJcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJDb21tdW5pY2F0aW9uXCJdID0gXCJDb21tdW5pY2F0aW9uXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiRGF0YVN0b3JhZ2VcIl0gPSBcIkRhdGFTdG9yYWdlXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiRGVzaWduXCJdID0gXCJEZXNpZ25cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJGaW5hbmNpYWxcIl0gPSBcIkZpbmFuY2lhbFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkZ1blwiXSA9IFwiRnVuXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiR2VvXCJdID0gXCJHZW9cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJJVFwiXSA9IFwiSVRcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJNYXRoZW1hdGljc1wiXSA9IFwiTWF0aGVtYXRpY3NcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJPcmdhbml6YXRpb25cIl0gPSBcIk9yZ2FuaXphdGlvblwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlJlY3J1aXRpbmdcIl0gPSBcIlJlY3J1aXRpbmdcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJTaG9wcGluZ1wiXSA9IFwiU2hvcHBpbmdcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJTb2NpYWxcIl0gPSBcIlNvY2lhbFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNwb3J0c1wiXSA9IFwiU3BvcnRzXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiVHJhdmVsXCJdID0gXCJUcmF2ZWxcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJXZWF0aGVyXCJdID0gXCJXZWF0aGVyXCI7XG59KShQYWNrQ2F0ZWdvcnkgfHwgKGV4cG9ydHMuUGFja0NhdGVnb3J5ID0gUGFja0NhdGVnb3J5ID0ge30pKTtcbi8qKlxuICogQXV0aGVudGljYXRpb24gdHlwZXMgc3VwcG9ydGVkIGJ5IENvZGEgUGFja3MuXG4gKlxuICogQHNlZSBbQXV0aGVudGljYXRpbmcgd2l0aCBvdGhlciBzZXJ2aWNlc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYmFzaWNzL2F1dGhlbnRpY2F0aW9uLylcbiAqIEBzZWUgW0F1dGhlbnRpY2F0aW9uIHNhbXBsZXNdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3Qvc2FtcGxlcy90b3BpYy9hdXRoZW50aWNhdGlvbi8pXG4gKi9cbnZhciBBdXRoZW50aWNhdGlvblR5cGU7XG4oZnVuY3Rpb24gKEF1dGhlbnRpY2F0aW9uVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGlzIHBhY2sgZG9lcyBub3QgdXNlIGF1dGhlbnRpY2F0aW9uLiBZb3UgbWF5IGFsc28gb21pdCBhbiBhdXRoZW50aWNhdGlvbiBkZWNsYXJhdGlvbiBlbnRpcmVseS5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJOb25lXCJdID0gXCJOb25lXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGFuIEhUVFAgaGVhZGVyIG9mIHRoZSBmb3JtIGBBdXRob3JpemF0aW9uOiBCZWFyZXIgPHRva2VuPmAuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBIZWFkZXJCZWFyZXJUb2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkhlYWRlckJlYXJlclRva2VuXCJdID0gXCJIZWFkZXJCZWFyZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBhbiBIVFRQIGhlYWRlciB3aXRoIGEgY3VzdG9tIG5hbWUgYW5kIHRva2VuIHByZWZpeCB0aGF0IHlvdSBzcGVjaWZ5LlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgQ3VzdG9tSGVhZGVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJDdXN0b21IZWFkZXJUb2tlblwiXSA9IFwiQ3VzdG9tSGVhZGVyVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgbXVsdGlwbGUgSFRUUCBoZWFkZXJzIHRoYXQgeW91IHNwZWNpZnkuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBNdWx0aUhlYWRlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiTXVsdGlIZWFkZXJUb2tlblwiXSA9IFwiTXVsdGlIZWFkZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBhIHRva2VuIHRoYXQgaXMgcGFzc2VkIGFzIGEgVVJMIHBhcmFtZXRlciB3aXRoIGVhY2ggcmVxdWVzdCwgZS5nLlxuICAgICAqIGBodHRwczovL2V4YW1wbGUuY29tL2FwaT9wYXJhbU5hbWU9dG9rZW5gLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgUXVlcnlQYXJhbVRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiUXVlcnlQYXJhbVRva2VuXCJdID0gXCJRdWVyeVBhcmFtVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgbXVsdGlwbGUgdG9rZW5zLCBlYWNoIHBhc3NlZCBhcyBhIGRpZmZlcmVudCBVUkwgcGFyYW1ldGVyLCBlLmcuXG4gICAgICogYGh0dHBzOi8vZXhhbXBsZS5jb20vYXBpP3BhcmFtMT10b2tlbjEmcGFyYW0yPXRva2VuMmBcbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIE11bHRpUXVlcnlQYXJhbVRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiTXVsdGlRdWVyeVBhcmFtVG9rZW5cIl0gPSBcIk11bHRpUXVlcnlQYXJhbVRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIE9BdXRoMi4gVGhpcyBpcyB0aGUgbW9zdCBjb21tb24gdHlwZSBvZiBPQXV0aDIsIHdoaWNoIGludm9sdmVzIHRoZSB1c2VyIGFwcHJvdmluZyBhY2Nlc3MgdG9cbiAgICAgKiB0aGVpciBhY2NvdW50IGJlZm9yZSBiZWluZyBncmFudGVkIGEgdG9rZW4uXG4gICAgICogVGhlIEFQSSBtdXN0IHVzZSBhIChsYXJnZWx5KSBzdGFuZGFyZHMtY29tcGxpYW50IGltcGxlbWVudGF0aW9uIG9mIE9BdXRoMi5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIE9BdXRoMkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk9BdXRoMlwiXSA9IFwiT0F1dGgyXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIE9BdXRoMiBjbGllbnQgY3JlZGVudGlhbHMuIFRoaXMgaXMgYSBsZXNzIGNvbW1vbiB0eXBlIG9mIE9BdXRoMixcbiAgICAgKiB3aGljaCBpbnZvbHZlcyBleGNoYW5naW5nIGEgY2xpZW50IElEIGFuZCBzZWNyZXQgZm9yIGEgdGVtcG9yYXJ5IGFjY2VzcyB0b2tlbi5cbiAgICAgKlxuICAgICAqIEBzZWUgW09BdXRoMiBjbGllbnQgY3JlZGVudGlhbHMgc3BlY10oaHR0cHM6Ly9vYXV0aC5uZXQvMi9ncmFudC10eXBlcy9jbGllbnQtY3JlZGVudGlhbHMvKVxuICAgICAqIEBzZWUge0BsaW5rIE9BdXRoMkNsaWVudENyZWRlbnRpYWxzfVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk9BdXRoMkNsaWVudENyZWRlbnRpYWxzXCJdID0gXCJPQXV0aDJDbGllbnRDcmVkZW50aWFsc1wiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBIVFRQIEJhc2ljIGF1dGhvcml6YXRpb24uIFRoZSB1c2VyIHByb3ZpZGVzIGEgdXNlcm5hbWUgYW5kIHBhc3N3b3JkXG4gICAgICogKHNvbWV0aW1lcyBvcHRpb25hbCkgd2hpY2ggYXJlIGluY2x1ZGVkIGFzIGFuIEhUVFAgaGVhZGVyIGFjY29yZGluZyB0byB0aGUgQmFzaWMgYXV0aCBzdGFuZGFyZC5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIFdlYkJhc2ljQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiV2ViQmFzaWNcIl0gPSBcIldlYkJhc2ljXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIGluIGEgY3VzdG9tIHdheSBieSBoYXZpbmcgb25lIG9yIG1vcmUgYXJiaXRyYXJ5IHNlY3JldCB2YWx1ZXMgaW5zZXJ0ZWQgaW50byB0aGUgcmVxdWVzdCBVUkwsIGJvZHksXG4gICAgICogaGVhZGVycywgb3IgdGhlIGZvcm0gZGF0YSB1c2luZyB0ZW1wbGF0ZSByZXBsYWNlbWVudC4gQXBwcm92YWwgZnJvbSBDb2RhIGlzIHJlcXVpcmVkLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgQ3VzdG9tQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQ3VzdG9tXCJdID0gXCJDdXN0b21cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdG8gQW1hem9uIFdlYiBTZXJ2aWNlcyB1c2luZyBhbiBJQU0gYWNjZXNzIGtleSBpZCAmIHNlY3JldCBhY2Nlc3Mga2V5IHBhaXIuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBBV1NBY2Nlc3NLZXlBdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJBV1NBY2Nlc3NLZXlcIl0gPSBcIkFXU0FjY2Vzc0tleVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB0byBBbWF6b24gV2ViIFNlcnZpY2VzIGJ5IGFzc3VtaW5nIGFuIElBTSByb2xlLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgQVdTQXNzdW1lUm9sZUF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkFXU0Fzc3VtZVJvbGVcIl0gPSBcIkFXU0Fzc3VtZVJvbGVcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYSBDb2RhIFJFU1QgQVBJIHRva2VuLCBzZW50IGFzIGFuIEhUVFAgaGVhZGVyLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgQ29kYUFwaUJlYXJlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQ29kYUFwaUhlYWRlckJlYXJlclRva2VuXCJdID0gXCJDb2RhQXBpSGVhZGVyQmVhcmVyVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBPbmx5IGZvciB1c2UgYnkgQ29kYS1hdXRob3JlZCBwYWNrcy5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEdvb2dsZURvbWFpbldpZGVEZWxlZ2F0aW9uQXV0aGVudGljYXRpb259XG4gICAgICogVE9ETyhuZWFsKTogVW5oaWRlLlxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJHb29nbGVEb21haW5XaWRlRGVsZWdhdGlvblwiXSA9IFwiR29vZ2xlRG9tYWluV2lkZURlbGVnYXRpb25cIjtcbiAgICAvKipcbiAgICAgKiBPbmx5IGZvciB1c2UgYnkgQ29kYS1hdXRob3JlZCBwYWNrcy5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEdvb2dsZVNlcnZpY2VBY2NvdW50QXV0aGVudGljYXRpb259XG4gICAgICogVE9ETyhuZWFsKTogVW5oaWRlLlxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJHb29nbGVTZXJ2aWNlQWNjb3VudFwiXSA9IFwiR29vZ2xlU2VydmljZUFjY291bnRcIjtcbiAgICAvKipcbiAgICAgKiBPbmx5IGZvciB1c2UgYnkgQ29kYS1hdXRob3JlZCBwYWNrcy5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIFZhcmlvdXNBdXRoZW50aWNhdGlvbn1cbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiVmFyaW91c1wiXSA9IFwiVmFyaW91c1wiO1xufSkoQXV0aGVudGljYXRpb25UeXBlIHx8IChleHBvcnRzLkF1dGhlbnRpY2F0aW9uVHlwZSA9IEF1dGhlbnRpY2F0aW9uVHlwZSA9IHt9KSk7XG4vKipcbiAqIEVudW1lcmF0aW9uIG9mIHBvc3QtYWNjb3VudC1zZXR1cCBzdGVwIHR5cGVzLiBTZWUge0BsaW5rIFBvc3RTZXR1cH0uXG4gKi9cbnZhciBQb3N0U2V0dXBUeXBlO1xuKGZ1bmN0aW9uIChQb3N0U2V0dXBUeXBlKSB7XG4gICAgLyoqXG4gICAgICogU2VlIHtAbGluayBTZXRFbmRwb2ludH0uXG4gICAgICovXG4gICAgUG9zdFNldHVwVHlwZVtcIlNldEVuZHBvaW50XCJdID0gXCJTZXRFbmRQb2ludFwiO1xufSkoUG9zdFNldHVwVHlwZSB8fCAoZXhwb3J0cy5Qb3N0U2V0dXBUeXBlID0gUG9zdFNldHVwVHlwZSA9IHt9KSk7XG4vKipcbiAqIFdoZXJlIHRvIHBhc3MgdGhlIGNsaWVudCBjcmVkZW50aWFscyAoY2xpZW50IElEIGFuZCBjbGllbnQgc2VjcmV0KSB3aGVuIG1ha2luZyB0aGUgT0F1dGgyIHRva2VuXG4gKiBleGNoYW5nZSByZXF1ZXN0LiBVc2VkIGluIHtAbGluayBPQXV0aDJBdXRoZW50aWNhdGlvbi5jcmVkZW50aWFsc0xvY2F0aW9ufS5cbiAqL1xudmFyIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uO1xuKGZ1bmN0aW9uIChUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbikge1xuICAgIC8qKlxuICAgICAqIEFsbG93IENvZGEgdG8gZGV0ZXJtaW5lIHRoaXMgYXV0b21hdGljYWxseS4gQ3VycmVudGx5IHRoYXQgbWVhbnMgQ29kYSB0cmllcyBwYXNzaW5nIHRoZVxuICAgICAqIGNyZWRlbnRpYWxzIGluIHRoZSBib2R5IGZpcnN0LCBhbmQgaWYgdGhhdCBmYWlscyB0aGVuIHRyaWVzIHBhc3NpbmcgdGhlbSBpbiB0aGUgQXV0aG9yaXphdGlvblxuICAgICAqIGhlYWRlci5cbiAgICAgKi9cbiAgICBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbltcIkF1dG9tYXRpY1wiXSA9IFwiQXV0b21hdGljXCI7XG4gICAgLyoqXG4gICAgICogVGhlIGNyZWRlbnRpYWxzIGFyZSBwYXNzZWQgaW4gdGhlIGJvZHkgb2YgdGhlIHJlcXVlc3QsIGVuY29kZWQgYXNcbiAgICAgKiBgYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkYCBhbG9uZyB3aXRoIHRoZSBvdGhlciBwYXJhbWV0ZXJzLlxuICAgICAqL1xuICAgIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uW1wiQm9keVwiXSA9IFwiQm9keVwiO1xuICAgIC8qKlxuICAgICAqIFRoZSBjcmVkZW50aWFscyBhcmUgcGFzc2VkIGluIHRoZSBBdXRob3JpemF0aW9uIGhlYWRlciB1c2luZyB0aGUgYEJhc2ljYCBzY2hlbWUuXG4gICAgICovXG4gICAgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25bXCJBdXRob3JpemF0aW9uSGVhZGVyXCJdID0gXCJBdXRob3JpemF0aW9uSGVhZGVyXCI7XG59KShUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiB8fCAoZXhwb3J0cy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiA9IFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uID0ge30pKTtcbi8qKlxuICogQGhpZGRlblxuICovXG52YXIgUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzO1xuKGZ1bmN0aW9uIChSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMpIHtcbiAgICAvKipcbiAgICAgKiBSZWZlcmVuY2VzIHRoZSBkZWZhdWx0IHVzZXIgYXV0aGVudGljYXRpb24gb2YgdGhlIHBhY2suXG4gICAgICovXG4gICAgUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzW1wiRGVmYXVsdFwiXSA9IFwiZGVmYXVsdFVzZXJBdXRoZW50aWNhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIFJlZmVyZW5jZXMgdGhlIHN5c3RlbSBhdXRoZW50aWNhdGlvbiBvZiB0aGUgcGFjay5cbiAgICAgKi9cbiAgICBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXNbXCJTeXN0ZW1cIl0gPSBcInN5c3RlbUF1dGhlbnRpY2F0aW9uXCI7XG59KShSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgfHwgKGV4cG9ydHMuUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzID0gUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzID0ge30pKTtcbi8qKlxuICogQGRlcHJlY2F0ZWRcbiAqIEBpZ25vcmVcbiAqL1xudmFyIEZlYXR1cmVTZXQ7XG4oZnVuY3Rpb24gKEZlYXR1cmVTZXQpIHtcbiAgICBGZWF0dXJlU2V0W1wiQmFzaWNcIl0gPSBcIkJhc2ljXCI7XG4gICAgRmVhdHVyZVNldFtcIlByb1wiXSA9IFwiUHJvXCI7XG4gICAgRmVhdHVyZVNldFtcIlRlYW1cIl0gPSBcIlRlYW1cIjtcbiAgICBGZWF0dXJlU2V0W1wiRW50ZXJwcmlzZVwiXSA9IFwiRW50ZXJwcmlzZVwiO1xufSkoRmVhdHVyZVNldCB8fCAoZXhwb3J0cy5GZWF0dXJlU2V0ID0gRmVhdHVyZVNldCA9IHt9KSk7XG4vKipcbiAqIEBpZ25vcmVcbiAqIEBkZXByZWNhdGVkXG4gKi9cbnZhciBRdW90YUxpbWl0VHlwZTtcbihmdW5jdGlvbiAoUXVvdGFMaW1pdFR5cGUpIHtcbiAgICBRdW90YUxpbWl0VHlwZVtcIkFjdGlvblwiXSA9IFwiQWN0aW9uXCI7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJHZXR0ZXJcIl0gPSBcIkdldHRlclwiO1xuICAgIFF1b3RhTGltaXRUeXBlW1wiU3luY1wiXSA9IFwiU3luY1wiO1xuICAgIFF1b3RhTGltaXRUeXBlW1wiTWV0YWRhdGFcIl0gPSBcIk1ldGFkYXRhXCI7XG59KShRdW90YUxpbWl0VHlwZSB8fCAoZXhwb3J0cy5RdW90YUxpbWl0VHlwZSA9IFF1b3RhTGltaXRUeXBlID0ge30pKTtcbi8qKlxuICogQGlnbm9yZVxuICogQGRlcHJlY2F0ZWRcbiAqL1xudmFyIFN5bmNJbnRlcnZhbDtcbihmdW5jdGlvbiAoU3luY0ludGVydmFsKSB7XG4gICAgU3luY0ludGVydmFsW1wiTWFudWFsXCJdID0gXCJNYW51YWxcIjtcbiAgICBTeW5jSW50ZXJ2YWxbXCJEYWlseVwiXSA9IFwiRGFpbHlcIjtcbiAgICBTeW5jSW50ZXJ2YWxbXCJIb3VybHlcIl0gPSBcIkhvdXJseVwiO1xuICAgIFN5bmNJbnRlcnZhbFtcIkV2ZXJ5VGVuTWludXRlc1wiXSA9IFwiRXZlcnlUZW5NaW51dGVzXCI7XG59KShTeW5jSW50ZXJ2YWwgfHwgKGV4cG9ydHMuU3luY0ludGVydmFsID0gU3luY0ludGVydmFsID0ge30pKTtcbnZhciBIdHRwU3RhdHVzQ29kZTtcbihmdW5jdGlvbiAoSHR0cFN0YXR1c0NvZGUpIHtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk9rXCJdID0gMjAwXSA9IFwiT2tcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkNyZWF0ZWRcIl0gPSAyMDFdID0gXCJDcmVhdGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJBY2NlcHRlZFwiXSA9IDIwMl0gPSBcIkFjY2VwdGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJOb0NvbnRlbnRcIl0gPSAyMDRdID0gXCJOb0NvbnRlbnRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk1vdmVkUGVybWFuZW50bHlcIl0gPSAzMDFdID0gXCJNb3ZlZFBlcm1hbmVudGx5XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJSZWRpcmVjdEZvdW5kXCJdID0gMzAyXSA9IFwiUmVkaXJlY3RGb3VuZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGVybWFuZW50UmVkaXJlY3RcIl0gPSAzMDhdID0gXCJQZXJtYW5lbnRSZWRpcmVjdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQmFkUmVxdWVzdFwiXSA9IDQwMF0gPSBcIkJhZFJlcXVlc3RcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlVuYXV0aG9yaXplZFwiXSA9IDQwMV0gPSBcIlVuYXV0aG9yaXplZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGF5bWVudFJlcXVpcmVkXCJdID0gNDAyXSA9IFwiUGF5bWVudFJlcXVpcmVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJGb3JiaWRkZW5cIl0gPSA0MDNdID0gXCJGb3JiaWRkZW5cIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEZvdW5kXCJdID0gNDA0XSA9IFwiTm90Rm91bmRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEFjY2VwdGFibGVcIl0gPSA0MDZdID0gXCJOb3RBY2NlcHRhYmxlXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDb25mbGljdFwiXSA9IDQwOV0gPSBcIkNvbmZsaWN0XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJHb25lXCJdID0gNDEwXSA9IFwiR29uZVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGF5bG9hZFRvb0xhcmdlXCJdID0gNDEzXSA9IFwiUGF5bG9hZFRvb0xhcmdlXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJVbnByb2Nlc3NhYmxlRW50aXR5XCJdID0gNDIyXSA9IFwiVW5wcm9jZXNzYWJsZUVudGl0eVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTG9ja2VkXCJdID0gNDIzXSA9IFwiTG9ja2VkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDbGllbnRDbG9zZWRSZXF1ZXN0XCJdID0gNDk5XSA9IFwiQ2xpZW50Q2xvc2VkUmVxdWVzdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTm90SW1wbGVtZW50ZWRcIl0gPSA1MDFdID0gXCJOb3RJbXBsZW1lbnRlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiVG9vTWFueVJlcXVlc3RzXCJdID0gNDI5XSA9IFwiVG9vTWFueVJlcXVlc3RzXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJJbnRlcm5hbFNlcnZlclwiXSA9IDUwMF0gPSBcIkludGVybmFsU2VydmVyXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJCYWRHYXRld2F5XCJdID0gNTAyXSA9IFwiQmFkR2F0ZXdheVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiU2VydmljZVVuYXZhaWxhYmxlXCJdID0gNTAzXSA9IFwiU2VydmljZVVuYXZhaWxhYmxlXCI7XG59KShIdHRwU3RhdHVzQ29kZSB8fCAoZXhwb3J0cy5IdHRwU3RhdHVzQ29kZSA9IEh0dHBTdGF0dXNDb2RlID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuVGFibGVSb2xlID0gZXhwb3J0cy5PcHRpb25zVHlwZSA9IGV4cG9ydHMuRnV0dXJlTGl2ZURhdGVzID0gZXhwb3J0cy5QYXN0TGl2ZURhdGVzID0gZXhwb3J0cy5BbGxQcmVjYW5uZWREYXRlcyA9IGV4cG9ydHMuUHJlY2FubmVkRGF0ZSA9IGV4cG9ydHMuRnJvbU5vd0RhdGVSYW5nZXMgPSBleHBvcnRzLlBhc3RMaXZlRGF0ZVJhbmdlcyA9IGV4cG9ydHMuVW50aWxOb3dEYXRlUmFuZ2VzID0gZXhwb3J0cy5QcmVjYW5uZWREYXRlUmFuZ2UgPSBleHBvcnRzLmlzU3luY0V4ZWN1dGlvbkNvbnRleHQgPSBleHBvcnRzLkludm9jYXRpb25Tb3VyY2UgPSBleHBvcnRzLkludm9jYXRpb25FcnJvclR5cGUgPSBleHBvcnRzLlBlcm1pc3Npb25TeW5jTW9kZSA9IGV4cG9ydHMuVmFsaWRGZXRjaE1ldGhvZHMgPSBleHBvcnRzLk5ldHdvcmtDb25uZWN0aW9uID0gZXhwb3J0cy5Db25uZWN0aW9uUmVxdWlyZW1lbnQgPSBleHBvcnRzLlBhcmFtZXRlclR5cGVJbnB1dE1hcCA9IGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IGV4cG9ydHMuZmlsZUFycmF5ID0gZXhwb3J0cy5pbWFnZUFycmF5ID0gZXhwb3J0cy5odG1sQXJyYXkgPSBleHBvcnRzLmRhdGVBcnJheSA9IGV4cG9ydHMuYm9vbGVhbkFycmF5ID0gZXhwb3J0cy5udW1iZXJBcnJheSA9IGV4cG9ydHMuc3RyaW5nQXJyYXkgPSBleHBvcnRzLmlzQXJyYXlUeXBlID0gZXhwb3J0cy5UeXBlID0gdm9pZCAwO1xuLyoqXG4gKiBNYXJrZXJzIHVzZWQgaW50ZXJuYWxseSB0byByZXByZXNlbnQgZGF0YSB0eXBlcyBmb3IgcGFyYW1ldGVycyBhbmQgcmV0dXJuIHZhbHVlcy5cbiAqIEl0IHNob3VsZCBub3QgYmUgbmVjZXNzYXJ5IHRvIGV2ZXIgdXNlIHRoZXNlIHZhbHVlcyBkaXJlY3RseS5cbiAqXG4gKiBXaGVuIGRlZmluaW5nIGEgcGFyYW1ldGVyLCB1c2Uge0BsaW5rIFBhcmFtZXRlclR5cGV9LiBXaGVuIGRlZmluaW5nXG4gKiBhIGZvcm11bGEgcmV0dXJuIHZhbHVlLCBvciBwcm9wZXJ0aWVzIHdpdGhpbiBhbiBvYmplY3QgcmV0dXJuIHZhbHVlLFxuICogdXNlIHtAbGluayBWYWx1ZVR5cGV9LlxuICovXG52YXIgVHlwZTtcbihmdW5jdGlvbiAoVHlwZSkge1xuICAgIFR5cGVbVHlwZVtcInN0cmluZ1wiXSA9IDBdID0gXCJzdHJpbmdcIjtcbiAgICBUeXBlW1R5cGVbXCJudW1iZXJcIl0gPSAxXSA9IFwibnVtYmVyXCI7XG4gICAgVHlwZVtUeXBlW1wib2JqZWN0XCJdID0gMl0gPSBcIm9iamVjdFwiO1xuICAgIFR5cGVbVHlwZVtcImJvb2xlYW5cIl0gPSAzXSA9IFwiYm9vbGVhblwiO1xuICAgIFR5cGVbVHlwZVtcImRhdGVcIl0gPSA0XSA9IFwiZGF0ZVwiO1xuICAgIFR5cGVbVHlwZVtcImh0bWxcIl0gPSA1XSA9IFwiaHRtbFwiO1xuICAgIFR5cGVbVHlwZVtcImltYWdlXCJdID0gNl0gPSBcImltYWdlXCI7XG4gICAgVHlwZVtUeXBlW1wiZmlsZVwiXSA9IDddID0gXCJmaWxlXCI7XG4gICAgVHlwZVtUeXBlW1wibWFya2Rvd25cIl0gPSA4XSA9IFwibWFya2Rvd25cIjtcbn0pKFR5cGUgfHwgKGV4cG9ydHMuVHlwZSA9IFR5cGUgPSB7fSkpO1xuZnVuY3Rpb24gaXNBcnJheVR5cGUob2JqKSB7XG4gICAgcmV0dXJuIG9iaiAmJiBvYmoudHlwZSA9PT0gJ2FycmF5JyAmJiB0eXBlb2Ygb2JqLml0ZW1zID09PSAnbnVtYmVyJztcbn1cbmV4cG9ydHMuaXNBcnJheVR5cGUgPSBpc0FycmF5VHlwZTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5zdHJpbmdBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLnN0cmluZyxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMubnVtYmVyQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5udW1iZXIsXG59O1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLmJvb2xlYW5BcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmJvb2xlYW4sXG59O1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLmRhdGVBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmRhdGUsXG59O1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLmh0bWxBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmh0bWwsXG59O1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLmltYWdlQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5pbWFnZSxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuZmlsZUFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuZmlsZSxcbn07XG4vKipcbiAqIEVudW1lcmF0aW9uIG9mIHR5cGVzIG9mIGZvcm11bGEgcGFyYW1ldGVycy4gVGhlc2UgZGVzY3JpYmUgQ29kYSB2YWx1ZSB0eXBlcyAoYXMgb3Bwb3NlZCB0byBKYXZhU2NyaXB0IHZhbHVlIHR5cGVzKS5cbiAqL1xudmFyIFBhcmFtZXRlclR5cGU7XG4oZnVuY3Rpb24gKFBhcmFtZXRlclR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgdGV4dCB2YWx1ZS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3RyaW5nXCJdID0gXCJzdHJpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgbnVtYmVyIHZhbHVlLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJOdW1iZXJcIl0gPSBcIm51bWJlclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBib29sZWFuIHZhbHVlLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJCb29sZWFuXCJdID0gXCJib29sZWFuXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIGRhdGUgdmFsdWUgKHdoaWNoIGluY2x1ZGVzIHRpbWUgYW5kIGRhdGV0aW1lIHZhbHVlcykuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkRhdGVcIl0gPSBcImRhdGVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgcmljaCB0ZXh0IHZhbHVlIHRoYXQgc2hvdWxkIGJlIHBhc3NlZCB0byB0aGUgcGFjayBhcyBIVE1MLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJIdG1sXCJdID0gXCJodG1sXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIGltYWdlLiBUaGUgcGFjayBpcyBwYXNzZWQgYW4gaW1hZ2UgVVJMLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJJbWFnZVwiXSA9IFwiaW1hZ2VcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgZmlsZS4gVGhlIHBhY2sgaXMgcGFzc2VkIGEgZmlsZSBVUkwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkZpbGVcIl0gPSBcImZpbGVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgcmljaCB0ZXh0IHZhbHVlIHRoYXQgc2hvdWxkIGJlIHBhc3NlZCB0byB0aGUgcGFjayBhcyBNYXJrZG93bi5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiTWFya2Rvd25cIl0gPSBcIm1hcmtkb3duXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgdGV4dCB2YWx1ZXMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlN0cmluZ0FycmF5XCJdID0gXCJzdHJpbmdBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBTdHJpbmdBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VTdHJpbmdBcnJheVwiXSA9IFwic3BhcnNlU3RyaW5nQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBudW1iZXIgdmFsdWVzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJOdW1iZXJBcnJheVwiXSA9IFwibnVtYmVyQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgTnVtYmVyQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlTnVtYmVyQXJyYXlcIl0gPSBcInNwYXJzZU51bWJlckFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgYm9vbGVhbiB2YWx1ZXMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkJvb2xlYW5BcnJheVwiXSA9IFwiYm9vbGVhbkFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIEJvb2xlYW5BcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VCb29sZWFuQXJyYXlcIl0gPSBcInNwYXJzZUJvb2xlYW5BcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIGRhdGUgdmFsdWVzICh3aGljaCBpbmNsdWRlcyB0aW1lIGFuZCBkYXRldGltZSB2YWx1ZXMpLlxuICAgICAqXG4gICAgICogQ3VycmVudGx5LCB3aGVuIHN1Y2ggYSBwYXJhbWV0ZXIgaXMgdXNlZCB3aXRoIGEgc3luYyB0YWJsZSBmb3JtdWxhIG9yIGFuIGFjdGlvbiBmb3JtdWxhXG4gICAgICogKHtAbGluayBCYXNlRm9ybXVsYURlZi5pc0FjdGlvbn0pLCB3aGljaCB3aWxsIGdlbmVyYXRlIGEgYnVpbGRlciBVSSBmb3Igc2VsZWN0aW5nIHBhcmFtZXRlcnMsIGEgZGF0ZSBhcnJheVxuICAgICAqIHBhcmFtZXRlciB3aWxsIGFsd2F5cyByZW5kZXIgYXMgYSBkYXRlIHJhbmdlIHNlbGVjdG9yLiBBIGRhdGUgcmFuZ2Ugd2lsbCBhbHdheXMgYmUgcGFzc2VkIHRvIGEgcGFjayBmb3JtdWxhXG4gICAgICogYXMgYSBsaXN0IG9mIHR3byBlbGVtZW50cywgdGhlIGJlZ2lubmluZyBvZiB0aGUgcmFuZ2UgYW5kIHRoZSBlbmQgb2YgdGhlIHJhbmdlLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJEYXRlQXJyYXlcIl0gPSBcImRhdGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBEYXRlQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlRGF0ZUFycmF5XCJdID0gXCJzcGFyc2VEYXRlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSByaWNoIHRleHQgdmFsdWVzIHRoYXQgc2hvdWxkIGJlIHBhc3NlZCB0byB0aGUgcGFjayBhcyBIVE1MLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJIdG1sQXJyYXlcIl0gPSBcImh0bWxBcnJheWBcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgSHRtbEFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUh0bWxBcnJheVwiXSA9IFwic3BhcnNlSHRtbEFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgaW1hZ2UgdmFsdWVzLiBUaGUgcGFjayBpcyBwYXNzZWQgYSBsaXN0IG9mIGltYWdlIFVSTHMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkltYWdlQXJyYXlcIl0gPSBcImltYWdlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgSW1hZ2VBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VJbWFnZUFycmF5XCJdID0gXCJzcGFyc2VJbWFnZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgZmlsZSB2YWx1ZXMuIFRoZSBwYWNrIGlzIHBhc3NlZCBhIGxpc3Qgb2YgZmlsZSBVUkxzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJGaWxlQXJyYXlcIl0gPSBcImZpbGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBGaWxlQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlRmlsZUFycmF5XCJdID0gXCJzcGFyc2VGaWxlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSByaWNoIHRleHQgdmFsdWVzIHRoYXQgc2hvdWxkIGJlIHBhc3NlZCB0byB0aGUgcGFjayBhcyBNYXJrZG93bi5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiTWFya2Rvd25BcnJheVwiXSA9IFwibWFya2Rvd25BcnJheWBcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgTWFya2Rvd25BcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VNYXJrZG93bkFycmF5XCJdID0gXCJzcGFyc2VNYXJrZG93bkFycmF5XCI7XG59KShQYXJhbWV0ZXJUeXBlIHx8IChleHBvcnRzLlBhcmFtZXRlclR5cGUgPSBQYXJhbWV0ZXJUeXBlID0ge30pKTtcbmV4cG9ydHMuUGFyYW1ldGVyVHlwZUlucHV0TWFwID0ge1xuICAgIFtQYXJhbWV0ZXJUeXBlLlN0cmluZ106IFR5cGUuc3RyaW5nLFxuICAgIFtQYXJhbWV0ZXJUeXBlLk51bWJlcl06IFR5cGUubnVtYmVyLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkJvb2xlYW5dOiBUeXBlLmJvb2xlYW4sXG4gICAgW1BhcmFtZXRlclR5cGUuRGF0ZV06IFR5cGUuZGF0ZSxcbiAgICBbUGFyYW1ldGVyVHlwZS5IdG1sXTogVHlwZS5odG1sLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkltYWdlXTogVHlwZS5pbWFnZSxcbiAgICBbUGFyYW1ldGVyVHlwZS5GaWxlXTogVHlwZS5maWxlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLk1hcmtkb3duXTogVHlwZS5tYXJrZG93bixcbiAgICBbUGFyYW1ldGVyVHlwZS5TdHJpbmdBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuc3RyaW5nIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuTnVtYmVyQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLm51bWJlciB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkJvb2xlYW5BcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuYm9vbGVhbiB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkRhdGVBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuZGF0ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkh0bWxBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaHRtbCB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkltYWdlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmltYWdlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuRmlsZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5maWxlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuTWFya2Rvd25BcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubWFya2Rvd24gfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VTdHJpbmdBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuc3RyaW5nLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlTnVtYmVyQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLm51bWJlciwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZUJvb2xlYW5BcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuYm9vbGVhbiwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZURhdGVBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuZGF0ZSwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZUh0bWxBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaHRtbCwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZUltYWdlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmltYWdlLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlRmlsZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5maWxlLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlTWFya2Rvd25BcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubWFya2Rvd24sIGFsbG93RW1wdHk6IHRydWUgfSxcbn07XG4vKipcbiAqIEVudW1lcmF0aW9uIG9mIHJlcXVpcmVtZW50IHN0YXRlcyBmb3Igd2hldGhlciBhIGdpdmVuIGZvcm11bGEgb3Igc3luYyB0YWJsZSByZXF1aXJlc1xuICogYSBjb25uZWN0aW9uIChhY2NvdW50KSB0byB1c2UuXG4gKi9cbnZhciBDb25uZWN0aW9uUmVxdWlyZW1lbnQ7XG4oZnVuY3Rpb24gKENvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGlzIGJ1aWxkaW5nIGJsb2NrIGRvZXMgbm90IG1ha2UgdXNlIG9mIGFuIGFjY291bnQuXG4gICAgICovXG4gICAgQ29ubmVjdGlvblJlcXVpcmVtZW50W1wiTm9uZVwiXSA9IFwibm9uZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGF0IHRoaXMgYnVpbGRpbmcgYmxvY2sgY2FuIGJlIHVzZWQgd2l0aCBvciB3aXRob3V0IGFuIGFjY291bnQuXG4gICAgICpcbiAgICAgKiBBbiBvcHRpb25hbCBwYXJhbWV0ZXIgd2lsbCBiZSBhZGRlZCB0byB0aGUgZm9ybXVsYSAob3Igc3luYyBmb3JtdWxhKSBmb3IgdGhlIGNhbGxpbmcgdXNlclxuICAgICAqIHRvIHNwZWNpZnkgYW4gYWNjb3VudCB0byB1c2UuXG4gICAgICovXG4gICAgQ29ubmVjdGlvblJlcXVpcmVtZW50W1wiT3B0aW9uYWxcIl0gPSBcIm9wdGlvbmFsXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoYXQgdGhpcyBidWlsZGluZyBibG9jayBtdXN0IGJlIHVzZWQgd2l0aCBhbiBhY2NvdW50LlxuICAgICAqXG4gICAgICogQSByZXF1aXJlZCBwYXJhbWV0ZXIgd2lsbCBiZSBhZGRlZCB0byB0aGUgZm9ybXVsYSAob3Igc3luYyBmb3JtdWxhKSBmb3IgdGhlIGNhbGxpbmcgdXNlclxuICAgICAqIHRvIHNwZWNpZnkgYW4gYWNjb3VudCB0byB1c2UuXG4gICAgICovXG4gICAgQ29ubmVjdGlvblJlcXVpcmVtZW50W1wiUmVxdWlyZWRcIl0gPSBcInJlcXVpcmVkXCI7XG59KShDb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgKGV4cG9ydHMuQ29ubmVjdGlvblJlcXVpcmVtZW50ID0gQ29ubmVjdGlvblJlcXVpcmVtZW50ID0ge30pKTtcbi8qKiBAZGVwcmVjYXRlZCB1c2UgYENvbm5lY3Rpb25SZXF1aXJlbWVudGAgaW5zdGVhZCAqL1xudmFyIE5ldHdvcmtDb25uZWN0aW9uO1xuKGZ1bmN0aW9uIChOZXR3b3JrQ29ubmVjdGlvbikge1xuICAgIE5ldHdvcmtDb25uZWN0aW9uW1wiTm9uZVwiXSA9IFwibm9uZVwiO1xuICAgIE5ldHdvcmtDb25uZWN0aW9uW1wiT3B0aW9uYWxcIl0gPSBcIm9wdGlvbmFsXCI7XG4gICAgTmV0d29ya0Nvbm5lY3Rpb25bXCJSZXF1aXJlZFwiXSA9IFwicmVxdWlyZWRcIjtcbn0pKE5ldHdvcmtDb25uZWN0aW9uIHx8IChleHBvcnRzLk5ldHdvcmtDb25uZWN0aW9uID0gTmV0d29ya0Nvbm5lY3Rpb24gPSB7fSkpO1xuLyoqIFRoZSBIVFRQIG1ldGhvZHMgKHZlcmJzKSBzdXBwb3J0ZWQgYnkgdGhlIGZldGNoZXIuICovXG5leHBvcnRzLlZhbGlkRmV0Y2hNZXRob2RzID0gWydHRVQnLCAnUEFUQ0gnLCAnUE9TVCcsICdQVVQnLCAnREVMRVRFJywgJ0hFQUQnXTtcbi8qKlxuICogVE9ETyhwYXRyaWNrKTogVW5oaWRlIHRoaXNcbiAqIEBoaWRkZW5cbiAqL1xudmFyIFBlcm1pc3Npb25TeW5jTW9kZTtcbihmdW5jdGlvbiAoUGVybWlzc2lvblN5bmNNb2RlKSB7XG4gICAgUGVybWlzc2lvblN5bmNNb2RlW1wiUGVyc29uYWxcIl0gPSBcIlBlcnNvbmFsXCI7XG4gICAgUGVybWlzc2lvblN5bmNNb2RlW1wiUGVybWlzc2lvbkF3YXJlXCJdID0gXCJQZXJtaXNzaW9uQXdhcmVcIjtcbn0pKFBlcm1pc3Npb25TeW5jTW9kZSB8fCAoZXhwb3J0cy5QZXJtaXNzaW9uU3luY01vZGUgPSBQZXJtaXNzaW9uU3luY01vZGUgPSB7fSkpO1xudmFyIEludm9jYXRpb25FcnJvclR5cGU7XG4oZnVuY3Rpb24gKEludm9jYXRpb25FcnJvclR5cGUpIHtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiVGltZW91dFwiXSA9IFwiVGltZW91dFwiO1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJSZXNwb25zZVRvb0xhcmdlXCJdID0gXCJSZXNwb25zZVRvb0xhcmdlXCI7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIkh0dHBTdGF0dXNFcnJvclwiXSA9IFwiSHR0cFN0YXR1c0Vycm9yXCI7XG4gICAgLyoqXG4gICAgICogQ291bGQgbWVhbiAzcmQgcGFydHkgQVBJIHJhdGUgbGltaXQgb3IgYSByYXRlIGxpbWl0IGltcG9zZWQgYnkgQ29kYS5cbiAgICAgKi9cbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiUmF0ZUxpbWl0RXhjZWVkZWRcIl0gPSBcIlJhdGVMaW1pdEV4Y2VlZGVkXCI7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIlVua25vd25cIl0gPSBcIlVua25vd25cIjtcbn0pKEludm9jYXRpb25FcnJvclR5cGUgfHwgKGV4cG9ydHMuSW52b2NhdGlvbkVycm9yVHlwZSA9IEludm9jYXRpb25FcnJvclR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUT0RPKHBhdHJpY2spOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgSW52b2NhdGlvblNvdXJjZTtcbihmdW5jdGlvbiAoSW52b2NhdGlvblNvdXJjZSkge1xuICAgIEludm9jYXRpb25Tb3VyY2VbXCJCcmFpblwiXSA9IFwiQnJhaW5cIjtcbiAgICBJbnZvY2F0aW9uU291cmNlW1wiRG9jXCJdID0gXCJEb2NcIjtcbiAgICBJbnZvY2F0aW9uU291cmNlW1wiTmF0aXZlSW50ZWdyYXRpb25cIl0gPSBcIk5hdGl2ZUludGVncmF0aW9uXCI7XG59KShJbnZvY2F0aW9uU291cmNlIHx8IChleHBvcnRzLkludm9jYXRpb25Tb3VyY2UgPSBJbnZvY2F0aW9uU291cmNlID0ge30pKTtcbi8qKlxuICogQSBmdW5jdGlvbiB0byBjaGVjayBpZiBhIGdpdmVuIHtAbGluayBFeGVjdXRpb25Db250ZXh0fSBpcyBhIHtAbGluayBTeW5jRXhlY3V0aW9uQ29udGV4dH0uXG4gKi9cbmZ1bmN0aW9uIGlzU3luY0V4ZWN1dGlvbkNvbnRleHQoY29udGV4dCkge1xuICAgIHJldHVybiBjb250ZXh0Lmhhc093blByb3BlcnR5KCdzeW5jJykgJiYgY29udGV4dC5oYXNPd25Qcm9wZXJ0eSgnc3luY1N0YXRlU2VydmljZScpO1xufVxuZXhwb3J0cy5pc1N5bmNFeGVjdXRpb25Db250ZXh0ID0gaXNTeW5jRXhlY3V0aW9uQ29udGV4dDtcbi8vIEEgbWFwcGluZyBleGlzdHMgaW4gY29kYSB0aGF0IGFsbG93cyB0aGVzZSB0byBzaG93IHVwIGluIHRoZSBVSS5cbi8vIElmIGFkZGluZyBuZXcgdmFsdWVzIGhlcmUsIGFkZCB0aGVtIHRvIHRoYXQgbWFwcGluZyBhbmQgdmljZSB2ZXJzYS5cbi8qKlxuICogU3BlY2lhbCBcImxpdmVcIiBkYXRlIHJhbmdlIHZhbHVlcyB0aGF0IGNhbiBiZSB1c2VkIGFzIHRoZSB7QGxpbmsgUGFyYW1EZWYuc3VnZ2VzdGVkVmFsdWV9XG4gKiBmb3IgYSBkYXRlIGFycmF5IHBhcmFtZXRlci5cbiAqXG4gKiBEYXRlIGFycmF5IHBhcmFtZXRlcnMgYXJlIG1lYW50IHRvIHJlcHJlc2VudCBkYXRlIHJhbmdlcy4gQSBkYXRlIHJhbmdlIGNhblxuICogYmUgYSBmaXhlZCByYW5nZSwgZS5nLiBBcHJpbCAxLCAyMDIwIC0gTWF5IDE1LCAyMDIwLCBvciBpdCBjYW4gYmUgYSBcImxpdmVcIlxuICogcmFuZ2UsIGxpa2UgXCJsYXN0IDMwIGRheXNcIi5cbiAqXG4gKiBBdCBleGVjdXRpb24gdGltZSwgYSBkYXRlIHJhbmdlIHdpbGwgYWx3YXlzIGJlIHBhc3NlZCB0byBhIHBhY2sgYXMgYW5cbiAqIGFycmF5IG9mIHR3byBzcGVjaWZpYyBkYXRlcywgYnV0IGZvciBtYW55IHVzZSBjYXNlcywgaXQgaXMgbmVjZXNzYXJ5XG4gKiB0byBwcm92aWRlIGEgZGVmYXVsdCB2YWx1ZSB0aGF0IGlzIGEgXCJsaXZlXCIgcmFuZ2UgcmF0aGVyIHRoYW4gaGFyZGNvZGVkXG4gKiBvbmUuIEZvciBleGFtcGxlLCBpZiB5b3VyIHBhY2sgaGFzIGEgdGFibGUgdGhhdCBzeW5jcyByZWNlbnQgZW1haWxzLFxuICogeW91IG1pZ2h0IHdhbnQgdG8gaGF2ZSBhIGRhdGUgcmFuZ2UgcGFyYW1ldGVyIHRoYXQgZGVmYXVsdCB0b1xuICogXCJsYXN0IDcgZGF5c1wiLiBEZWZhdWx0aW5nIHRvIGEgaGFyZGNvZGVkIGRhdGUgcmFuZ2Ugd291bGQgbm90IGJlIHVzZWZ1bFxuICogYW5kIHJlcXVpcmluZyB0aGUgdXNlciB0byBhbHdheXMgc3BlY2lmeSBhIGRhdGUgcmFuZ2UgbWF5IGJlIGluY29udmVuaWVudC5cbiAqL1xudmFyIFByZWNhbm5lZERhdGVSYW5nZTtcbihmdW5jdGlvbiAoUHJlY2FubmVkRGF0ZVJhbmdlKSB7XG4gICAgLy8gUGFzdFxuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlllc3RlcmRheVwiXSA9IFwieWVzdGVyZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDdEYXlzXCJdID0gXCJsYXN0XzdfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QzMERheXNcIl0gPSBcImxhc3RfMzBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q5MERheXNcIl0gPSBcImxhc3RfOTBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QxODBEYXlzXCJdID0gXCJsYXN0XzE4MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDM2NURheXNcIl0gPSBcImxhc3RfMzY1X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0V2Vla1wiXSA9IFwibGFzdF93ZWVrXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdE1vbnRoXCJdID0gXCJsYXN0X21vbnRoXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDNNb250aHNcIl0gPSBcImxhc3RfM19tb250aHNcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0Nk1vbnRoc1wiXSA9IFwibGFzdF82X21vbnRoc1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3RZZWFyXCJdID0gXCJsYXN0X3llYXJcIjtcbiAgICAvLyBQcmVzZW50XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVG9kYXlcIl0gPSBcInRvZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVGhpc1dlZWtcIl0gPSBcInRoaXNfd2Vla1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRoaXNNb250aFwiXSA9IFwidGhpc19tb250aFwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlllYXJUb0RhdGVcIl0gPSBcInllYXJfdG9fZGF0ZVwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRoaXNZZWFyXCJdID0gXCJ0aGlzX3llYXJcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0N0FuZE5leHQ3RGF5c1wiXSA9IFwibGFzdF83X2FuZF9uZXh0XzdfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QzMEFuZE5leHQzMERheXNcIl0gPSBcImxhc3RfMzBfYW5kX25leHRfMzBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q5MEFuZE5leHQ5MERheXNcIl0gPSBcImxhc3RfOTBfYW5kX25leHRfOTBfZGF5c1wiO1xuICAgIC8vIEZ1dHVyZVxuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRvbW9ycm93XCJdID0gXCJ0b21vcnJvd1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQ3RGF5c1wiXSA9IFwibmV4dF83X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0MzBEYXlzXCJdID0gXCJuZXh0XzMwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0OTBEYXlzXCJdID0gXCJuZXh0XzkwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0MTgwRGF5c1wiXSA9IFwibmV4dF8xODBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQzNjVEYXlzXCJdID0gXCJuZXh0XzM2NV9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dFdlZWtcIl0gPSBcIm5leHRfd2Vla1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHRNb250aFwiXSA9IFwibmV4dF9tb250aFwiO1xuICAgIC8qKiBAZGVwcmVjYXRlZCAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQzTW9udGhzXCJdID0gXCJuZXh0XzNfbW9udGhzXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDZNb250aHNcIl0gPSBcIm5leHRfNl9tb250aHNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0WWVhclwiXSA9IFwibmV4dF95ZWFyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgZGF0ZSByYW5nZSBiZWdpbm5pbmcgaW4gdGhlIHZlcnkgZGlzdGFudCBwYXN0IChlLmcuIDEvMS8xLCBha2EgMSBBLkQuKVxuICAgICAqIGFuZCBlbmRpbmcgaW4gdGhlIGRpc3RhbnQgZnV0dXJlIChlLmcuIDEyLzMxLzM5OTkpLiBFeGFjdCBkYXRlcyBhcmUgc3ViamVjdCB0byBjaGFuZ2UuXG4gICAgICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiRXZlcnl0aGluZ1wiXSA9IFwiZXZlcnl0aGluZ1wiO1xufSkoUHJlY2FubmVkRGF0ZVJhbmdlIHx8IChleHBvcnRzLlByZWNhbm5lZERhdGVSYW5nZSA9IFByZWNhbm5lZERhdGVSYW5nZSA9IHt9KSk7XG4vKipcbiAqIFRoZSBzZXQgb2YgZGF0ZSByYW5nZXMgd2hvc2UgZW5kIGRhdGVzIGFyZSB0b2RheS5cbiAqL1xuZXhwb3J0cy5VbnRpbE5vd0RhdGVSYW5nZXMgPSBbXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLlRvZGF5LFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5MYXN0N0RheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3QzMERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3Q5MERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3QxODBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5MYXN0MzY1RGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuWWVhclRvRGF0ZSxcbl07XG4vKipcbiAqIFRoZSBzZXQgb2YgZGF0ZSByYW5nZXMgdGhhdCBhcmUgdXNlZnVsIGZvciBmaWx0ZXJpbmcgZGF0YXNldHMgdGhhdCBkb24ndCBpbmNsdWRlXG4gKiBmdXR1cmUgZGF0ZXMuXG4gKi9cbmV4cG9ydHMuUGFzdExpdmVEYXRlUmFuZ2VzID0gW1xuICAgIC4uLmV4cG9ydHMuVW50aWxOb3dEYXRlUmFuZ2VzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5ZZXN0ZXJkYXksXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3RXZWVrLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5MYXN0TW9udGgsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3RZZWFyLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5UaGlzV2VlayxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuVGhpc01vbnRoLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5UaGlzWWVhcixcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuRXZlcnl0aGluZyxcbl07XG4vKipcbiAqIFRoZSBzZXQgb2YgZGF0ZSByYW5nZXMgd2hvc2Ugc3RhcnQgZGF0ZXMgYXJlIHRvZGF5LlxuICovXG5leHBvcnRzLkZyb21Ob3dEYXRlUmFuZ2VzID0gW1xuICAgIFByZWNhbm5lZERhdGVSYW5nZS5Ub2RheSxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTmV4dDdEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0MzBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0OTBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0MTgwRGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTmV4dDM2NURheXMsXG5dO1xuLyoqXG4gKiBTb21lIEFQSXMgcmVxdWlyZSByZWxhdGl2ZSBkYXRlcyBvbmx5LCBhc3N1bWluZyBcIm5vd1wiIGFzIGVpdGhlciB0aGUgc3RhcnQgb3IgZW5kIG9mIHRoZSBlZmZlY3RpdmUgcmFuZ2UuXG4gKiBCZWZvcmUgd2Ugc3VwcG9ydGVkIHtAbGluayBQYXJhbURlZi5hbGxvd2VkUHJlc2V0VmFsdWVzfSwgc29tZSBwYWNrcyBkZWNpZGVkIHRvIHVzZSBhIERhdGUgcGFyYW1ldGVyXG4gKiBmb3IgYW4gaW5wdXQgbGlrZSB0aGlzLCBiZWNhdXNlIG5vdCBhbGwge0BsaW5rIFByZWNhbm5lZERhdGVSYW5nZX0gdmFsdWVzIHdlcmUgdmFsaWQuXG4gKlxuICogV2Ugd2FudCBzdWNoIHBhY2tzIHRvIGJlIGFibGUgdG8gdXNlIHJlbGF0aXZlIGRhdGUgcmFuZ2VzIHdpdGhvdXQgbmVlZGluZyB0byBjaGFuZ2UgdGhlaXJcbiAqIHBhcmFtZXRlciB0eXBlLCB0byBtYWludGFpbiBiYWNrd2FyZHMgY29tcGF0aWJpbGl0eS5cbiAqL1xudmFyIFByZWNhbm5lZERhdGU7XG4oZnVuY3Rpb24gKFByZWNhbm5lZERhdGUpIHtcbiAgICBQcmVjYW5uZWREYXRlW1wiVG9kYXlcIl0gPSBcInRvZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIlllc3RlcmRheVwiXSA9IFwieWVzdGVyZGF5XCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIlRvbW9ycm93XCJdID0gXCJ0b21vcnJvd1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWdvN1wiXSA9IFwiN19kYXlzX2Fnb1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWdvMzBcIl0gPSBcIjMwX2RheXNfYWdvXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBZ285MFwiXSA9IFwiOTBfZGF5c19hZ29cIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FnbzE4MFwiXSA9IFwiMTgwX2RheXNfYWdvXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBZ28zNjVcIl0gPSBcIjM2NV9kYXlzX2Fnb1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQ3XCJdID0gXCI3X2RheXNfYWhlYWRcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FoZWFkMzBcIl0gPSBcIjMwX2RheXNfYWhlYWRcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FoZWFkOTBcIl0gPSBcIjkwX2RheXNfYWhlYWRcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FoZWFkMTgwXCJdID0gXCIxODBfZGF5c19haGVhZFwiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQzNjVcIl0gPSBcIjM2NV9kYXlzX2FoZWFkXCI7XG59KShQcmVjYW5uZWREYXRlIHx8IChleHBvcnRzLlByZWNhbm5lZERhdGUgPSBQcmVjYW5uZWREYXRlID0ge30pKTtcbmV4cG9ydHMuQWxsUHJlY2FubmVkRGF0ZXMgPSBPYmplY3QudmFsdWVzKFByZWNhbm5lZERhdGUpO1xuLyoqXG4gKiBUaGUgc2V0IG9mIGxpdmUvcHJlY2FubmVkIGRhdGVzIHRoYXQgYXJlIHRvZGF5IG9yIGVhcmxpZXIuXG4gKi9cbmV4cG9ydHMuUGFzdExpdmVEYXRlcyA9IFtcbiAgICBQcmVjYW5uZWREYXRlLlRvZGF5LFxuICAgIFByZWNhbm5lZERhdGUuWWVzdGVyZGF5LFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FnbzcsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvMzAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvOTAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvMTgwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FnbzM2NSxcbl07XG4vKipcbiAqIFRoZSBzZXQgb2YgbGl2ZS9wcmVjYW5uZWQgZGF0ZXMgdGhhdCBhcmUgdG9kYXkgb3IgbGF0ZXIuXG4gKi9cbmV4cG9ydHMuRnV0dXJlTGl2ZURhdGVzID0gW1xuICAgIFByZWNhbm5lZERhdGUuVG9kYXksXG4gICAgUHJlY2FubmVkRGF0ZS5Ub21vcnJvdyxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBaGVhZDcsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWhlYWQzMCxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBaGVhZDkwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FoZWFkMTgwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FoZWFkMzY1LFxuXTtcbi8qKlxuICogQW4gZW51bSBkZWZpbmluZyBzcGVjaWFsIHR5cGVzIG9wdGlvbnMgaGFuZGxpbmcgZm9yIHByb3BlcnRpZXMuXG4gKi9cbnZhciBPcHRpb25zVHlwZTtcbihmdW5jdGlvbiAoT3B0aW9uc1R5cGUpIHtcbiAgICAvLyBUaGVzZSBhcmUgc3BlY2lhbCBzZW50aW5lbCB2YWx1ZXMgZm9yIHByb3BlcnR5IG9wdGlvbnMgZnVuY3Rpb25zIHRoYXQgYXJlbid0IG5hbWVkXG4gICAgLy8gYWZ0ZXIgdXNlci1kZWZpbmVkIHNjaGVtYSBwcm9wZXJ0aWVzLiBNYWtlIHN1cmUgdGhlIHZhbHVlcyBhcmVuJ3QgbGlrZWx5IHRvIGNvbGxpZGUgd2l0aFxuICAgIC8vIHVzZXItZGVmaW5lZCBwcm9wZXJ0aWVzLlxuICAgIC8qKlxuICAgICAqIFRoZSBwcm9wZXJ0eSdzIG9wdGlvbnMgc2hvdWxkIGJlIGdlbmVyYXRlZCBieSB0aGUgc3luYyB0YWJsZSdzXG4gICAgICoge0BsaW5rIER5bmFtaWNTeW5jVGFibGVPcHRpb25zLnByb3BlcnR5T3B0aW9uc30gZnVuY3Rpb24uXG4gICAgICovXG4gICAgT3B0aW9uc1R5cGVbXCJEeW5hbWljXCJdID0gXCJfX2NvZGFfZHluYW1pY19fXCI7XG59KShPcHRpb25zVHlwZSB8fCAoZXhwb3J0cy5PcHRpb25zVHlwZSA9IE9wdGlvbnNUeXBlID0ge30pKTtcbnZhciBUYWJsZVJvbGU7XG4oZnVuY3Rpb24gKFRhYmxlUm9sZSkge1xuICAgIFRhYmxlUm9sZVtcIlVzZXJzXCJdID0gXCJ1c2Vyc1wiO1xuICAgIFRhYmxlUm9sZVtcIkdyb3VwTWVtYmVyc1wiXSA9IFwiZ3JvdXBNZW1iZXJzXCI7XG59KShUYWJsZVJvbGUgfHwgKGV4cG9ydHMuVGFibGVSb2xlID0gVGFibGVSb2xlID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZW5zdXJlTmV2ZXIgPSBleHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGV4cG9ydHMuZW5zdXJlVW5yZWFjaGFibGUgPSB2b2lkIDA7XG5jb25zdCBhcGlfMSA9IHJlcXVpcmUoXCIuLi9hcGlcIik7XG4vKipcbiAqIEhlbHBlciBmb3IgVHlwZVNjcmlwdCB0byBtYWtlIHN1cmUgdGhhdCBoYW5kbGluZyBvZiBjb2RlIGZvcmtzIGlzIGV4aGF1c3RpdmUsXG4gKiBtb3N0IGNvbW1vbmx5IHdpdGggYSBgc3dpdGNoYCBzdGF0ZW1lbnQuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZW51bSBNeUVudW0ge1xuICogICBGb28gPSAnRm9vJyxcbiAqICAgQmFyID0gJ0JhcicsXG4gKiB9XG4gKlxuICogZnVuY3Rpb24gaGFuZGxlRW51bSh2YWx1ZTogTXlFbnVtKSB7XG4gKiAgIHN3aXRjaCh2YWx1ZSkge1xuICogICAgIGNhc2UgTXlFbnVtLkZvbzpcbiAqICAgICAgIHJldHVybiAnZm9vJztcbiAqICAgICBjYXNlIE15RW51bS5CYXI6XG4gKiAgICAgICByZXR1cm4gJ2Jhcic7XG4gKiAgICAgZGVmYXVsdDpcbiAqICAgICAgIC8vIFRoaXMgY29kZSBpcyB1bnJlYWNoYWJsZSBzaW5jZSB0aGUgdHdvIGNhc2VzIGFib3ZlIGFyZSBleGhhdXN0aXZlLlxuICogICAgICAgLy8gSG93ZXZlciwgaWYgYSB0aGlyZCB2YWx1ZSB3ZXJlIGFkZGVkIHRvIE15RW51bSwgVHlwZVNjcmlwdCB3b3VsZCBmbGFnXG4gKiAgICAgICAvLyBhbiBlcnJvciBhdCB0aGlzIGxpbmUsIGluZm9ybWluZyB5b3UgdGhhdCB5b3UgbmVlZCB0byB1cGRhdGUgdGhpcyBwaWVjZSBvZiBjb2RlLlxuICogICAgICAgcmV0dXJuIGVuc3VyZVVucmVhY2hhYmxlKHZhbHVlKTtcbiAqICAgfVxuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZVVucmVhY2hhYmxlKHZhbHVlLCBtZXNzYWdlKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKG1lc3NhZ2UgfHwgYFVucmVhY2hhYmxlIGNvZGUgaGl0IHdpdGggdmFsdWUgJHtTdHJpbmcodmFsdWUpfWApO1xufVxuZXhwb3J0cy5lbnN1cmVVbnJlYWNoYWJsZSA9IGVuc3VyZVVucmVhY2hhYmxlO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHZhbHVlIGlzIGEgc3RyaW5nLCBhbmQgaXMgbm90IHRoZSBlbXB0eSBzdHJpbmcuXG4gKiBJZiB0aGUgdmFsdWUgaXMgbm90IGEgc3RyaW5nIG9yIGlzIGVtcHR5LCBhbiBlcnJvciB3aWxsIGJlIHJhaXNlZCBhdCBydW50aW1lLlxuICovXG5mdW5jdGlvbiBlbnN1cmVOb25FbXB0eVN0cmluZyh2YWx1ZSwgbWVzc2FnZSkge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdzdHJpbmcnIHx8IHZhbHVlLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgYEV4cGVjdGVkIG5vbi1lbXB0eSBzdHJpbmcgZm9yICR7U3RyaW5nKHZhbHVlKX1gKTtcbiAgICB9XG4gICAgcmV0dXJuIHZhbHVlO1xufVxuZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGVuc3VyZU5vbkVtcHR5U3RyaW5nO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHZhbHVlIGlzIGRlZmluZWQsIHRoYXQgaXMsIGlzIG5laXRoZXIgYHVuZGVmaW5lZGAgbm9yIGBudWxsYC5cbiAqIElmIHRoZSB2YWx1ZSBpcyBgdW5kZWZpbmVkYCBvciBgbnVsbGAsIGFuIGVycm9yIHdpbGwgYmUgcmFpc2VkIGF0IHJ1bnRpbWUuXG4gKlxuICogVGhpcyBpcyB0eXBpY2FsbHkgdXNlZCB0byBpbmZvcm0gVHlwZVNjcmlwdCB0aGF0IHlvdSBleHBlY3QgYSBnaXZlbiB2YWx1ZSB0byBhbHdheXMgZXhpc3QuXG4gKiBDYWxsaW5nIHRoaXMgZnVuY3Rpb24gcmVmaW5lcyBhIHR5cGUgdGhhdCBjYW4gb3RoZXJ3aXNlIGJlIG51bGwgb3IgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBlbnN1cmVFeGlzdHModmFsdWUsIG1lc3NhZ2UpIHtcbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAndW5kZWZpbmVkJyB8fCB2YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgYEV4cGVjdGVkIHZhbHVlIGZvciAke1N0cmluZyh2YWx1ZSl9YCk7XG4gICAgfVxuICAgIHJldHVybiB2YWx1ZTtcbn1cbmV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZW5zdXJlRXhpc3RzO1xuZnVuY3Rpb24gZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSB7XG4gICAgcmV0dXJuIG1lc3NhZ2UgPyBhcGlfMS5Vc2VyVmlzaWJsZUVycm9yIDogRXJyb3I7XG59XG4vKipcbiAqIEhlbHBlciB0byBhcHBseSBhIFR5cGVTY3JpcHQgYXNzZXJ0aW9uIHRvIHN1YnNlcXVlbnQgY29kZS4gVHlwZVNjcmlwdCBjYW4gaW5mZXJcbiAqIHR5cGUgaW5mb3JtYXRpb24gZnJvbSBtYW55IGV4cHJlc3Npb25zLCBhbmQgdGhpcyBoZWxwZXIgYXBwbGllcyB0aG9zZSBpbmZlcmVuY2VzXG4gKiB0byBhbGwgY29kZSB0aGF0IGZvbGxvd3MgY2FsbCB0byB0aGlzIGZ1bmN0aW9uLlxuICpcbiAqIFNlZSBodHRwczovL3d3dy50eXBlc2NyaXB0bGFuZy5vcmcvZG9jcy9oYW5kYm9vay9yZWxlYXNlLW5vdGVzL3R5cGVzY3JpcHQtMy03Lmh0bWwjYXNzZXJ0aW9uLWZ1bmN0aW9uc1xuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGZ1bmN0aW9uIGZvbyh2YWx1ZTogc3RyaW5nIHwgbnVtYmVyKSB7XG4gKiAgIGFzc2VydENvbmR0aW9uKHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycpO1xuICogICAvLyBUeXBlU2NyaXB0IHdvdWxkIG90aGVyd2lzZSBjb21wYWxpbiwgYmVjYXVzZSBgdmFsdWVgIGNvdWxkIGhhdmUgYmVlbiBudW1iZXIsXG4gKiAgIC8vIGJ1dCB0aGUgYWJvdmUgYXNzZXJ0aW9uIHJlZmluZXMgdGhlIHR5cGUgYmFzZWQgb24gdGhlIGB0eXBlb2ZgIGV4cHJlc3Npb24uXG4gKiAgIHJldHVybiB2YWx1ZS50b1VwcGVyQ2FzZSgpO1xuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIGFzc2VydENvbmRpdGlvbihjb25kaXRpb24sIG1lc3NhZ2UpIHtcbiAgICBpZiAoIWNvbmRpdGlvbikge1xuICAgICAgICB0aHJvdyBuZXcgKGdldEVycm9yQ29uc3RydWN0b3IobWVzc2FnZSkpKG1lc3NhZ2UgfHwgJ0Fzc2VydGlvbiBmYWlsZWQnKTtcbiAgICB9XG59XG5leHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGFzc2VydENvbmRpdGlvbjtcbi8qKlxuICogSGVscGVyIHRvIGNoZWNrIHRoYXQgYSBnaXZlbiB0eXBlIGlzIGVtcHR5L25ldmVyIGF0IGNvbXBpbGUgdGltZS5cbiAqIEluIHBhcnRpY3VsYXIsIHVzZWZ1bCB0byBjaGVjayB3aGV0aGVyIGEgZ2l2ZW4gYSBvYmplY3QgaXMgZW1wdHkgdmlhIGBlbnN1cmVOZXZlcjxrZXlvZiB0eXBlb2Ygb2JqPigpYC5cbiAqL1xuZnVuY3Rpb24gZW5zdXJlTmV2ZXIoXykgeyB9XG5leHBvcnRzLmVuc3VyZU5ldmVyID0gZW5zdXJlTmV2ZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmlzUHJvbWlzZSA9IGV4cG9ydHMuZGVlcENvcHkgPSBleHBvcnRzLmlzTmlsID0gZXhwb3J0cy5pc0RlZmluZWQgPSBleHBvcnRzLmRlZXBGcmVlemUgPSB2b2lkIDA7XG5mdW5jdGlvbiBkZWVwRnJlZXplKG9iaikge1xuICAgIE9iamVjdC5mcmVlemUob2JqKTtcbiAgICBmb3IgKGNvbnN0IGsgb2YgT2JqZWN0LmtleXMob2JqKSkge1xuICAgICAgICBjb25zdCBrZXkgPSBrO1xuICAgICAgICBjb25zdCB2YWx1ZSA9IG9ialtrZXldO1xuICAgICAgICBpZiAodmFsdWUgIT09IG51bGwgJiYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIHZhbHVlID09PSAnZnVuY3Rpb24nKSAmJiAhT2JqZWN0LmlzRnJvemVuKHZhbHVlKSkge1xuICAgICAgICAgICAgZGVlcEZyZWV6ZSh2YWx1ZSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG9iajtcbn1cbmV4cG9ydHMuZGVlcEZyZWV6ZSA9IGRlZXBGcmVlemU7XG4vKipcbiAqIFJldHVybnMgd2hldGhlciB0aGUgdmFsdWUgaXMgYWN0dWFsbHkgZGVmaW5lZCwgaS5lLiBpcyBhbnl0aGluZyBvdGhlciB0aGFuIG51bGwgb3IgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBpc0RlZmluZWQob2JqKSB7XG4gICAgcmV0dXJuICFpc05pbChvYmopO1xufVxuZXhwb3J0cy5pc0RlZmluZWQgPSBpc0RlZmluZWQ7XG4vKipcbiAqIFJldHVybnMgd2hldGhlciB0aGUgdmFsdWUgaGFzIG5vdCBiZWVuIGRlZmluZWQsIGkuZS4gaXMgbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGlzTmlsKG9iaikge1xuICAgIHJldHVybiB0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJyB8fCBvYmogPT09IG51bGw7XG59XG5leHBvcnRzLmlzTmlsID0gaXNOaWw7XG5mdW5jdGlvbiBkZWVwQ29weShvYmopIHtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShKU09OLnN0cmluZ2lmeShvYmopKTtcbn1cbmV4cG9ydHMuZGVlcENvcHkgPSBkZWVwQ29weTtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBpcyBhIFByb21pc2UuXG4gKi9cbmZ1bmN0aW9uIGlzUHJvbWlzZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmICd0aGVuJyBpbiBvYmo7XG59XG5leHBvcnRzLmlzUHJvbWlzZSA9IGlzUHJvbWlzZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMucG9zdFNldHVwTWV0YWRhdGFIZWxwZXIgPSBleHBvcnRzLnNldEVuZHBvaW50RGVmSGVscGVyID0gZXhwb3J0cy5zZXRFbmRwb2ludEhlbHBlciA9IGV4cG9ydHMucGFyYW1EZWZIZWxwZXIgPSBleHBvcnRzLm9iamVjdFNjaGVtYUhlbHBlciA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4uL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi4vaGVscGVycy9lbnN1cmVcIik7XG5mdW5jdGlvbiBvYmplY3RTY2hlbWFIZWxwZXIoc2NoZW1hKSB7XG4gICAgcmV0dXJuIG5ldyBPYmplY3RTY2hlbWFIZWxwZXIoc2NoZW1hKTtcbn1cbmV4cG9ydHMub2JqZWN0U2NoZW1hSGVscGVyID0gb2JqZWN0U2NoZW1hSGVscGVyO1xuY2xhc3MgT2JqZWN0U2NoZW1hSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzY2hlbWEpIHtcbiAgICAgICAgdGhpcy5fc2NoZW1hID0gc2NoZW1hO1xuICAgICAgICB0aGlzLl9jaGVja0FnYWluc3RBbGxQcm9wZXJ0aWVzKHNjaGVtYSk7XG4gICAgfVxuICAgIC8vIFRoaXMgbWV0aG9kIGRvZXNuJ3QgZG8gYW55dGhpbmcsIGJ1dCBpdCBnaXZlcyBkZXZlbG9wZXJzIGEgY2hhbmNlIHRvIGRvdWJsZS1jaGVjayBpZiB0aGV5J3ZlIGZvcmdvdHRlblxuICAgIC8vIHRvIHVwZGF0ZSBhIGNsaWVudCBvZiBPYmplY3RTY2hlbWFIZWxwZXIgd2hlbiB0aGV5IGFkZCBhIG5ldyBwcm9wZXJ0eSB0byBPYmplY3RTY2hlbWFEZWZpbml0aW9uLlxuICAgIC8vIEZvciBleGFtcGxlLCBjb2RhLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hKCkgZGVwZW5kcyBvbiBPYmplY3RTY2hlbWFIZWxwZXIgc28gaWYgeW91XG4gICAgLy8gYWRkIGEgbmV3IHNjaGVtYSBvcHRpb24gcmVsYXRlZCB0byBwcm9wZXJ0eSBvcHRpb25zIHlvdSB3b3VsZCBsaWtlbHkgbmVlZCB0byBhZGQgaXQgdG8gT2JqZWN0U2NoZW1hSGVscGVyXG4gICAgLy8gYW5kIHByb3BhZ2F0ZSBpdCB0aHJvdWdoIGNvZGEubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEoKSBhbHNvLlxuICAgIF9jaGVja0FnYWluc3RBbGxQcm9wZXJ0aWVzKHNjaGVtYSkge1xuICAgICAgICBjb25zdCB7IFxuICAgICAgICAvLyBQcm9wZXJ0aWVzIG5lZWRlZCBieSBPYmplY3RTY2hlbWFIZWxwZXIgY2xpZW50cy5cbiAgICAgICAgaWQsIGlkUHJvcGVydHksIHByaW1hcnksIGRpc3BsYXlQcm9wZXJ0eSwgZmVhdHVyZWRQcm9wZXJ0aWVzLCBmZWF0dXJlZCwgaWRlbnRpdHksIG9wdGlvbnMsIHByb3BlcnRpZXMsIHR5cGUsIGF0dHJpYnV0aW9uLCBjb2RhVHlwZSwgcmVxdWlyZUZvclVwZGF0ZXMsIFxuICAgICAgICAvLyBQcm9wZXJ0aWVzIG5vdCBuZWVkZWQgYnkgT2JqZWN0U2NoZW1hSGVscGVyIGNsaWVudHMuXG4gICAgICAgIGluY2x1ZGVVbmtub3duUHJvcGVydGllcywgdGl0bGVQcm9wZXJ0eSwgbGlua1Byb3BlcnR5LCBzdWJ0aXRsZVByb3BlcnRpZXMsIHNuaXBwZXRQcm9wZXJ0eSwgaW1hZ2VQcm9wZXJ0eSwgZGVzY3JpcHRpb24sIGNyZWF0ZWRBdFByb3BlcnR5LCBjcmVhdGVkQnlQcm9wZXJ0eSwgbW9kaWZpZWRBdFByb3BlcnR5LCBtb2RpZmllZEJ5UHJvcGVydHksIHVzZXJFbWFpbFByb3BlcnR5LCB1c2VySWRQcm9wZXJ0eSwgZ3JvdXBJZFByb3BlcnR5LCBtZW1iZXJHcm91cElkUHJvcGVydHksIGJvZHlUZXh0UHJvcGVydHksIHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIHBhcmVudElkUHJvcGVydHksIHZlcnNpb25Qcm9wZXJ0eSwgaW5kZXgsIC4uLnJlc3QgfSA9IHNjaGVtYTtcbiAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZU5ldmVyKSgpO1xuICAgIH1cbiAgICBnZXQgaWQoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5pZFByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuaWQ7XG4gICAgfVxuICAgIGdldCBwcmltYXJ5KCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuZGlzcGxheVByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEucHJpbWFyeTtcbiAgICB9XG4gICAgZ2V0IGZlYXR1cmVkKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuZmVhdHVyZWRQcm9wZXJ0aWVzKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuZmVhdHVyZWQ7XG4gICAgfVxuICAgIGdldCBpZGVudGl0eSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5pZGVudGl0eTtcbiAgICB9XG4gICAgZ2V0IG9wdGlvbnMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEub3B0aW9ucztcbiAgICB9XG4gICAgZ2V0IHByb3BlcnRpZXMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEucHJvcGVydGllcztcbiAgICB9XG4gICAgZ2V0IHR5cGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEudHlwZTtcbiAgICB9XG4gICAgZ2V0IGF0dHJpYnV0aW9uKCkge1xuICAgICAgICB2YXIgX2EsIF9iO1xuICAgICAgICByZXR1cm4gKF9hID0gdGhpcy5fc2NoZW1hLmF0dHJpYnV0aW9uKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiAoX2IgPSB0aGlzLl9zY2hlbWEuaWRlbnRpdHkpID09PSBudWxsIHx8IF9iID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYi5hdHRyaWJ1dGlvbjtcbiAgICB9XG4gICAgZ2V0IGNvZGFUeXBlKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fc2NoZW1hLmNvZGFUeXBlO1xuICAgIH1cbiAgICBnZXQgcmVxdWlyZUZvclVwZGF0ZXMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEucmVxdWlyZUZvclVwZGF0ZXM7XG4gICAgfVxufVxuZnVuY3Rpb24gcGFyYW1EZWZIZWxwZXIoZGVmKSB7XG4gICAgcmV0dXJuIG5ldyBQYXJhbURlZkhlbHBlcihkZWYpO1xufVxuZXhwb3J0cy5wYXJhbURlZkhlbHBlciA9IHBhcmFtRGVmSGVscGVyO1xuY2xhc3MgUGFyYW1EZWZIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKGRlZikge1xuICAgICAgICB0aGlzLl9kZWYgPSBkZWY7XG4gICAgfVxuICAgIGdldCBkZWZhdWx0VmFsdWUoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX2RlZi5zdWdnZXN0ZWRWYWx1ZSkgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogdGhpcy5fZGVmLmRlZmF1bHRWYWx1ZTtcbiAgICB9XG59XG5mdW5jdGlvbiBzZXRFbmRwb2ludEhlbHBlcihzdGVwKSB7XG4gICAgcmV0dXJuIG5ldyBTZXRFbmRwb2ludEhlbHBlcihzdGVwKTtcbn1cbmV4cG9ydHMuc2V0RW5kcG9pbnRIZWxwZXIgPSBzZXRFbmRwb2ludEhlbHBlcjtcbmNsYXNzIFNldEVuZHBvaW50SGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzdGVwKSB7XG4gICAgICAgIHRoaXMuX3N0ZXAgPSBzdGVwO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fc3RlcC5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG5mdW5jdGlvbiBzZXRFbmRwb2ludERlZkhlbHBlcihzdGVwKSB7XG4gICAgcmV0dXJuIG5ldyBTZXRFbmRwb2ludERlZkhlbHBlcihzdGVwKTtcbn1cbmV4cG9ydHMuc2V0RW5kcG9pbnREZWZIZWxwZXIgPSBzZXRFbmRwb2ludERlZkhlbHBlcjtcbmNsYXNzIFNldEVuZHBvaW50RGVmSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzdGVwKSB7XG4gICAgICAgIHRoaXMuX3N0ZXAgPSBzdGVwO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fc3RlcC5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG5mdW5jdGlvbiBwb3N0U2V0dXBNZXRhZGF0YUhlbHBlcihtZXRhZGF0YSkge1xuICAgIHJldHVybiBuZXcgUG9zdFNldHVwTWV0YWRhdGFIZWxwZXIobWV0YWRhdGEpO1xufVxuZXhwb3J0cy5wb3N0U2V0dXBNZXRhZGF0YUhlbHBlciA9IHBvc3RTZXR1cE1ldGFkYXRhSGVscGVyO1xuY2xhc3MgUG9zdFNldHVwTWV0YWRhdGFIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKG1ldGFkYXRhKSB7XG4gICAgICAgIHRoaXMuX21ldGFkYXRhID0gbWV0YWRhdGE7XG4gICAgfVxuICAgIGdldCBnZXRPcHRpb25zKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKSgoX2EgPSB0aGlzLl9tZXRhZGF0YS5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9tZXRhZGF0YS5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgfVxufVxuIiwgIi8qIVxuICogcGFzY2FsY2FzZSA8aHR0cHM6Ly9naXRodWIuY29tL2pvbnNjaGxpbmtlcnQvcGFzY2FsY2FzZT5cbiAqXG4gKiBDb3B5cmlnaHQgKGMpIDIwMTUtcHJlc2VudCwgSm9uIChcIlNjaGxpbmtcIikgU2NobGlua2VydC5cbiAqIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgTGljZW5zZS5cbiAqL1xuXG5jb25zdCB0aXRsZWNhc2UgPSBpbnB1dCA9PiBpbnB1dFswXS50b0xvY2FsZVVwcGVyQ2FzZSgpICsgaW5wdXQuc2xpY2UoMSk7XG5cbm1vZHVsZS5leHBvcnRzID0gdmFsdWUgPT4ge1xuICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHZvaWQgMCkgcmV0dXJuICcnO1xuICBpZiAodHlwZW9mIHZhbHVlLnRvU3RyaW5nICE9PSAnZnVuY3Rpb24nKSByZXR1cm4gJyc7XG5cbiAgbGV0IGlucHV0ID0gdmFsdWUudG9TdHJpbmcoKS50cmltKCk7XG4gIGlmIChpbnB1dCA9PT0gJycpIHJldHVybiAnJztcbiAgaWYgKGlucHV0Lmxlbmd0aCA9PT0gMSkgcmV0dXJuIGlucHV0LnRvTG9jYWxlVXBwZXJDYXNlKCk7XG5cbiAgbGV0IG1hdGNoID0gaW5wdXQubWF0Y2goL1thLXpBLVowLTldKy9nKTtcbiAgaWYgKG1hdGNoKSB7XG4gICAgcmV0dXJuIG1hdGNoLm1hcChtID0+IHRpdGxlY2FzZShtKSkuam9pbignJyk7XG4gIH1cblxuICByZXR1cm4gaW5wdXQ7XG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy50aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbiA9IGV4cG9ydHMud2l0aElkZW50aXR5ID0gZXhwb3J0cy5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubm9ybWFsaXplT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5ub3JtYWxpemVTY2hlbWEgPSBleHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGggPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleVBhdGggPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleSA9IGV4cG9ydHMubWFrZU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubWFrZVNjaGVtYSA9IGV4cG9ydHMuZ2VuZXJhdGVTY2hlbWEgPSBleHBvcnRzLm1heWJlVW53cmFwQXJyYXlTY2hlbWEgPSBleHBvcnRzLm1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlID0gZXhwb3J0cy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMgPSBleHBvcnRzLmlzQXJyYXkgPSBleHBvcnRzLmlzT2JqZWN0ID0gZXhwb3J0cy5tYWtlQXR0cmlidXRpb25Ob2RlID0gZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gZXhwb3J0cy5QZXJtaXNzaW9uVHlwZSA9IGV4cG9ydHMuUHJpbmNpcGFsVHlwZSA9IGV4cG9ydHMuSW5kZXhpbmdTdHJhdGVneSA9IGV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSBleHBvcnRzLlNpbXBsZVN0cmluZ0hpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IGV4cG9ydHMuSW1hZ2VDb3JuZXJTdHlsZSA9IGV4cG9ydHMuSW1hZ2VPdXRsaW5lID0gZXhwb3J0cy5MaW5rRGlzcGxheVR5cGUgPSBleHBvcnRzLkVtYWlsRGlzcGxheVR5cGUgPSBleHBvcnRzLlNjYWxlSWNvblNldCA9IGV4cG9ydHMuQ3VycmVuY3lGb3JtYXQgPSBleHBvcnRzLkF1dG9jb21wbGV0ZUhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5PYmplY3RIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5OdW1iZXJIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLlZhbHVlSGludFR5cGUgPSBleHBvcnRzLlZhbHVlVHlwZSA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGVuc3VyZV8zID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfNCA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzUgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBwYXNjYWxjYXNlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInBhc2NhbGNhc2VcIikpO1xuLy8gRGVmaW5lcyBhIHN1YnNldCBvZiB0aGUgSlNPTiBPYmplY3Qgc2NoZW1hIGZvciB1c2UgaW4gYW5ub3RhdGluZyBBUEkgcmVzdWx0cy5cbi8vIGh0dHA6Ly9qc29uLXNjaGVtYS5vcmcvbGF0ZXN0L2pzb24tc2NoZW1hLWNvcmUuaHRtbCNyZmMuc2VjdGlvbi44LjJcbi8qKlxuICogVGhlIHNldCBvZiBwcmltaXRpdmUgdmFsdWUgdHlwZXMgdGhhdCBjYW4gYmUgdXNlZCBhcyByZXR1cm4gdmFsdWVzIGZvciBmb3JtdWxhc1xuICogb3IgaW4gb2JqZWN0IHNjaGVtYXMuXG4gKi9cbnZhciBWYWx1ZVR5cGU7XG4oZnVuY3Rpb24gKFZhbHVlVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgYm9vbGVhbiAodHJ1ZS9mYWxzZSkgc2hvdWxkIGJlIHJldHVybmVkLlxuICAgICAqL1xuICAgIFZhbHVlVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG51bWJlciBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiTnVtYmVyXCJdID0gXCJudW1iZXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IHN0cmluZyBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiU3RyaW5nXCJdID0gXCJzdHJpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IGFycmF5IHNob3VsZCBiZSByZXR1cm5lZC4gVGhlIHNjaGVtYSBvZiB0aGUgYXJyYXkgaXRlbXMgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJBcnJheVwiXSA9IFwiYXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG9iamVjdCBzaG91bGQgYmUgcmV0dXJuZWQuIFRoZSBzY2hlbWEgb2YgZWFjaCBvYmplY3QgcHJvcGVydHkgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJPYmplY3RcIl0gPSBcIm9iamVjdFwiO1xufSkoVmFsdWVUeXBlIHx8IChleHBvcnRzLlZhbHVlVHlwZSA9IFZhbHVlVHlwZSA9IHt9KSk7XG4vKipcbiAqIFN5bnRoZXRpYyB0eXBlcyB0aGF0IGluc3RydWN0IENvZGEgaG93IHRvIGNvZXJjZSB2YWx1ZXMgZnJvbSBwcmltaXRpdmVzIGF0IGluZ2VzdGlvbiB0aW1lLlxuICovXG52YXIgVmFsdWVIaW50VHlwZTtcbihmdW5jdGlvbiAoVmFsdWVIaW50VHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZGF0ZSAoZS5nLiBNYXJjaCAzLCAyMDIxKS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgdGltZSAoZS5nLiA1OjI0cG0pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUaW1lXCJdID0gXCJ0aW1lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSBkYXRldGltZSAoZS5nLiBNYXJjaCAzLCAyMDIxIGF0IDU6MjRwbSkuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkRhdGVUaW1lXCJdID0gXCJkYXRldGltZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZHVyYXRpb24gKGUuZy4gMyBob3VycykuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkR1cmF0aW9uXCJdID0gXCJkdXJhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGFuIGVtYWlsIGFkZHJlc3MgKGUuZy4gam9lQGZvby5jb20pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJFbWFpbFwiXSA9IFwiZW1haWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgQ29kYSBwZXJzb24gcmVmZXJlbmNlLiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkIGJlXG4gICAgICogYW4gb2JqZWN0IHdob3NlIGBpZGAgcHJvcGVydHkgaXMgYW4gZW1haWwgYWRkcmVzcywgd2hpY2ggQ29kYSB3aWxsIHRyeSB0byByZXNvbHZlIHRvIGEgdXNlclxuICAgICAqIGFuZCByZW5kZXIgYW4gQC1yZWZlcmVuY2UgdG8gdGhlIHVzZXIuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlBlcnNvbixcbiAgICAgKiAgIGlkOiAnZW1haWwnLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBlbWFpbDoge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgICAgbmFtZToge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcnNvblwiXSA9IFwicGVyc29uXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhIHBlcmNlbnRhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcmNlbnRcIl0gPSBcInBlcmNlbnRcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgY3VycmVuY3kgdmFsdWUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGhvdGxpbmsgdG8gdGhlIGltYWdlIHdoZW4gcmVuZGVyaW5nIGl0IGEgZG9jLlxuICAgICAqXG4gICAgICogVXNpbmcge0BsaW5rIEltYWdlQXR0YWNobWVudH0gaXMgcmVjb21tZW5kZWQgaW5zdGVhZCwgc28gdGhhdCB0aGUgaW1hZ2UgaXMgYWx3YXlzIGFjY2Vzc2libGVcbiAgICAgKiBhbmQgd29uJ3QgYXBwZWFyIGFzIGJyb2tlbiBpZiB0aGUgc291cmNlIGltYWdlIGlzIGxhdGVyIGRlbGV0ZWQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkltYWdlUmVmZXJlbmNlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGluZ2VzdCB0aGUgaW1hZ2UgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJJbWFnZUF0dGFjaG1lbnRcIl0gPSBcImltYWdlQXR0YWNobWVudFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBVUkwgbGluay5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBNYXJrZG93biwgd2hpY2ggd2lsbCBiZSBjb252ZXJ0ZWQgYW5kIHJlbmRlcmVkIGFzIENvZGEgcmljaCB0ZXh0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBIVE1MLCB3aGljaCB3aWxsIGJlIGNvbnZlcnRlZCBhbmQgcmVuZGVyZWQgYXMgQ29kYSByaWNoIHRleHQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhbiBlbWJlZC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTCBwb2ludGluZ1xuICAgICAqIHRvIGFuIGVtYmVkZGFibGUgd2ViIHBhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBDb2RhIEAtcmVmZXJlbmNlIHRvIGEgdGFibGUgcm93LiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkXG4gICAgICogYmUgYW4gb2JqZWN0IHdob3NlIGBpZGAgdmFsdWUgbWF0Y2hlcyB0aGUgaWQgb2Ygc29tZSByb3cgaW4gYSBzeW5jIHRhYmxlLiBUaGUgc2NoZW1hIHdoZXJlIHRoaXMgaGludCB0eXBlIGlzXG4gICAgICogdXNlZCBtdXN0IHNwZWNpZnkgYW4gaWRlbnRpdHkgdGhhdCBzcGVjaWZpZXMgdGhlIGRlc2lyZWQgc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIE5vcm1hbGx5IGEgcmVmZXJlbmNlIHNjaGVtYSBpcyBjb25zdHJ1Y3RlZCBmcm9tIHRoZSBzY2hlbWEgb2JqZWN0IGJlaW5nIHJlZmVyZW5jZWQgdXNpbmcgdGhlIGhlbHBlclxuICAgICAqIHtAbGluayBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYX0uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSxcbiAgICAgKiAgIGlkZW50aXR5OiB7XG4gICAgICogICAgIG5hbWU6IFwiU29tZVN5bmNUYWJsZUlkZW50aXR5XCJcbiAgICAgKiAgIH0sXG4gICAgICogICBpZDogJ2lkZW50aWZpZXInLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBpZGVudGlmaWVyOiB7dHlwZTogVmFsdWVUeXBlLk51bWJlciwgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgICBuYW1lOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUmVmZXJlbmNlXCJdID0gXCJyZWZlcmVuY2VcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhIGZpbGUgYXR0YWNobWVudC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTFxuICAgICAqIHBvaW50aW5nIHRvIGEgZmlsZSBvZiBhIENvZGEtc3VwcG9ydGVkIHR5cGUuIENvZGEgd2lsbCBpbmdlc3QgdGhlIGZpbGUgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJBdHRhY2htZW50XCJdID0gXCJhdHRhY2htZW50XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIG51bWVyaWMgdmFsdWUgYXMgYSBzbGlkZXIgVUkgY29tcG9uZW50LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTbGlkZXJcIl0gPSBcInNsaWRlclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBudW1lcmljIHZhbHVlIGFzIGEgc2NhbGUgVUkgY29tcG9uZW50IChlLmcuIGEgc3RhciByYXRpbmcpLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTY2FsZVwiXSA9IFwic2NhbGVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gcmVuZGVyIGEgbnVtZXJpYyB2YWx1ZSBhcyBhIHByb2dyZXNzIGJhciBVSSBjb21wb25lbnQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlByb2dyZXNzQmFyXCJdID0gXCJwcm9ncmVzc0JhclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBib29sZWFuIHZhbHVlIGFzIGEgdG9nZ2xlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUb2dnbGVcIl0gPSBcInRvZ2dsZVwiO1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkNvZGFJbnRlcm5hbFJpY2hUZXh0XCJdID0gXCJjb2RhSW50ZXJuYWxSaWNoVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSB2YWx1ZSBhcyBhIHNlbGVjdCBsaXN0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTZWxlY3RMaXN0XCJdID0gXCJzZWxlY3RMaXN0XCI7XG59KShWYWx1ZUhpbnRUeXBlIHx8IChleHBvcnRzLlZhbHVlSGludFR5cGUgPSBWYWx1ZUhpbnRUeXBlID0ge30pKTtcbmV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuRGF0ZSxcbiAgICBWYWx1ZUhpbnRUeXBlLlRpbWUsXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkR1cmF0aW9uLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5FbWJlZCxcbiAgICBWYWx1ZUhpbnRUeXBlLkh0bWwsXG4gICAgVmFsdWVIaW50VHlwZS5JbWFnZVJlZmVyZW5jZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkltYWdlQXR0YWNobWVudCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuQ29kYUludGVybmFsUmljaFRleHQsXG4gICAgVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LFxuXTtcbmV4cG9ydHMuTnVtYmVySGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIFZhbHVlSGludFR5cGUuVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgIFZhbHVlSGludFR5cGUuRHVyYXRpb24sXG4gICAgVmFsdWVIaW50VHlwZS5QZXJjZW50LFxuICAgIFZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgVmFsdWVIaW50VHlwZS5TbGlkZXIsXG4gICAgVmFsdWVIaW50VHlwZS5Qcm9ncmVzc0JhcixcbiAgICBWYWx1ZUhpbnRUeXBlLlNjYWxlLFxuXTtcbmV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gW1ZhbHVlSGludFR5cGUuVG9nZ2xlXTtcbmV4cG9ydHMuT2JqZWN0SGludFZhbHVlVHlwZXMgPSBbVmFsdWVIaW50VHlwZS5QZXJzb24sIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLCBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3RdO1xuZXhwb3J0cy5BdXRvY29tcGxldGVIaW50VmFsdWVUeXBlcyA9IFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgZm9ybWF0cyBzdXBwb3J0ZWQgYnkgc2NoZW1hcyB0aGF0IHVzZSB7QGxpbmsgVmFsdWVIaW50VHlwZS5DdXJyZW5jeX0uXG4gKlxuICogVGhlc2UgYWZmZWN0IGhvdyBhIG51bWVyaWMgdmFsdWUgaXMgcmVuZGVyZWQgaW4gZG9jcy5cbiAqL1xudmFyIEN1cnJlbmN5Rm9ybWF0O1xuKGZ1bmN0aW9uIChDdXJyZW5jeUZvcm1hdCkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGUuZy4gYCQyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGJ1dCBwYWRkZWRcbiAgICAgKiB0byBhbGxvdyB0aGUgbnVtZXJpYyB2YWx1ZXMgdG8gbGluZSB1cCB2ZXJ0aWNhbGx5LCBlLmcuXG4gICAgICpcbiAgICAgKiBgYGBcbiAgICAgKiAkICAgICAgIDIuNTBcbiAgICAgKiAkICAgICAgMjkuOTlcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkFjY291bnRpbmdcIl0gPSBcImFjY291bnRpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhlIHZhbHVlIHNob3VsZCBiZSByZW5kZXJlZCBhcyBhIG51bWJlciB3aXRob3V0IGEgY3VycmVuY3kgc3ltYm9sLCBlLmcuIGAyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkZpbmFuY2lhbFwiXSA9IFwiZmluYW5jaWFsXCI7XG59KShDdXJyZW5jeUZvcm1hdCB8fCAoZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IEN1cnJlbmN5Rm9ybWF0ID0ge30pKTtcbi8qKlxuICogSWNvbnMgdGhhdCBjYW4gYmUgdXNlZCB3aXRoIGEge0BsaW5rIFNjYWxlU2NoZW1hfS5cbiAqXG4gKiBGb3IgZXhhbXBsZSwgdG8gcmVuZGVyIGEgc3RhciByYXRpbmcsIHVzZSBhIHtAbGluayBTY2FsZVNjaGVtYX0gd2l0aCBgaWNvbjogY29kYS5TY2FsZUljb25TZXQuU3RhcmAuXG4gKi9cbnZhciBTY2FsZUljb25TZXQ7XG4oZnVuY3Rpb24gKFNjYWxlSWNvblNldCkge1xuICAgIFNjYWxlSWNvblNldFtcIlN0YXJcIl0gPSBcInN0YXJcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaXJjbGVcIl0gPSBcImNpcmNsZVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkZpcmVcIl0gPSBcImZpcmVcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCdWdcIl0gPSBcImJ1Z1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkRpYW1vbmRcIl0gPSBcImRpYW1vbmRcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCZWxsXCJdID0gXCJiZWxsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiVGh1bWJzVXBcIl0gPSBcInRodW1ic3VwXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiSGVhcnRcIl0gPSBcImhlYXJ0XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2hpbGlcIl0gPSBcImNoaWxpXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU21pbGV5XCJdID0gXCJzbWlsZXlcIjtcbiAgICBTY2FsZUljb25TZXRbXCJMaWdodG5pbmdcIl0gPSBcImxpZ2h0bmluZ1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkNvZmZlZVwiXSA9IFwiY29mZmVlXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiUGVyc29uXCJdID0gXCJwZXJzb25cIjtcbiAgICBTY2FsZUljb25TZXRbXCJCYXR0ZXJ5XCJdID0gXCJiYXR0ZXJ5XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ29ja3RhaWxcIl0gPSBcImNvY2t0YWlsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2xvdWRcIl0gPSBcImNsb3VkXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU3VuXCJdID0gXCJzdW5cIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaGVja21hcmtcIl0gPSBcImNoZWNrbWFya1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkxpZ2h0QnVsYlwiXSA9IFwibGlnaHRidWxiXCI7XG59KShTY2FsZUljb25TZXQgfHwgKGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gU2NhbGVJY29uU2V0ID0ge30pKTtcbi8qKlxuICogRGlzcGxheSB0eXBlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYW4ge0BsaW5rIEVtYWlsU2NoZW1hfS5cbiAqL1xudmFyIEVtYWlsRGlzcGxheVR5cGU7XG4oZnVuY3Rpb24gKEVtYWlsRGlzcGxheVR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGJvdGggaWNvbiBhbmQgZW1haWwgKGRlZmF1bHQpLlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uQW5kRW1haWxcIl0gPSBcImljb25BbmRFbWFpbFwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgaWNvbiBvbmx5LlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uT25seVwiXSA9IFwiaWNvbk9ubHlcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGVtYWlsIGFkZHJlc3Mgb25seS5cbiAgICAgKi9cbiAgICBFbWFpbERpc3BsYXlUeXBlW1wiRW1haWxPbmx5XCJdID0gXCJlbWFpbE9ubHlcIjtcbn0pKEVtYWlsRGlzcGxheVR5cGUgfHwgKGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IEVtYWlsRGlzcGxheVR5cGUgPSB7fSkpO1xuLyoqXG4gKiBEaXNwbGF5IHR5cGVzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBMaW5rU2NoZW1hfS5cbiAqL1xudmFyIExpbmtEaXNwbGF5VHlwZTtcbihmdW5jdGlvbiAoTGlua0Rpc3BsYXlUeXBlKSB7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBpY29uIG9ubHkuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiSWNvbk9ubHlcIl0gPSBcImljb25Pbmx5XCI7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBVUkwuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHdlYiBwYWdlIHRpdGxlLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIlRpdGxlXCJdID0gXCJ0aXRsZVwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgdGhlIHJlZmVyZW5jZWQgd2ViIHBhZ2UgYXMgYSBjYXJkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkNhcmRcIl0gPSBcImNhcmRcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHRoZSByZWZlcmVuY2VkIHdlYiBwYWdlIGFzIGFuIGVtYmVkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xufSkoTGlua0Rpc3BsYXlUeXBlIHx8IChleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IExpbmtEaXNwbGF5VHlwZSA9IHt9KSk7XG4vKipcbiAqIFN0YXRlIG9mIG91dGxpbmUgb24gaW1hZ2VzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBJbWFnZVNjaGVtYX0uXG4gKi9cbnZhciBJbWFnZU91dGxpbmU7XG4oZnVuY3Rpb24gKEltYWdlT3V0bGluZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRob3V0IG91dGxpbmUuICovXG4gICAgSW1hZ2VPdXRsaW5lW1wiRGlzYWJsZWRcIl0gPSBcImRpc2FibGVkXCI7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGggb3V0bGluZS4gKi9cbiAgICBJbWFnZU91dGxpbmVbXCJTb2xpZFwiXSA9IFwic29saWRcIjtcbn0pKEltYWdlT3V0bGluZSB8fCAoZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBJbWFnZU91dGxpbmUgPSB7fSkpO1xuLyoqXG4gKiBTdGF0ZSBvZiBjb3JuZXJzIG9uIGltYWdlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYSB7QGxpbmsgSW1hZ2VTY2hlbWF9LlxuICovXG52YXIgSW1hZ2VDb3JuZXJTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VDb3JuZXJTdHlsZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHJvdW5kZWQgY29ybmVycy4gKi9cbiAgICBJbWFnZUNvcm5lclN0eWxlW1wiUm91bmRlZFwiXSA9IFwicm91bmRlZFwiO1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHNxdWFyZSBjb3JuZXJzLiAqL1xuICAgIEltYWdlQ29ybmVyU3R5bGVbXCJTcXVhcmVcIl0gPSBcInNxdWFyZVwiO1xufSkoSW1hZ2VDb3JuZXJTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZUNvcm5lclN0eWxlID0gSW1hZ2VDb3JuZXJTdHlsZSA9IHt9KSk7XG4vKipcbiAqIEltYWdlIHNoYXBlIHN0eWxlcyBzdXBwb3J0ZWQgYnkge0BsaW5rIEltYWdlU2NoZW1hfS5cbiAqL1xudmFyIEltYWdlU2hhcGVTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VTaGFwZVN0eWxlKSB7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIG5vcm1hbGx5LiAqL1xuICAgIEltYWdlU2hhcGVTdHlsZVtcIkF1dG9cIl0gPSBcImF1dG9cIjtcbiAgICAvKiogSW1hZ2UgaXMgcmVuZGVyZWQgYXMgYSBjaXJjbGUuICovXG4gICAgSW1hZ2VTaGFwZVN0eWxlW1wiQ2lyY2xlXCJdID0gXCJjaXJjbGVcIjtcbn0pKEltYWdlU2hhcGVTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZVNoYXBlU3R5bGUgPSBJbWFnZVNoYXBlU3R5bGUgPSB7fSkpO1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiB1bml0cyBzdXBwb3J0ZWQgYnkgZHVyYXRpb24gc2NoZW1hcy4gU2VlIHtAbGluayBEdXJhdGlvblNjaGVtYS5tYXhVbml0fS5cbiAqL1xudmFyIER1cmF0aW9uVW5pdDtcbihmdW5jdGlvbiAoRHVyYXRpb25Vbml0KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBkYXlzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkRheXNcIl0gPSBcImRheXNcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0aW9ucyBhIGR1cmF0aW9uIGFzIGEgbnVtYmVyIG9mIGhvdXJzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkhvdXJzXCJdID0gXCJob3Vyc1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRpb25zIGEgZHVyYXRpb24gYXMgYSBudW1iZXIgb2YgbWludXRlcy5cbiAgICAgKi9cbiAgICBEdXJhdGlvblVuaXRbXCJNaW51dGVzXCJdID0gXCJtaW51dGVzXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBzZWNvbmRzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIlNlY29uZHNcIl0gPSBcInNlY29uZHNcIjtcbn0pKER1cmF0aW9uVW5pdCB8fCAoZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBEdXJhdGlvblVuaXQgPSB7fSkpO1xuLyoqXG4gKiBUaGUgc3Vic2V0IG9mIFN0cmluZ0hpbnRUeXBlcyB0aGF0IGRvbid0IGhhdmUgc3BlY2lmaWMgc2NoZW1hIGF0dHJpYnV0ZXMuXG4gKi9cbmV4cG9ydHMuU2ltcGxlU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuSHRtbCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5Db2RhSW50ZXJuYWxSaWNoVGV4dCxcbl07XG4vKipcbiAqIEFuIGlkZW50aWZpZXIgZm9yIHRoZSB2YWx1ZSBvZiBhIHByb3BlcnR5IGZvciB1c2UgaW4gdGhlIHtAbGluayBQcm9wZXJ0eUlkZW50aWZpZXJEZXRhaWxzLmxhYmVsfSBmaWVsZC5cbiAqIFdoZW4gdXNlZCwgdGhpcyB3aWxsIGJlIHN1YnN0aXR1dGVkIHdpdGggdGhlIHZhbHVlIG9mIHRoZSBwcm9wZXJ0eSBmb3IgdGhlIGZpbmFsIG91dHB1dCBvZiB0aGUgbGFiZWwuXG4gKlxuICogSWYgbm90IHByZXNlbnQsIHRoZSBsYWJlbCB3aWxsIGJlIHVzZWQgYXMtaXMgaW4gdGhlIGRlZmF1bHQgbGFiZWwgZm9ybWF0IG9mICdcXHtsYWJlbFxcfTogXFx7VkFMVUVcXH0nLlxuICovXG5leHBvcnRzLlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlID0gJ3tWQUxVRX0nO1xuLyoqXG4gKiBTcGVjaWZpZXMgaG93IHRoaXMgcHJvcGVydHkgc2hvdWxkIGJlIGluZGV4ZWQuXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBJbmRleGluZ1N0cmF0ZWd5O1xuKGZ1bmN0aW9uIChJbmRleGluZ1N0cmF0ZWd5KSB7XG4gICAgSW5kZXhpbmdTdHJhdGVneVtcIlN0YW5kYXJkXCJdID0gXCJzdGFuZGFyZFwiO1xuICAgIEluZGV4aW5nU3RyYXRlZ3lbXCJSYXdcIl0gPSBcInJhd1wiO1xufSkoSW5kZXhpbmdTdHJhdGVneSB8fCAoZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gSW5kZXhpbmdTdHJhdGVneSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIHByaW5jaXBhbCB0aGF0IGNhbiBiZSBhcHBsaWVkIHRvIGEgcGVybWlzc2lvbi5cbiAqXG4gKiBUT0RPKHNhbSk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBQcmluY2lwYWxUeXBlO1xuKGZ1bmN0aW9uIChQcmluY2lwYWxUeXBlKSB7XG4gICAgUHJpbmNpcGFsVHlwZVtcIlVzZXJcIl0gPSBcInVzZXJcIjtcbiAgICBQcmluY2lwYWxUeXBlW1wiR3JvdXBcIl0gPSBcImdyb3VwXCI7XG4gICAgLyoqXG4gICAgICogQGRlcHJlY2F0ZWRcbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgUHJpbmNpcGFsVHlwZVtcIkFueW9uZVwiXSA9IFwiYW55b25lXCI7XG4gICAgUHJpbmNpcGFsVHlwZVtcIkFsbFVzZXJzXCJdID0gXCJhbGxVc2Vyc1wiO1xuICAgIFByaW5jaXBhbFR5cGVbXCJEb21haW5cIl0gPSBcImRvbWFpblwiO1xufSkoUHJpbmNpcGFsVHlwZSB8fCAoZXhwb3J0cy5QcmluY2lwYWxUeXBlID0gUHJpbmNpcGFsVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIHBlcm1pc3Npb24uXG4gKiBEZWxlZ2F0ZWQgcGVybWlzc2lvbnMgYXJlIHBlcm1pc3Npb25zIHRoYXQgYXJlIGluaGVyaXRlZCBmcm9tIGFub3RoZXIgb2JqZWN0IHRoYXQgYXJlbid0XG4gKiB3aXRoaW4gdGhlIHNhbWUgc3luYyB0YWJsZS5cbiAqIERpcmVjdCBwZXJtaXNzaW9ucyBhcmUgcGVybWlzc2lvbnMgdGhhdCBhcmUgZGlyZWN0bHkgYXBwbGllZCB0byB0aGUgb2JqZWN0LiBFLmcuIGEgdXNlciBvciBncm91cCwgZXRjXG4gKiBUT0RPKGRyZXcpOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgUGVybWlzc2lvblR5cGU7XG4oZnVuY3Rpb24gKFBlcm1pc3Npb25UeXBlKSB7XG4gICAgUGVybWlzc2lvblR5cGVbXCJEZWxlZ2F0ZWRcIl0gPSBcImRlbGVnYXRlZFwiO1xuICAgIFBlcm1pc3Npb25UeXBlW1wiRGlyZWN0XCJdID0gXCJkaXJlY3RcIjtcbn0pKFBlcm1pc3Npb25UeXBlIHx8IChleHBvcnRzLlBlcm1pc3Npb25UeXBlID0gUGVybWlzc2lvblR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUaGUgdHlwZSBvZiBjb250ZW50IGluIHRoaXMgYXR0cmlidXRpb24gbm9kZS5cbiAqXG4gKiBNdWx0aXBsZSBhdHRyaWJ1dGlvbiBub2RlcyBjYW4gYmUgcmVuZGVyZWQgYWxsIHRvZ2V0aGVyLCBmb3IgZXhhbXBsZSB0byBoYXZlXG4gKiBhdHRyaWJ1dGlvbiB0aGF0IGNvbnRhaW5zIGJvdGggdGV4dCBhbmQgYSBsb2dvIGltYWdlLlxuICpcbiAqIEBzZWUgW1N0cnVjdHVyaW5nIGRhdGEgd2l0aCBzY2hlbWFzIC0gRGF0YSBhdHRyaWJ1dGlvbl0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvc2NoZW1hcy8jYXR0cmlidXRpb24pXG4gKi9cbnZhciBBdHRyaWJ1dGlvbk5vZGVUeXBlO1xuKGZ1bmN0aW9uIChBdHRyaWJ1dGlvbk5vZGVUeXBlKSB7XG4gICAgLyoqXG4gICAgICogVGV4dCBhdHRyaWJ1dGlvbiBjb250ZW50LlxuICAgICAqL1xuICAgIEF0dHJpYnV0aW9uTm9kZVR5cGVbQXR0cmlidXRpb25Ob2RlVHlwZVtcIlRleHRcIl0gPSAxXSA9IFwiVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEEgaHlwZXJsaW5rIHBvaW50aW5nIHRvIHRoZSBkYXRhIHNvdXJjZS5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJMaW5rXCJdID0gMl0gPSBcIkxpbmtcIjtcbiAgICAvKipcbiAgICAgKiBBbiBpbWFnZSwgb2Z0ZW4gYSBsb2dvIG9mIHRoZSBkYXRhIHNvdXJjZS5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJJbWFnZVwiXSA9IDNdID0gXCJJbWFnZVwiO1xufSkoQXR0cmlidXRpb25Ob2RlVHlwZSB8fCAoZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gQXR0cmlidXRpb25Ob2RlVHlwZSA9IHt9KSk7XG4vKipcbiAqIEEgaGVscGVyIGZvciBjb25zdHJ1Y3RpbmcgYXR0cmlidXRpb24gdGV4dCwgbGlua3MsIG9yIGltYWdlcyB0aGF0IHJlbmRlciBhbG9uZyB3aXRoIGEgUGFjayB2YWx1ZS5cbiAqXG4gKiBNYW55IEFQSXMgaGF2ZSBsaWNlbnNpbmcgcmVxdWlyZW1lbnRzIHRoYXQgYXNrIGZvciBzcGVjaWZpYyBhdHRyaWJ1dGlvbiB0byBiZSBpbmNsdWRlZFxuICogd2hlbiB1c2luZyB0aGVpciBkYXRhLiBGb3IgZXhhbXBsZSwgYSBzdG9jayBwaG90byBBUEkgbWF5IHJlcXVpcmUgYXR0cmlidXRpb24gdGV4dFxuICogYW5kIGEgbG9nby5cbiAqXG4gKiBBbnkge0BsaW5rIElkZW50aXR5RGVmaW5pdGlvbn0gY2FuIGluY2x1ZGUgb25lIG9yIG1vcmUgYXR0cmlidXRpb24gbm9kZXMgdGhhdCB3aWxsIGJlXG4gKiByZW5kZXJlZCBhbnkgdGltZSBhIHZhbHVlIHdpdGggdGhhdCBpZGVudGl0eSBpcyByZW5kZXJlZCBpbiBhIGRvYy5cbiAqL1xuZnVuY3Rpb24gbWFrZUF0dHJpYnV0aW9uTm9kZShub2RlKSB7XG4gICAgcmV0dXJuIG5vZGU7XG59XG5leHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBtYWtlQXR0cmlidXRpb25Ob2RlO1xuZnVuY3Rpb24gaXNPYmplY3QodmFsKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4odmFsICYmIHZhbC50eXBlID09PSBWYWx1ZVR5cGUuT2JqZWN0KTtcbn1cbmV4cG9ydHMuaXNPYmplY3QgPSBpc09iamVjdDtcbmZ1bmN0aW9uIGlzQXJyYXkodmFsKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4odmFsICYmIHZhbC50eXBlID09PSBWYWx1ZVR5cGUuQXJyYXkpO1xufVxuZXhwb3J0cy5pc0FycmF5ID0gaXNBcnJheTtcbmZ1bmN0aW9uIHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyhzY2hlbWEpIHtcbiAgICByZXR1cm4gQm9vbGVhbihzY2hlbWEgPT09IG51bGwgfHwgc2NoZW1hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBzY2hlbWEuY29kYVR5cGUpICYmIFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXS5pbmNsdWRlcyhzY2hlbWEuY29kYVR5cGUpO1xufVxuZXhwb3J0cy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMgPSB1bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnM7XG5mdW5jdGlvbiBtYXliZVNjaGVtYU9wdGlvbnNWYWx1ZShzY2hlbWEpIHtcbiAgICBjb25zdCB1bndyYXBwZWRTY2hlbWEgPSBtYXliZVVud3JhcEFycmF5U2NoZW1hKHNjaGVtYSk7XG4gICAgaWYgKHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyh1bndyYXBwZWRTY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB1bndyYXBwZWRTY2hlbWEub3B0aW9ucztcbiAgICB9XG59XG5leHBvcnRzLm1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlID0gbWF5YmVTY2hlbWFPcHRpb25zVmFsdWU7XG4vKipcbiAqIFB1bGxzIG91dCB0aGUgaXRlbSB0eXBlIG9mIGFuIEFycmF5IHNjaGVtYSwgcmV0dXJuaW5nIHVuZGVmaW5lZCBpZiB0aGUgQXJyYXkgY29udGFpbnMgYW5vdGhlciBBcnJheS5cbiAqL1xuZnVuY3Rpb24gbWF5YmVVbndyYXBBcnJheVNjaGVtYSh2YWwpIHtcbiAgICBpZiAoIWlzQXJyYXkodmFsKSkge1xuICAgICAgICByZXR1cm4gdmFsO1xuICAgIH1cbiAgICBpZiAoIWlzQXJyYXkodmFsLml0ZW1zKSkge1xuICAgICAgICByZXR1cm4gdmFsLml0ZW1zO1xuICAgIH1cbn1cbmV4cG9ydHMubWF5YmVVbndyYXBBcnJheVNjaGVtYSA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWE7XG4vKipcbiAqIFV0aWxpdHkgdGhhdCBleGFtaW5lcyBhIEphdmFTY3JpcHQgdmFsdWUgYW5kIGF0dGVtcHRzIHRvIGluZmVyIGEgc2NoZW1hIGRlZmluaXRpb25cbiAqIHRoYXQgZGVzY3JpYmVzIGl0LlxuICpcbiAqIEl0IGlzIHZhc3RseSBwcmVmZXJhYmxlIHRvIGRlZmluZSBhIHNjaGVtYSBtYW51YWxseS4gQSBjbGVhciBhbmQgYWNjdXJhdGUgc2NoZW1hIGlzIG9uZSBvZiB0aGVcbiAqIGZ1bmRhbWVudGFscyBvZiBhIGdvb2QgcGFjay4gSG93ZXZlciwgZm9yIGRhdGEgdGhhdCBpcyB0cnVseSBkeW5hbWljIGZvciB3aGljaCBhIHNjaGVtYSBjYW4ndFxuICogYmUga25vd24gaW4gYWR2YW5jZSBub3IgY2FuIGEgZnVuY3Rpb24gYmUgd3JpdHRlbiB0byBnZW5lcmF0ZSBhIGR5bmFtaWMgc2NoZW1hIGZyb20gb3RoZXJcbiAqIGlucHV0cywgaXQgbWF5IGJlIHVzZWZ1bCB0byB1cyB0aGlzIGhlbHBlciB0byBzbmlmZiB0aGUgcmV0dXJuIHZhbHVlIGFuZCBnZW5lcmF0ZSBhIGJhc2ljXG4gKiBpbmZlcnJlZCBzY2hlbWEgZnJvbSBpdC5cbiAqXG4gKiBUaGlzIHV0aWxpdHkgZG9lcyBOT1QgYXR0ZW1wdCB0byBkZXRlcm1pbmUge0BsaW5rIE9iamVjdFNjaGVtYURlZmluaXRpb24uaWRQcm9wZXJ0eX0gb3JcbiAqIHtAbGluayBPYmplY3RTY2hlbWFEZWZpbml0aW9uLmRpc3BsYXlQcm9wZXJ0eX0gYXR0cmlidXRlcyBmb3JcbiAqIGFuIG9iamVjdCBzY2hlbWEsIHRob3NlIGFyZSBsZWZ0IHVuZGVmaW5lZC5cbiAqL1xuZnVuY3Rpb24gZ2VuZXJhdGVTY2hlbWEob2JqKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuICAgICAgICBpZiAob2JqLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdNdXN0IGhhdmUgcmVwcmVzZW50YXRpdmUgdmFsdWUuJyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLkFycmF5LCBpdGVtczogZ2VuZXJhdGVTY2hlbWEob2JqWzBdKSB9O1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgY29uc3QgcHJvcGVydGllcyA9IHt9O1xuICAgICAgICBpZiAob2JqID09PSBudWxsKSB7XG4gICAgICAgICAgICAvLyBEZWZhdWx0IG51bGxzIHRvIHN0cmluZyB3aGljaCBpcyB0aGUgbGVhc3QgY29tbW9uIGRlbm9taW5hdG9yLlxuICAgICAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLlN0cmluZyB9O1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgICAgICAgaWYgKG9iai5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICAgICAgcHJvcGVydGllc1trZXldID0gZ2VuZXJhdGVTY2hlbWEob2JqW2tleV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXMgfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLlN0cmluZyB9O1xuICAgIH1cbiAgICBlbHNlIGlmICh0eXBlb2Ygb2JqID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLkJvb2xlYW4gfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLk51bWJlciB9O1xuICAgIH1cbiAgICByZXR1cm4gKDAsIGVuc3VyZV81LmVuc3VyZVVucmVhY2hhYmxlKShvYmopO1xufVxuZXhwb3J0cy5nZW5lcmF0ZVNjaGVtYSA9IGdlbmVyYXRlU2NoZW1hO1xuLyoqXG4gKiBBIHdyYXBwZXIgZm9yIGNyZWF0aW5nIGFueSBzY2hlbWEgZGVmaW5pdGlvbi5cbiAqXG4gKiBJZiB5b3UgYXJlIGNyZWF0aW5nIGEgc2NoZW1hIGZvciBhbiBvYmplY3QgKGFzIG9wcG9zZWQgdG8gYSBzY2FsYXIgb3IgYXJyYXkpLFxuICogdXNlIHRoZSBtb3JlIHNwZWNpZmljIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfS5cbiAqXG4gKiBJdCBpcyBhbHdheXMgcmVjb21tZW5kZWQgdG8gdXNlIHdyYXBwZXIgZnVuY3Rpb25zIGZvciBjcmVhdGluZyB0b3AtbGV2ZWwgc2NoZW1hXG4gKiBvYmplY3RzIHJhdGhlciB0aGFuIHNwZWNpZnlpbmcgb2JqZWN0IGxpdGVyYWxzLiBXcmFwcGVycyB2YWxpZGF0ZSB5b3VyIHNjaGVtYXNcbiAqIGF0IGNyZWF0aW9uIHRpbWUsIHByb3ZpZGUgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsIGFuZCBjYW4gcmVkdWNlXG4gKiBib2lsZXJwbGF0ZS5cbiAqXG4gKiBBdCB0aGlzIHRpbWUsIHRoaXMgd3JhcHBlciBwcm92aWRlcyBvbmx5IGJldHRlciBUeXBlU2NyaXB0IHR5cGUgaW5mZXJlbmNlLFxuICogYnV0IGl0IG1heSBkbyB2YWxpZGF0aW9uIGluIGEgZnV0dXJlIFNESyB2ZXJzaW9uLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZVNjaGVtYSh7XG4gKiAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICogICBpdGVtczoge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZ30sXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlU2NoZW1hKHNjaGVtYSkge1xuICAgIHJldHVybiBzY2hlbWE7XG59XG5leHBvcnRzLm1ha2VTY2hlbWEgPSBtYWtlU2NoZW1hO1xuLyoqXG4gKiBBIHdyYXBwZXIgZm9yIGNyZWF0aW5nIGEgc2NoZW1hIGRlZmluaXRpb24gZm9yIGFuIG9iamVjdCB2YWx1ZS5cbiAqXG4gKiBJdCBpcyBhbHdheXMgcmVjb21tZW5kZWQgdG8gdXNlIHdyYXBwZXIgZnVuY3Rpb25zIGZvciBjcmVhdGluZyB0b3AtbGV2ZWwgc2NoZW1hXG4gKiBvYmplY3RzIHJhdGhlciB0aGFuIHNwZWNpZnlpbmcgb2JqZWN0IGxpdGVyYWxzLiBXcmFwcGVycyB2YWxpZGF0ZSB5b3VyIHNjaGVtYXNcbiAqIGF0IGNyZWF0aW9uIHRpbWUsIHByb3ZpZGUgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsIGFuZCBjYW4gcmVkdWNlXG4gKiBib2lsZXJwbGF0ZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICogICBpZDogXCJlbWFpbFwiLFxuICogICBwcmltYXJ5OiBcIm5hbWVcIixcbiAqICAgcHJvcGVydGllczoge1xuICogICAgIGVtYWlsOiB7dHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLCByZXF1aXJlZDogdHJ1ZX0sXG4gKiAgICAgbmFtZToge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICogICB9LFxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZU9iamVjdFNjaGVtYShzY2hlbWFEZWYpIHtcbiAgICBjb25zdCBzY2hlbWEgPSB7IC4uLnNjaGVtYURlZiwgdHlwZTogVmFsdWVUeXBlLk9iamVjdCB9O1xuICAgIC8vIEluIGNhc2UgYSBzaW5nbGUgc2NoZW1hIG9iamVjdCB3YXMgdXNlZCBmb3IgbXVsdGlwbGUgcHJvcGVydGllcywgbWFrZSBjb3BpZXMgZm9yIGVhY2ggb2YgdGhlbS5cbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhzY2hlbWEucHJvcGVydGllcykpIHtcbiAgICAgICAgLy8gJ3R5cGUnIHdhcyBqdXN0IGNyZWF0ZWQgZnJvbSBzY3JhdGNoIGFib3ZlXG4gICAgICAgIGlmIChrZXkgIT09ICd0eXBlJykge1xuICAgICAgICAgICAgLy8gVHlwZXNjcmlwdCBkb2Vzbid0IGxpa2UgdGhlIHJhdyBzY2hlbWEucHJvcGVydGllc1trZXldIChvbiB0aGUgbGVmdCBvbmx5IHRob3VnaC4uLilcbiAgICAgICAgICAgIGNvbnN0IHR5cGVkS2V5ID0ga2V5O1xuICAgICAgICAgICAgY29uc3Qgc2NoZW1hRm9yT3B0aW9ucyA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWEoc2NoZW1hLnByb3BlcnRpZXNba2V5XSk7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25zVmFsdWUgPSBzY2hlbWFGb3JPcHRpb25zID09PSBudWxsIHx8IHNjaGVtYUZvck9wdGlvbnMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHNjaGVtYUZvck9wdGlvbnMub3B0aW9ucztcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvbnNGdW5jdGlvbiA9IHR5cGVvZiBvcHRpb25zVmFsdWUgPT09ICdmdW5jdGlvbicgPyBvcHRpb25zVmFsdWUgOiB1bmRlZmluZWQ7XG4gICAgICAgICAgICBzY2hlbWEucHJvcGVydGllc1t0eXBlZEtleV0gPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHNjaGVtYS5wcm9wZXJ0aWVzW2tleV0pO1xuICAgICAgICAgICAgLy8gT3B0aW9ucyBnZXRzIG1hbnVhbGx5IGNvcGllZCBvdmVyIGJlY2F1c2UgaXQgbWF5IGJlIGEgZnVuY3Rpb24sIHdoaWNoIGRlZXBDb3B5IHdvdWxkbid0XG4gICAgICAgICAgICAvLyBzdXBwb3J0LlxuICAgICAgICAgICAgaWYgKG9wdGlvbnNGdW5jdGlvbikge1xuICAgICAgICAgICAgICAgIGNvbnN0IHNjaGVtYUNvcHlGb3JPcHRpb25zID0gbWF5YmVVbndyYXBBcnJheVNjaGVtYShzY2hlbWEucHJvcGVydGllc1t0eXBlZEtleV0pO1xuICAgICAgICAgICAgICAgICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHNjaGVtYUNvcHlGb3JPcHRpb25zLCAnZGVlcENvcHkoKSBicm9rZSBtYXliZVVud3JhcEFycmF5U2NoZW1hPy4uLicpO1xuICAgICAgICAgICAgICAgIHNjaGVtYUNvcHlGb3JPcHRpb25zLm9wdGlvbnMgPSBvcHRpb25zRnVuY3Rpb247XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgdmFsaWRhdGVPYmplY3RTY2hlbWEoc2NoZW1hKTtcbiAgICByZXR1cm4gc2NoZW1hO1xufVxuZXhwb3J0cy5tYWtlT2JqZWN0U2NoZW1hID0gbWFrZU9iamVjdFNjaGVtYTtcbmZ1bmN0aW9uIHZhbGlkYXRlT2JqZWN0U2NoZW1hKHNjaGVtYSkge1xuICAgIC8vIFRPRE8oam9uYXRoYW4pOiBUaGVzZSBzaG91bGQgYWxsIG1vdmUgdG8gdXBsb2FkX3ZhbGlkYXRpb24gY2hlY2tzLCBzaW5jZSB0aGVzZSBhcmVuJ3QgZ2V0dGluZ1xuICAgIC8vIGVuZm9yY2VkIG9uIHVwbG9hZCBhbmQgYSBoYWNrZWQgQ0xJIGNvdWxkIGp1c3QgYnlwYXNzIHRoZXNlLlxuICAgIC8vIFRoZXNlIGFyZW4ndCBwYXJ0aWN1bGFybHkgaW1wb3J0YW50IGNoZWNrcywgdGhleSdyZSBtb3JlIGp1c3QgYWlkcyBmb3IgdGhlIG1ha2VyXG4gICAgLy8gc28gdGhhdCB0aGVpciByZWZlcmVuY2UgYW5kIHBlb3BsZSB2YWx1ZXMgd29uJ3QgYmUgYnJva2VuIGF0IHJ1bnRpbWUuXG4gICAgaWYgKHNjaGVtYS5jb2RhVHlwZSA9PT0gVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UpIHtcbiAgICAgICAgY29uc3QgeyBpZCwgaWRlbnRpdHksIHByaW1hcnkgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkLCAnaWRQcm9wZXJ0eScsIHNjaGVtYS5jb2RhVHlwZSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkZW50aXR5LCAnaWRlbnRpdHknLCBzY2hlbWEuY29kYVR5cGUpO1xuICAgICAgICBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShwcmltYXJ5LCAnZGlzcGxheVByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpLCBzY2hlbWEsICdpZFByb3BlcnR5Jyk7XG4gICAgICAgIGNoZWNrU2NoZW1hUHJvcGVydHlJc1JlcXVpcmVkKCgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHByaW1hcnkpLCBzY2hlbWEsICdkaXNwbGF5UHJvcGVydHknKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYS5jb2RhVHlwZSA9PT0gVmFsdWVIaW50VHlwZS5QZXJzb24pIHtcbiAgICAgICAgY29uc3QgeyBpZCB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICAgICAgY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoaWQsICdpZFByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpLCBzY2hlbWEsICdpZFByb3BlcnR5Jyk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgW19wcm9wZXJ0eUtleSwgcHJvcGVydHlTY2hlbWFdIG9mIE9iamVjdC5lbnRyaWVzKHNjaGVtYS5wcm9wZXJ0aWVzKSkge1xuICAgICAgICBpZiAocHJvcGVydHlTY2hlbWEudHlwZSA9PT0gVmFsdWVUeXBlLk9iamVjdCkge1xuICAgICAgICAgICAgdmFsaWRhdGVPYmplY3RTY2hlbWEocHJvcGVydHlTY2hlbWEpO1xuICAgICAgICB9XG4gICAgfVxufVxuZnVuY3Rpb24gY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoZmllbGQsIGZpZWxkTmFtZSwgY29kYVR5cGUpIHtcbiAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShmaWVsZCwgYE9iamVjdHMgd2l0aCBjb2RhVHlwZSBcIiR7Y29kYVR5cGV9XCIgcmVxdWlyZSBhIFwiJHtmaWVsZE5hbWV9XCIgcHJvcGVydHkgaW4gdGhlIHNjaGVtYSBkZWZpbml0aW9uLmApO1xufVxuZnVuY3Rpb24gY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoZmllbGQsIHNjaGVtYSwgcmVmZXJlbmNlZEJ5UHJvcGVydHlOYW1lKSB7XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzLCBjb2RhVHlwZSB9ID0gc2NoZW1hO1xuICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKHByb3BlcnRpZXNbZmllbGRdLCBgJHtyZWZlcmVuY2VkQnlQcm9wZXJ0eU5hbWV9IHNldCB0byB1bmRlZmluZWQgZmllbGQgXCIke2ZpZWxkfVwiYCk7XG4gICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikocHJvcGVydGllc1tmaWVsZF0ucmVxdWlyZWQsIGBGaWVsZCBcIiR7ZmllbGR9XCIgbXVzdCBiZSBtYXJrZWQgYXMgcmVxdWlyZWQgaW4gc2NoZW1hIHdpdGggY29kYVR5cGUgXCIke2NvZGFUeXBlfVwiLmApO1xufVxuLyoqXG4gKiBOb3JtYWxpemVzIGEgc2NoZW1hIGtleSBpbnRvIFBhc2NhbENhc2UuXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpIHtcbiAgICAvLyBDb2xvbnMgY2F1c2UgcHJvYmxlbXMgaW4gb3VyIGZvcm11bGEgaGFuZGxpbmcuXG4gICAgcmV0dXJuICgwLCBwYXNjYWxjYXNlXzEuZGVmYXVsdCkoa2V5KS5yZXBsYWNlKC86L2csICdfJyk7XG59XG5leHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleSA9IG5vcm1hbGl6ZVNjaGVtYUtleTtcbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBwcm9wZXJ0eSBrZXkgcGF0aC4gVGhpcyBpbnRlcnByZXRzIFwiLlwicyBhcyBhY2Nlc3Npbmcgb2JqZWN0IHByb3BlcnRpZXNcbiAqIGFuZCBcIltdXCIgYXMgYWNjZXNzaW5nIGFycmF5IGl0ZW1zLiBVc2VzIG5vcm1hbGl6ZVNjaGVtYUtleSB0byBub3JtYWxpemUgZWFjaCBwYXJ0IGluLWJldHdlZW4uXG4gKlxuICogVGhpcyBpcyB1c2VkIGZvciBvYmplY3Qgc2NoZW1hIHByb3BlcnRpZXMgdGhhdCBzdXBwb3J0IHBhdGggcHJvamVjdGlvbi5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplU2NoZW1hS2V5UGF0aChrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgLy8gVHJ5IGFuIGV4YWN0IG1hdGNoIG9uIHRoZSBwcm9wZXJ0aWVzIGZpcnN0LlxuICAgIGlmIChub3JtYWxpemVkUHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShub3JtYWxpemVTY2hlbWFLZXkoa2V5KSkpIHtcbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpO1xuICAgIH1cbiAgICAvLyBUcnkgc3BsaXR0aW5nIGJ5IC4gdG8gaGFuZGxlIGpzb24gcGF0aHMuXG4gICAgcmV0dXJuIGtleVxuICAgICAgICAuc3BsaXQoJy4nKVxuICAgICAgICAubWFwKHZhbCA9PiB7XG4gICAgICAgIGxldCBwYXJ0VG9Ob3JtYWxpemUgPSB2YWw7XG4gICAgICAgIGxldCBwYXJ0VG9JZ25vcmVOb3JtYWxpemF0aW9uID0gJyc7XG4gICAgICAgIC8vIEhhbmRsZXMgYXJyYXkgcGF0aGluZy5cbiAgICAgICAgaWYgKHZhbC5pbmNsdWRlcygnWycpKSB7XG4gICAgICAgICAgICBwYXJ0VG9Ob3JtYWxpemUgPSB2YWwuc3Vic3RyaW5nKDAsIHZhbC5pbmRleE9mKCdbJykpO1xuICAgICAgICAgICAgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbiA9IHZhbC5zdWJzdHJpbmcodmFsLmluZGV4T2YoJ1snKSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleShwYXJ0VG9Ob3JtYWxpemUpICsgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbjtcbiAgICB9KVxuICAgICAgICAuam9pbignLicpO1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWFLZXlQYXRoID0gbm9ybWFsaXplU2NoZW1hS2V5UGF0aDtcbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBQcm9wZXJ0eUlkZW50aWZpZXIgYnkgY29udmVydGluZyBpdCB0byBQYXNjYWxDYXNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoa2V5LCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIGlmICh0eXBlb2Yga2V5ID09PSAnc3RyaW5nJykge1xuICAgICAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hS2V5UGF0aChrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKTtcbiAgICB9XG4gICAgY29uc3QgeyBsYWJlbCwgcHJvcGVydHk6IHZhbHVlLCBwbGFjZWhvbGRlciwgLi4ucmVzdCB9ID0ga2V5O1xuICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICByZXR1cm4ge1xuICAgICAgICBwcm9wZXJ0eTogbm9ybWFsaXplU2NoZW1hS2V5UGF0aCh2YWx1ZSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgcGxhY2Vob2xkZXIsXG4gICAgfTtcbn1cbmZ1bmN0aW9uIG5vcm1hbGl6ZUluZGV4UHJvcGVydHkodmFsdWUsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgJ3N0cmF0ZWd5JyBpbiB2YWx1ZSkge1xuICAgICAgICBjb25zdCB7IHByb3BlcnR5LCBzdHJhdGVneSwgLi4ucmVzdCB9ID0gdmFsdWU7XG4gICAgICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHByb3BlcnR5OiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSxcbiAgICAgICAgICAgIHN0cmF0ZWd5LFxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHZhbHVlLCBub3JtYWxpemVkUHJvcGVydGllcyk7XG59XG5mdW5jdGlvbiBub3JtYWxpemVJbmRleERlZmluaXRpb24oaW5kZXgsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzLCBjb250ZXh0UHJvcGVydGllcywgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgLi4ucmVzdCB9ID0gaW5kZXg7XG4gICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgIHJldHVybiB7XG4gICAgICAgIHByb3BlcnRpZXM6IHByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplSW5kZXhQcm9wZXJ0eShwcm9wLCBub3JtYWxpemVkUHJvcGVydGllcykpLFxuICAgICAgICBjb250ZXh0UHJvcGVydGllczogY29udGV4dFByb3BlcnRpZXNcbiAgICAgICAgICAgID8gY29udGV4dFByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSlcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBwb3B1bGFyaXR5UmFua1Byb3BlcnR5OiBwb3B1bGFyaXR5UmFua1Byb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihwb3B1bGFyaXR5UmFua1Byb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgIH07XG59XG4vKipcbiAqIEF0dGVtcHRzIHRvIHRyYW5zZm9ybSBhIHByb3BlcnR5IHZhbHVlICh3aGljaCBtYXkgYmUgYSBqc29uLXBhdGggc3RyaW5nIG9yIGEgbm9ybWFsIG9iamVjdCBzY2hlbWEgcHJvcGVydHkpIGludG9cbiAqIGEgcGF0aCB0byBhY2Nlc3MgdGhlIHJlbGV2YW50IHNjaGVtYS4gU3BlY2lmaWNhbGx5IHRoaXMgaGFuZGxlcyB0aGUgY2FzZSBvZlxuICogICAxKSBvYmplY3Qgc2NoZW1hcyB3aGljaCBoYXZlIGFuIGludGVybWVkaWF0ZSBgcHJvcGVydGllc2Agb2JqZWN0IGFuZFxuICogICAyKSBhcnJheSBzY2hlbWFzIHdoaWNoIGhhdmUgYW4gaW50ZXJtZWRpYXRlIGBpdGVtc2Agb2JqZWN0IHRvIHRyYXZlcnNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eVZhbHVlUGF0aEludG9TY2hlbWFQYXRoKHByb3BlcnR5VmFsdWUpIHtcbiAgICBjb25zdCBub3JtYWxpemVkVmFsdWUgPSBwcm9wZXJ0eVZhbHVlXG4gICAgICAgIC5zcGxpdCgnLicpXG4gICAgICAgIC5tYXAodmFsID0+IHtcbiAgICAgICAgcmV0dXJuIHZhbC5yZXBsYWNlKC9cXFsoLio/KVxcXS8sICcuaXRlbXMnKTtcbiAgICB9KVxuICAgICAgICAuam9pbignLnByb3BlcnRpZXMuJyk7XG4gICAgcmV0dXJuIG5vcm1hbGl6ZWRWYWx1ZTtcbn1cbmV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlWYWx1ZVBhdGhJbnRvU2NoZW1hUGF0aCA9IG5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGg7XG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWEoc2NoZW1hKSB7XG4gICAgaWYgKGlzQXJyYXkoc2NoZW1hKSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgLi4uc2NoZW1hLFxuICAgICAgICAgICAgdHlwZTogVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IG5vcm1hbGl6ZVNjaGVtYShzY2hlbWEuaXRlbXMpLFxuICAgICAgICB9O1xuICAgIH1cbiAgICBlbHNlIGlmIChpc09iamVjdChzY2hlbWEpKSB7XG4gICAgICAgIC8vIFRoZSBgYXMgVGAgaGVyZSBzZWVtcyBsaWtlIGEgdHlwZXNjcmlwdCBidWcuLi4gc2hvdWxkbid0IHRoZSBhYm92ZSB0eXBlZ3VhcmQgYmVcbiAgICAgICAgLy8gc3VmZmljaWVudCB0byBkZWZpbmUgVCA9PT0gR2VuZXJpY09iamVjdFNjaGVtYT9cbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZU9iamVjdFNjaGVtYShzY2hlbWEpO1xuICAgIH1cbiAgICAvLyBXZSBhbHdheXMgbWFrZSBhIGNvcHkgb2YgdGhlIGlucHV0IHNjaGVtYSBzbyB3ZSBuZXZlciBhY2NpZGVudGFsbHkgbXV0YXRlIGl0LlxuICAgIHJldHVybiB7IC4uLnNjaGVtYSB9O1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWEgPSBub3JtYWxpemVTY2hlbWE7XG5mdW5jdGlvbiBub3JtYWxpemVPYmplY3RTY2hlbWEoc2NoZW1hKSB7XG4gICAgY29uc3Qgbm9ybWFsaXplZFByb3BlcnRpZXMgPSB7fTtcbiAgICBjb25zdCB7IGF0dHJpYnV0aW9uLCBvcHRpb25zLCByZXF1aXJlRm9yVXBkYXRlcywgY29kYVR5cGUsIGRlc2NyaXB0aW9uLCBkaXNwbGF5UHJvcGVydHksIGZlYXR1cmVkLCBmZWF0dXJlZFByb3BlcnRpZXMsIGlkLCBpZGVudGl0eSwgaWRQcm9wZXJ0eSwgcGFyZW50SWRQcm9wZXJ0eSwgaW1hZ2VQcm9wZXJ0eSwgaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzLCBsaW5rUHJvcGVydHksIHByaW1hcnksIHByb3BlcnRpZXMsIHNuaXBwZXRQcm9wZXJ0eSwgc3VidGl0bGVQcm9wZXJ0aWVzLCB0aXRsZVByb3BlcnR5LCB0eXBlLCBcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25hbWluZy1jb252ZW50aW9uXG4gICAgX19wYWNrSWQsIGNyZWF0ZWRBdFByb3BlcnR5LCBjcmVhdGVkQnlQcm9wZXJ0eSwgbW9kaWZpZWRBdFByb3BlcnR5LCBtb2RpZmllZEJ5UHJvcGVydHksIHVzZXJFbWFpbFByb3BlcnR5LCB1c2VySWRQcm9wZXJ0eSwgZ3JvdXBJZFByb3BlcnR5LCBtZW1iZXJHcm91cElkUHJvcGVydHksIGJvZHlUZXh0UHJvcGVydHksIHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIHZlcnNpb25Qcm9wZXJ0eSwgaW5kZXgsIC4uLnJlc3QgfSA9IHNjaGVtYTtcbiAgICAvLyBIYXZlIFRTIGVuc3VyZSB3ZSBkb24ndCBmb3JnZXQgYWJvdXQgbmV3IGZpZWxkcyBpbiB0aGlzIGZ1bmN0aW9uLlxuICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhwcm9wZXJ0aWVzKSkge1xuICAgICAgICBjb25zdCBub3JtYWxpemVkS2V5ID0gbm9ybWFsaXplU2NoZW1hS2V5KGtleSk7XG4gICAgICAgIGNvbnN0IHByb3BlcnR5ID0gcHJvcGVydGllc1trZXldO1xuICAgICAgICBjb25zdCB7IGRpc3BsYXlOYW1lLCBmaXhlZElkLCBmcm9tS2V5LCBtdXRhYmxlLCBvcmlnaW5hbEtleSwgcmVxdWlyZWQgfSA9IHByb3BlcnR5O1xuICAgICAgICBpZiAob3JpZ2luYWxLZXkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignT3JpZ2luYWwga2V5IGlzIG9ubHkgZm9yIGludGVybmFsIHVzZS4nKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBub3JtYWxpemVkUHJvcGVydHlBdHRycyA9IHtcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lLFxuICAgICAgICAgICAgZml4ZWRJZCxcbiAgICAgICAgICAgIGZyb21LZXk6IGZyb21LZXkgfHwgKG5vcm1hbGl6ZWRLZXkgIT09IGtleSA/IGtleSA6IHVuZGVmaW5lZCksXG4gICAgICAgICAgICBtdXRhYmxlLFxuICAgICAgICAgICAgb3JpZ2luYWxLZXk6IGtleSxcbiAgICAgICAgICAgIHJlcXVpcmVkLFxuICAgICAgICB9O1xuICAgICAgICBub3JtYWxpemVkUHJvcGVydGllc1tub3JtYWxpemVkS2V5XSA9IE9iamVjdC5hc3NpZ24obm9ybWFsaXplU2NoZW1hKHByb3BlcnR5KSwgbm9ybWFsaXplZFByb3BlcnR5QXR0cnMpO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBhdHRyaWJ1dGlvbixcbiAgICAgICAgb3B0aW9ucyxcbiAgICAgICAgcmVxdWlyZUZvclVwZGF0ZXMsXG4gICAgICAgIGNvZGFUeXBlLFxuICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgZGlzcGxheVByb3BlcnR5OiBkaXNwbGF5UHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFLZXkoZGlzcGxheVByb3BlcnR5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgZmVhdHVyZWQ6IGZlYXR1cmVkID8gZmVhdHVyZWQubWFwKG5vcm1hbGl6ZVNjaGVtYUtleSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGZlYXR1cmVkUHJvcGVydGllczogZmVhdHVyZWRQcm9wZXJ0aWVzID8gZmVhdHVyZWRQcm9wZXJ0aWVzLm1hcChub3JtYWxpemVTY2hlbWFLZXkpIDogdW5kZWZpbmVkLFxuICAgICAgICBpZDogaWQgPyBub3JtYWxpemVTY2hlbWFLZXkoaWQpIDogdW5kZWZpbmVkLFxuICAgICAgICBpZGVudGl0eSxcbiAgICAgICAgaWRQcm9wZXJ0eTogaWRQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYUtleShpZFByb3BlcnR5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgcGFyZW50SWRQcm9wZXJ0eTogcGFyZW50SWRQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYUtleShwYXJlbnRJZFByb3BlcnR5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaW1hZ2VQcm9wZXJ0eTogaW1hZ2VQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihpbWFnZVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIGluY2x1ZGVVbmtub3duUHJvcGVydGllcyxcbiAgICAgICAgbGlua1Byb3BlcnR5OiBsaW5rUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIobGlua1Byb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIHByaW1hcnk6IHByaW1hcnkgPyBub3JtYWxpemVTY2hlbWFLZXkocHJpbWFyeSkgOiB1bmRlZmluZWQsXG4gICAgICAgIHByb3BlcnRpZXM6IG5vcm1hbGl6ZWRQcm9wZXJ0aWVzLFxuICAgICAgICBzbmlwcGV0UHJvcGVydHk6IHNuaXBwZXRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoc25pcHBldFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBzdWJ0aXRsZVByb3BlcnRpZXM6IHN1YnRpdGxlUHJvcGVydGllc1xuICAgICAgICAgICAgPyBzdWJ0aXRsZVByb3BlcnRpZXMubWFwKHN1YlByb3AgPT4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHN1YlByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSlcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICB0aXRsZVByb3BlcnR5OiB0aXRsZVByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHRpdGxlUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgY3JlYXRlZEF0UHJvcGVydHk6IGNyZWF0ZWRBdFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihjcmVhdGVkQXRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgY3JlYXRlZEJ5UHJvcGVydHk6IGNyZWF0ZWRCeVByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihjcmVhdGVkQnlQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbW9kaWZpZWRBdFByb3BlcnR5OiBtb2RpZmllZEF0UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKG1vZGlmaWVkQXRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbW9kaWZpZWRCeVByb3BlcnR5OiBtb2RpZmllZEJ5UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKG1vZGlmaWVkQnlQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdXNlckVtYWlsUHJvcGVydHk6IHVzZXJFbWFpbFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih1c2VyRW1haWxQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdXNlcklkUHJvcGVydHk6IHVzZXJJZFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih1c2VySWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgZ3JvdXBJZFByb3BlcnR5OiBncm91cElkUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGdyb3VwSWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbWVtYmVyR3JvdXBJZFByb3BlcnR5OiBtZW1iZXJHcm91cElkUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKG1lbWJlckdyb3VwSWRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgYm9keVRleHRQcm9wZXJ0eTogYm9keVRleHRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoYm9keVRleHRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eTogcG9wdWxhcml0eVJhbmtQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdmVyc2lvblByb3BlcnR5OiB2ZXJzaW9uUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHZlcnNpb25Qcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgaW5kZXg6IGluZGV4ID8gbm9ybWFsaXplSW5kZXhEZWZpbml0aW9uKGluZGV4LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIHR5cGU6IFZhbHVlVHlwZS5PYmplY3QsXG4gICAgfTtcbn1cbmV4cG9ydHMubm9ybWFsaXplT2JqZWN0U2NoZW1hID0gbm9ybWFsaXplT2JqZWN0U2NoZW1hO1xuLyoqXG4gKiBDb252ZW5pZW5jZSBmb3IgY3JlYXRpbmcgYSByZWZlcmVuY2Ugb2JqZWN0IHNjaGVtYSBmcm9tIGFuIGV4aXN0aW5nIHNjaGVtYSBmb3IgdGhlXG4gKiBvYmplY3QuIENvcGllcyBvdmVyIHRoZSBpZGVudGl0eSwgaWRQcm9wZXJ0eSwgYW5kIGRpc3BsYXlQcm9wZXJ0eSBmcm9tIHRoZSBzY2hlbWEsXG4gKiBhbmQgdGhlIHN1YnNldCBvZiBwcm9wZXJ0aWVzIGluZGljYXRlZCBieSB0aGUgaWRQcm9wZXJ0eSBhbmQgZGlzcGxheVByb3BlcnR5LlxuICogQSByZWZlcmVuY2Ugc2NoZW1hIGNhbiBhbHdheXMgYmUgZGVmaW5lZCBkaXJlY3RseSwgYnV0IGlmIHlvdSBhbHJlYWR5IGhhdmUgYW4gb2JqZWN0XG4gKiBzY2hlbWEgaXQgcHJvdmlkZXMgYmV0dGVyIGNvZGUgcmV1c2UgdG8gZGVyaXZlIGEgcmVmZXJlbmNlIHNjaGVtYSBpbnN0ZWFkLlxuICovXG5mdW5jdGlvbiBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYShzY2hlbWEsIGlkZW50aXR5TmFtZSkge1xuICAgIGNvbnN0IHsgdHlwZSwgaWQsIHByaW1hcnksIGlkZW50aXR5LCBwcm9wZXJ0aWVzLCBvcHRpb25zLCByZXF1aXJlRm9yVXBkYXRlcyB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICBjb25zdCB7IG11dGFibGUgfSA9IHNjaGVtYTtcbiAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZGVudGl0eSB8fCBpZGVudGl0eU5hbWUsICdTb3VyY2Ugc2NoZW1hIG11c3QgaGF2ZSBhbiBpZGVudGl0eSBmaWVsZCwgb3IgeW91IG11c3QgcHJvdmlkZSBhbiBpZGVudGl0eSBuYW1lIGZvciB0aGUgcmVmZXJlbmNlLicpO1xuICAgIGNvbnN0IHZhbGlkSWQgPSAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZCk7XG4gICAgY29uc3QgcmVmZXJlbmNlUHJvcGVydGllcyA9IHsgW3ZhbGlkSWRdOiBwcm9wZXJ0aWVzW3ZhbGlkSWRdIH07XG4gICAgaWYgKHByaW1hcnkgJiYgcHJpbWFyeSAhPT0gaWQpIHtcbiAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1twcmltYXJ5XSwgYERpc3BsYXkgcHJvcGVydHkgXCIke3ByaW1hcnl9XCIgbXVzdCByZWZlciB0byBhIHZhbGlkIHByb3BlcnR5IHNjaGVtYS5gKTtcbiAgICAgICAgcmVmZXJlbmNlUHJvcGVydGllc1twcmltYXJ5XSA9IHByb3BlcnRpZXNbcHJpbWFyeV07XG4gICAgfVxuICAgIGNvbnN0IHJlZmVyZW5jZVNjaGVtYSA9IHtcbiAgICAgICAgY29kYVR5cGU6IFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLFxuICAgICAgICBkaXNwbGF5UHJvcGVydHk6IHByaW1hcnksXG4gICAgICAgIGlkZW50aXR5OiBpZGVudGl0eSB8fCB7IG5hbWU6ICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkZW50aXR5TmFtZSkgfSxcbiAgICAgICAgaWRQcm9wZXJ0eTogaWQsXG4gICAgICAgIG11dGFibGUsXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIHByb3BlcnRpZXM6IHJlZmVyZW5jZVByb3BlcnRpZXMsXG4gICAgICAgIHR5cGUsXG4gICAgICAgIHJlcXVpcmVGb3JVcGRhdGVzLFxuICAgIH07XG4gICAgcmV0dXJuIG1ha2VPYmplY3RTY2hlbWEocmVmZXJlbmNlU2NoZW1hKTtcbn1cbmV4cG9ydHMubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEgPSBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYTtcbi8qKlxuICogQ29udmVuaWVuY2UgZm9yIGRlZmluaW5nIHRoZSByZXN1bHQgc2NoZW1hIGZvciBhbiBhY3Rpb24uIFRoZSBpZGVudGl0eSBlbmFibGVzIENvZGEgdG9cbiAqIHVwZGF0ZSB0aGUgY29ycmVzcG9uZGluZyBzeW5jIHRhYmxlIHJvdywgaWYgaXQgZXhpc3RzLlxuICogWW91IGNvdWxkIGFkZCB0aGUgaWRlbnRpdHkgZGlyZWN0bHksIGJ1dCB0aGF0IHdvdWxkIG1ha2UgdGhlIHNjaGVtYSBsZXNzIHJlLXVzYWJsZS5cbiAqL1xuZnVuY3Rpb24gd2l0aElkZW50aXR5KHNjaGVtYSwgaWRlbnRpdHlOYW1lKSB7XG4gICAgcmV0dXJuIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAgICAuLi4oMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHNjaGVtYSksXG4gICAgICAgIGlkZW50aXR5OiB7IG5hbWU6ICgwLCBlbnN1cmVfNC5lbnN1cmVOb25FbXB0eVN0cmluZykoaWRlbnRpdHlOYW1lKSB9LFxuICAgIH0pO1xufVxuZXhwb3J0cy53aXRoSWRlbnRpdHkgPSB3aXRoSWRlbnRpdHk7XG4vKipcbiAqIElmIHNvbWVvbmUgdHJpZXMgdG8gcHV0IGEganMgZnVuY3Rpb24gaW50byBhIGdldFNjaGVtYSByZXN1bHQgaW4gYSBkeW5hbWljIHNjaGVtYSwgaXQncyBub3QgZ29pbmcgdG8gd29yay5cbiAqIFRoaXMgbWV0aG9kIGlzIHRvIGRldGVjdCB0aGlzIHByb2FjdGl2ZWx5IGFuZCBnaXZlIGEgY2xlYXIsIHVzZXItdmlzaWJsZSBlcnJvciBtZXNzYWdlLiBPdGhlcndpc2UgdGhlIGVycm9yXG4gKiB0aGV5J2QgZ2V0IHdvdWxkIGJlIGFuIGludGVybmFsIGVycm9yLCBhbmQgdGhlIHBhY2sgbWFrZXIgdG9vbHMgbG9ncyB3b3VsZCBqdXN0IG1lbnRpb24gdGhhdCBzdHJ1Y3R1cmVkIGNsb25lXG4gKiBmYWlsZWQgdG8gY29weSBhIGZ1bmN0aW9uLlxuICovXG5mdW5jdGlvbiB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihkeW5hbWljU2NoZW1hLCBwYXJlbnRLZXkpIHtcbiAgICBpZiAoIWR5bmFtaWNTY2hlbWEpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoQXJyYXkuaXNBcnJheShkeW5hbWljU2NoZW1hKSkge1xuICAgICAgICBkeW5hbWljU2NoZW1hLmZvckVhY2goaXRlbSA9PiB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihpdGVtKSk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBkeW5hbWljU2NoZW1hID09PSAnb2JqZWN0Jykge1xuICAgICAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhkeW5hbWljU2NoZW1hKSkge1xuICAgICAgICAgICAgdGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24oZHluYW1pY1NjaGVtYVtrZXldLCBrZXkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZHluYW1pY1NjaGVtYSA9PT0gJ2Z1bmN0aW9uJyAmJiBwYXJlbnRLZXkgPT09ICdvcHRpb25zJykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1N5bmMgdGFibGVzIHdpdGggZHluYW1pYyBzY2hlbWFzIG11c3QgdXNlIFwib3B0aW9uczogT3B0aW9uc1R5cGUuRHluYW1pY1wiIGluc3RlYWQgb2YgXCJvcHRpb25zOiAoKSA9PiB7Li4ufScpO1xuICAgIH1cbn1cbmV4cG9ydHMudGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24gPSB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbjtcbiIsICJ2YXIgY2xvbmUgPSAoZnVuY3Rpb24oKSB7XG4ndXNlIHN0cmljdCc7XG5cbmZ1bmN0aW9uIF9pbnN0YW5jZW9mKG9iaiwgdHlwZSkge1xuICByZXR1cm4gdHlwZSAhPSBudWxsICYmIG9iaiBpbnN0YW5jZW9mIHR5cGU7XG59XG5cbnZhciBuYXRpdmVNYXA7XG50cnkge1xuICBuYXRpdmVNYXAgPSBNYXA7XG59IGNhdGNoKF8pIHtcbiAgLy8gbWF5YmUgYSByZWZlcmVuY2UgZXJyb3IgYmVjYXVzZSBubyBgTWFwYC4gR2l2ZSBpdCBhIGR1bW15IHZhbHVlIHRoYXQgbm9cbiAgLy8gdmFsdWUgd2lsbCBldmVyIGJlIGFuIGluc3RhbmNlb2YuXG4gIG5hdGl2ZU1hcCA9IGZ1bmN0aW9uKCkge307XG59XG5cbnZhciBuYXRpdmVTZXQ7XG50cnkge1xuICBuYXRpdmVTZXQgPSBTZXQ7XG59IGNhdGNoKF8pIHtcbiAgbmF0aXZlU2V0ID0gZnVuY3Rpb24oKSB7fTtcbn1cblxudmFyIG5hdGl2ZVByb21pc2U7XG50cnkge1xuICBuYXRpdmVQcm9taXNlID0gUHJvbWlzZTtcbn0gY2F0Y2goXykge1xuICBuYXRpdmVQcm9taXNlID0gZnVuY3Rpb24oKSB7fTtcbn1cblxuLyoqXG4gKiBDbG9uZXMgKGNvcGllcykgYW4gT2JqZWN0IHVzaW5nIGRlZXAgY29weWluZy5cbiAqXG4gKiBUaGlzIGZ1bmN0aW9uIHN1cHBvcnRzIGNpcmN1bGFyIHJlZmVyZW5jZXMgYnkgZGVmYXVsdCwgYnV0IGlmIHlvdSBhcmUgY2VydGFpblxuICogdGhlcmUgYXJlIG5vIGNpcmN1bGFyIHJlZmVyZW5jZXMgaW4geW91ciBvYmplY3QsIHlvdSBjYW4gc2F2ZSBzb21lIENQVSB0aW1lXG4gKiBieSBjYWxsaW5nIGNsb25lKG9iaiwgZmFsc2UpLlxuICpcbiAqIENhdXRpb246IGlmIGBjaXJjdWxhcmAgaXMgZmFsc2UgYW5kIGBwYXJlbnRgIGNvbnRhaW5zIGNpcmN1bGFyIHJlZmVyZW5jZXMsXG4gKiB5b3VyIHByb2dyYW0gbWF5IGVudGVyIGFuIGluZmluaXRlIGxvb3AgYW5kIGNyYXNoLlxuICpcbiAqIEBwYXJhbSBgcGFyZW50YCAtIHRoZSBvYmplY3QgdG8gYmUgY2xvbmVkXG4gKiBAcGFyYW0gYGNpcmN1bGFyYCAtIHNldCB0byB0cnVlIGlmIHRoZSBvYmplY3QgdG8gYmUgY2xvbmVkIG1heSBjb250YWluXG4gKiAgICBjaXJjdWxhciByZWZlcmVuY2VzLiAob3B0aW9uYWwgLSB0cnVlIGJ5IGRlZmF1bHQpXG4gKiBAcGFyYW0gYGRlcHRoYCAtIHNldCB0byBhIG51bWJlciBpZiB0aGUgb2JqZWN0IGlzIG9ubHkgdG8gYmUgY2xvbmVkIHRvXG4gKiAgICBhIHBhcnRpY3VsYXIgZGVwdGguIChvcHRpb25hbCAtIGRlZmF1bHRzIHRvIEluZmluaXR5KVxuICogQHBhcmFtIGBwcm90b3R5cGVgIC0gc2V0cyB0aGUgcHJvdG90eXBlIHRvIGJlIHVzZWQgd2hlbiBjbG9uaW5nIGFuIG9iamVjdC5cbiAqICAgIChvcHRpb25hbCAtIGRlZmF1bHRzIHRvIHBhcmVudCBwcm90b3R5cGUpLlxuICogQHBhcmFtIGBpbmNsdWRlTm9uRW51bWVyYWJsZWAgLSBzZXQgdG8gdHJ1ZSBpZiB0aGUgbm9uLWVudW1lcmFibGUgcHJvcGVydGllc1xuICogICAgc2hvdWxkIGJlIGNsb25lZCBhcyB3ZWxsLiBOb24tZW51bWVyYWJsZSBwcm9wZXJ0aWVzIG9uIHRoZSBwcm90b3R5cGVcbiAqICAgIGNoYWluIHdpbGwgYmUgaWdub3JlZC4gKG9wdGlvbmFsIC0gZmFsc2UgYnkgZGVmYXVsdClcbiovXG5mdW5jdGlvbiBjbG9uZShwYXJlbnQsIGNpcmN1bGFyLCBkZXB0aCwgcHJvdG90eXBlLCBpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICBpZiAodHlwZW9mIGNpcmN1bGFyID09PSAnb2JqZWN0Jykge1xuICAgIGRlcHRoID0gY2lyY3VsYXIuZGVwdGg7XG4gICAgcHJvdG90eXBlID0gY2lyY3VsYXIucHJvdG90eXBlO1xuICAgIGluY2x1ZGVOb25FbnVtZXJhYmxlID0gY2lyY3VsYXIuaW5jbHVkZU5vbkVudW1lcmFibGU7XG4gICAgY2lyY3VsYXIgPSBjaXJjdWxhci5jaXJjdWxhcjtcbiAgfVxuICAvLyBtYWludGFpbiB0d28gYXJyYXlzIGZvciBjaXJjdWxhciByZWZlcmVuY2VzLCB3aGVyZSBjb3JyZXNwb25kaW5nIHBhcmVudHNcbiAgLy8gYW5kIGNoaWxkcmVuIGhhdmUgdGhlIHNhbWUgaW5kZXhcbiAgdmFyIGFsbFBhcmVudHMgPSBbXTtcbiAgdmFyIGFsbENoaWxkcmVuID0gW107XG5cbiAgdmFyIHVzZUJ1ZmZlciA9IHR5cGVvZiBCdWZmZXIgIT0gJ3VuZGVmaW5lZCc7XG5cbiAgaWYgKHR5cGVvZiBjaXJjdWxhciA9PSAndW5kZWZpbmVkJylcbiAgICBjaXJjdWxhciA9IHRydWU7XG5cbiAgaWYgKHR5cGVvZiBkZXB0aCA9PSAndW5kZWZpbmVkJylcbiAgICBkZXB0aCA9IEluZmluaXR5O1xuXG4gIC8vIHJlY3Vyc2UgdGhpcyBmdW5jdGlvbiBzbyB3ZSBkb24ndCByZXNldCBhbGxQYXJlbnRzIGFuZCBhbGxDaGlsZHJlblxuICBmdW5jdGlvbiBfY2xvbmUocGFyZW50LCBkZXB0aCkge1xuICAgIC8vIGNsb25pbmcgbnVsbCBhbHdheXMgcmV0dXJucyBudWxsXG4gICAgaWYgKHBhcmVudCA9PT0gbnVsbClcbiAgICAgIHJldHVybiBudWxsO1xuXG4gICAgaWYgKGRlcHRoID09PSAwKVxuICAgICAgcmV0dXJuIHBhcmVudDtcblxuICAgIHZhciBjaGlsZDtcbiAgICB2YXIgcHJvdG87XG4gICAgaWYgKHR5cGVvZiBwYXJlbnQgIT0gJ29iamVjdCcpIHtcbiAgICAgIHJldHVybiBwYXJlbnQ7XG4gICAgfVxuXG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlTWFwKSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlTWFwKCk7XG4gICAgfSBlbHNlIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZVNldCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IG5hdGl2ZVNldCgpO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVQcm9taXNlKSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgIHBhcmVudC50aGVuKGZ1bmN0aW9uKHZhbHVlKSB7XG4gICAgICAgICAgcmVzb2x2ZShfY2xvbmUodmFsdWUsIGRlcHRoIC0gMSkpO1xuICAgICAgICB9LCBmdW5jdGlvbihlcnIpIHtcbiAgICAgICAgICByZWplY3QoX2Nsb25lKGVyciwgZGVwdGggLSAxKSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChjbG9uZS5fX2lzQXJyYXkocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBbXTtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNSZWdFeHAocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBuZXcgUmVnRXhwKHBhcmVudC5zb3VyY2UsIF9fZ2V0UmVnRXhwRmxhZ3MocGFyZW50KSk7XG4gICAgICBpZiAocGFyZW50Lmxhc3RJbmRleCkgY2hpbGQubGFzdEluZGV4ID0gcGFyZW50Lmxhc3RJbmRleDtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNEYXRlKHBhcmVudCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IERhdGUocGFyZW50LmdldFRpbWUoKSk7XG4gICAgfSBlbHNlIGlmICh1c2VCdWZmZXIgJiYgQnVmZmVyLmlzQnVmZmVyKHBhcmVudCkpIHtcbiAgICAgIGlmIChCdWZmZXIuYWxsb2NVbnNhZmUpIHtcbiAgICAgICAgLy8gTm9kZS5qcyA+PSA0LjUuMFxuICAgICAgICBjaGlsZCA9IEJ1ZmZlci5hbGxvY1Vuc2FmZShwYXJlbnQubGVuZ3RoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE9sZGVyIE5vZGUuanMgdmVyc2lvbnNcbiAgICAgICAgY2hpbGQgPSBuZXcgQnVmZmVyKHBhcmVudC5sZW5ndGgpO1xuICAgICAgfVxuICAgICAgcGFyZW50LmNvcHkoY2hpbGQpO1xuICAgICAgcmV0dXJuIGNoaWxkO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBFcnJvcikpIHtcbiAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwYXJlbnQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodHlwZW9mIHByb3RvdHlwZSA9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBwcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihwYXJlbnQpO1xuICAgICAgICBjaGlsZCA9IE9iamVjdC5jcmVhdGUocHJvdG8pO1xuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwcm90b3R5cGUpO1xuICAgICAgICBwcm90byA9IHByb3RvdHlwZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoY2lyY3VsYXIpIHtcbiAgICAgIHZhciBpbmRleCA9IGFsbFBhcmVudHMuaW5kZXhPZihwYXJlbnQpO1xuXG4gICAgICBpZiAoaW5kZXggIT0gLTEpIHtcbiAgICAgICAgcmV0dXJuIGFsbENoaWxkcmVuW2luZGV4XTtcbiAgICAgIH1cbiAgICAgIGFsbFBhcmVudHMucHVzaChwYXJlbnQpO1xuICAgICAgYWxsQ2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgfVxuXG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlTWFwKSkge1xuICAgICAgcGFyZW50LmZvckVhY2goZnVuY3Rpb24odmFsdWUsIGtleSkge1xuICAgICAgICB2YXIga2V5Q2hpbGQgPSBfY2xvbmUoa2V5LCBkZXB0aCAtIDEpO1xuICAgICAgICB2YXIgdmFsdWVDaGlsZCA9IF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKTtcbiAgICAgICAgY2hpbGQuc2V0KGtleUNoaWxkLCB2YWx1ZUNoaWxkKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVTZXQpKSB7XG4gICAgICBwYXJlbnQuZm9yRWFjaChmdW5jdGlvbih2YWx1ZSkge1xuICAgICAgICB2YXIgZW50cnlDaGlsZCA9IF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKTtcbiAgICAgICAgY2hpbGQuYWRkKGVudHJ5Q2hpbGQpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZm9yICh2YXIgaSBpbiBwYXJlbnQpIHtcbiAgICAgIHZhciBhdHRycztcbiAgICAgIGlmIChwcm90bykge1xuICAgICAgICBhdHRycyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocHJvdG8sIGkpO1xuICAgICAgfVxuXG4gICAgICBpZiAoYXR0cnMgJiYgYXR0cnMuc2V0ID09IG51bGwpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjaGlsZFtpXSA9IF9jbG9uZShwYXJlbnRbaV0sIGRlcHRoIC0gMSk7XG4gICAgfVxuXG4gICAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICAgIHZhciBzeW1ib2xzID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhwYXJlbnQpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzeW1ib2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIERvbid0IG5lZWQgdG8gd29ycnkgYWJvdXQgY2xvbmluZyBhIHN5bWJvbCBiZWNhdXNlIGl0IGlzIGEgcHJpbWl0aXZlLFxuICAgICAgICAvLyBsaWtlIGEgbnVtYmVyIG9yIHN0cmluZy5cbiAgICAgICAgdmFyIHN5bWJvbCA9IHN5bWJvbHNbaV07XG4gICAgICAgIHZhciBkZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihwYXJlbnQsIHN5bWJvbCk7XG4gICAgICAgIGlmIChkZXNjcmlwdG9yICYmICFkZXNjcmlwdG9yLmVudW1lcmFibGUgJiYgIWluY2x1ZGVOb25FbnVtZXJhYmxlKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY2hpbGRbc3ltYm9sXSA9IF9jbG9uZShwYXJlbnRbc3ltYm9sXSwgZGVwdGggLSAxKTtcbiAgICAgICAgaWYgKCFkZXNjcmlwdG9yLmVudW1lcmFibGUpIHtcbiAgICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoY2hpbGQsIHN5bWJvbCwge1xuICAgICAgICAgICAgZW51bWVyYWJsZTogZmFsc2VcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICAgICAgdmFyIGFsbFByb3BlcnR5TmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhwYXJlbnQpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhbGxQcm9wZXJ0eU5hbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBwcm9wZXJ0eU5hbWUgPSBhbGxQcm9wZXJ0eU5hbWVzW2ldO1xuICAgICAgICB2YXIgZGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocGFyZW50LCBwcm9wZXJ0eU5hbWUpO1xuICAgICAgICBpZiAoZGVzY3JpcHRvciAmJiBkZXNjcmlwdG9yLmVudW1lcmFibGUpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjaGlsZFtwcm9wZXJ0eU5hbWVdID0gX2Nsb25lKHBhcmVudFtwcm9wZXJ0eU5hbWVdLCBkZXB0aCAtIDEpO1xuICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoY2hpbGQsIHByb3BlcnR5TmFtZSwge1xuICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBjaGlsZDtcbiAgfVxuXG4gIHJldHVybiBfY2xvbmUocGFyZW50LCBkZXB0aCk7XG59XG5cbi8qKlxuICogU2ltcGxlIGZsYXQgY2xvbmUgdXNpbmcgcHJvdG90eXBlLCBhY2NlcHRzIG9ubHkgb2JqZWN0cywgdXNlZnVsbCBmb3IgcHJvcGVydHlcbiAqIG92ZXJyaWRlIG9uIEZMQVQgY29uZmlndXJhdGlvbiBvYmplY3QgKG5vIG5lc3RlZCBwcm9wcykuXG4gKlxuICogVVNFIFdJVEggQ0FVVElPTiEgVGhpcyBtYXkgbm90IGJlaGF2ZSBhcyB5b3Ugd2lzaCBpZiB5b3UgZG8gbm90IGtub3cgaG93IHRoaXNcbiAqIHdvcmtzLlxuICovXG5jbG9uZS5jbG9uZVByb3RvdHlwZSA9IGZ1bmN0aW9uIGNsb25lUHJvdG90eXBlKHBhcmVudCkge1xuICBpZiAocGFyZW50ID09PSBudWxsKVxuICAgIHJldHVybiBudWxsO1xuXG4gIHZhciBjID0gZnVuY3Rpb24gKCkge307XG4gIGMucHJvdG90eXBlID0gcGFyZW50O1xuICByZXR1cm4gbmV3IGMoKTtcbn07XG5cbi8vIHByaXZhdGUgdXRpbGl0eSBmdW5jdGlvbnNcblxuZnVuY3Rpb24gX19vYmpUb1N0cihvKSB7XG4gIHJldHVybiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwobyk7XG59XG5jbG9uZS5fX29ialRvU3RyID0gX19vYmpUb1N0cjtcblxuZnVuY3Rpb24gX19pc0RhdGUobykge1xuICByZXR1cm4gdHlwZW9mIG8gPT09ICdvYmplY3QnICYmIF9fb2JqVG9TdHIobykgPT09ICdbb2JqZWN0IERhdGVdJztcbn1cbmNsb25lLl9faXNEYXRlID0gX19pc0RhdGU7XG5cbmZ1bmN0aW9uIF9faXNBcnJheShvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgQXJyYXldJztcbn1cbmNsb25lLl9faXNBcnJheSA9IF9faXNBcnJheTtcblxuZnVuY3Rpb24gX19pc1JlZ0V4cChvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgUmVnRXhwXSc7XG59XG5jbG9uZS5fX2lzUmVnRXhwID0gX19pc1JlZ0V4cDtcblxuZnVuY3Rpb24gX19nZXRSZWdFeHBGbGFncyhyZSkge1xuICB2YXIgZmxhZ3MgPSAnJztcbiAgaWYgKHJlLmdsb2JhbCkgZmxhZ3MgKz0gJ2cnO1xuICBpZiAocmUuaWdub3JlQ2FzZSkgZmxhZ3MgKz0gJ2knO1xuICBpZiAocmUubXVsdGlsaW5lKSBmbGFncyArPSAnbSc7XG4gIHJldHVybiBmbGFncztcbn1cbmNsb25lLl9fZ2V0UmVnRXhwRmxhZ3MgPSBfX2dldFJlZ0V4cEZsYWdzO1xuXG5yZXR1cm4gY2xvbmU7XG59KSgpO1xuXG5pZiAodHlwZW9mIG1vZHVsZSA9PT0gJ29iamVjdCcgJiYgbW9kdWxlLmV4cG9ydHMpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBjbG9uZTtcbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3R5cGUnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gVHlwZUVycm9yO1xuIiwgIm1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgndXRpbCcpLmluc3BlY3Q7XG4iLCAidmFyIGhhc01hcCA9IHR5cGVvZiBNYXAgPT09ICdmdW5jdGlvbicgJiYgTWFwLnByb3RvdHlwZTtcbnZhciBtYXBTaXplRGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgJiYgaGFzTWFwID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihNYXAucHJvdG90eXBlLCAnc2l6ZScpIDogbnVsbDtcbnZhciBtYXBTaXplID0gaGFzTWFwICYmIG1hcFNpemVEZXNjcmlwdG9yICYmIHR5cGVvZiBtYXBTaXplRGVzY3JpcHRvci5nZXQgPT09ICdmdW5jdGlvbicgPyBtYXBTaXplRGVzY3JpcHRvci5nZXQgOiBudWxsO1xudmFyIG1hcEZvckVhY2ggPSBoYXNNYXAgJiYgTWFwLnByb3RvdHlwZS5mb3JFYWNoO1xudmFyIGhhc1NldCA9IHR5cGVvZiBTZXQgPT09ICdmdW5jdGlvbicgJiYgU2V0LnByb3RvdHlwZTtcbnZhciBzZXRTaXplRGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgJiYgaGFzU2V0ID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihTZXQucHJvdG90eXBlLCAnc2l6ZScpIDogbnVsbDtcbnZhciBzZXRTaXplID0gaGFzU2V0ICYmIHNldFNpemVEZXNjcmlwdG9yICYmIHR5cGVvZiBzZXRTaXplRGVzY3JpcHRvci5nZXQgPT09ICdmdW5jdGlvbicgPyBzZXRTaXplRGVzY3JpcHRvci5nZXQgOiBudWxsO1xudmFyIHNldEZvckVhY2ggPSBoYXNTZXQgJiYgU2V0LnByb3RvdHlwZS5mb3JFYWNoO1xudmFyIGhhc1dlYWtNYXAgPSB0eXBlb2YgV2Vha01hcCA9PT0gJ2Z1bmN0aW9uJyAmJiBXZWFrTWFwLnByb3RvdHlwZTtcbnZhciB3ZWFrTWFwSGFzID0gaGFzV2Vha01hcCA/IFdlYWtNYXAucHJvdG90eXBlLmhhcyA6IG51bGw7XG52YXIgaGFzV2Vha1NldCA9IHR5cGVvZiBXZWFrU2V0ID09PSAnZnVuY3Rpb24nICYmIFdlYWtTZXQucHJvdG90eXBlO1xudmFyIHdlYWtTZXRIYXMgPSBoYXNXZWFrU2V0ID8gV2Vha1NldC5wcm90b3R5cGUuaGFzIDogbnVsbDtcbnZhciBoYXNXZWFrUmVmID0gdHlwZW9mIFdlYWtSZWYgPT09ICdmdW5jdGlvbicgJiYgV2Vha1JlZi5wcm90b3R5cGU7XG52YXIgd2Vha1JlZkRlcmVmID0gaGFzV2Vha1JlZiA/IFdlYWtSZWYucHJvdG90eXBlLmRlcmVmIDogbnVsbDtcbnZhciBib29sZWFuVmFsdWVPZiA9IEJvb2xlYW4ucHJvdG90eXBlLnZhbHVlT2Y7XG52YXIgb2JqZWN0VG9TdHJpbmcgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyIGZ1bmN0aW9uVG9TdHJpbmcgPSBGdW5jdGlvbi5wcm90b3R5cGUudG9TdHJpbmc7XG52YXIgJG1hdGNoID0gU3RyaW5nLnByb3RvdHlwZS5tYXRjaDtcbnZhciAkc2xpY2UgPSBTdHJpbmcucHJvdG90eXBlLnNsaWNlO1xudmFyICRyZXBsYWNlID0gU3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlO1xudmFyICR0b1VwcGVyQ2FzZSA9IFN0cmluZy5wcm90b3R5cGUudG9VcHBlckNhc2U7XG52YXIgJHRvTG93ZXJDYXNlID0gU3RyaW5nLnByb3RvdHlwZS50b0xvd2VyQ2FzZTtcbnZhciAkdGVzdCA9IFJlZ0V4cC5wcm90b3R5cGUudGVzdDtcbnZhciAkY29uY2F0ID0gQXJyYXkucHJvdG90eXBlLmNvbmNhdDtcbnZhciAkam9pbiA9IEFycmF5LnByb3RvdHlwZS5qb2luO1xudmFyICRhcnJTbGljZSA9IEFycmF5LnByb3RvdHlwZS5zbGljZTtcbnZhciAkZmxvb3IgPSBNYXRoLmZsb29yO1xudmFyIGJpZ0ludFZhbHVlT2YgPSB0eXBlb2YgQmlnSW50ID09PSAnZnVuY3Rpb24nID8gQmlnSW50LnByb3RvdHlwZS52YWx1ZU9mIDogbnVsbDtcbnZhciBnT1BTID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scztcbnZhciBzeW1Ub1N0cmluZyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ3N5bWJvbCcgPyBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nIDogbnVsbDtcbnZhciBoYXNTaGFtbWVkU3ltYm9scyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ29iamVjdCc7XG4vLyBpZSwgYGhhcy10b3N0cmluZ3RhZy9zaGFtc1xudmFyIHRvU3RyaW5nVGFnID0gdHlwZW9mIFN5bWJvbCA9PT0gJ2Z1bmN0aW9uJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcgJiYgKHR5cGVvZiBTeW1ib2wudG9TdHJpbmdUYWcgPT09IGhhc1NoYW1tZWRTeW1ib2xzID8gJ29iamVjdCcgOiAnc3ltYm9sJylcbiAgICA/IFN5bWJvbC50b1N0cmluZ1RhZ1xuICAgIDogbnVsbDtcbnZhciBpc0VudW1lcmFibGUgPSBPYmplY3QucHJvdG90eXBlLnByb3BlcnR5SXNFbnVtZXJhYmxlO1xuXG52YXIgZ1BPID0gKHR5cGVvZiBSZWZsZWN0ID09PSAnZnVuY3Rpb24nID8gUmVmbGVjdC5nZXRQcm90b3R5cGVPZiA6IE9iamVjdC5nZXRQcm90b3R5cGVPZikgfHwgKFxuICAgIFtdLl9fcHJvdG9fXyA9PT0gQXJyYXkucHJvdG90eXBlIC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcHJvdG9cbiAgICAgICAgPyBmdW5jdGlvbiAoTykge1xuICAgICAgICAgICAgcmV0dXJuIE8uX19wcm90b19fOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXByb3RvXG4gICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4pO1xuXG5mdW5jdGlvbiBhZGROdW1lcmljU2VwYXJhdG9yKG51bSwgc3RyKSB7XG4gICAgaWYgKFxuICAgICAgICBudW0gPT09IEluZmluaXR5XG4gICAgICAgIHx8IG51bSA9PT0gLUluZmluaXR5XG4gICAgICAgIHx8IG51bSAhPT0gbnVtXG4gICAgICAgIHx8IChudW0gJiYgbnVtID4gLTEwMDAgJiYgbnVtIDwgMTAwMClcbiAgICAgICAgfHwgJHRlc3QuY2FsbCgvZS8sIHN0cilcbiAgICApIHtcbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG4gICAgdmFyIHNlcFJlZ2V4ID0gL1swLTldKD89KD86WzAtOV17M30pKyg/IVswLTldKSkvZztcbiAgICBpZiAodHlwZW9mIG51bSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgdmFyIGludCA9IG51bSA8IDAgPyAtJGZsb29yKC1udW0pIDogJGZsb29yKG51bSk7IC8vIHRydW5jKG51bSlcbiAgICAgICAgaWYgKGludCAhPT0gbnVtKSB7XG4gICAgICAgICAgICB2YXIgaW50U3RyID0gU3RyaW5nKGludCk7XG4gICAgICAgICAgICB2YXIgZGVjID0gJHNsaWNlLmNhbGwoc3RyLCBpbnRTdHIubGVuZ3RoICsgMSk7XG4gICAgICAgICAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChpbnRTdHIsIHNlcFJlZ2V4LCAnJCZfJykgKyAnLicgKyAkcmVwbGFjZS5jYWxsKCRyZXBsYWNlLmNhbGwoZGVjLCAvKFswLTldezN9KS9nLCAnJCZfJyksIC9fJC8sICcnKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChzdHIsIHNlcFJlZ2V4LCAnJCZfJyk7XG59XG5cbnZhciB1dGlsSW5zcGVjdCA9IHJlcXVpcmUoJy4vdXRpbC5pbnNwZWN0Jyk7XG52YXIgaW5zcGVjdEN1c3RvbSA9IHV0aWxJbnNwZWN0LmN1c3RvbTtcbnZhciBpbnNwZWN0U3ltYm9sID0gaXNTeW1ib2woaW5zcGVjdEN1c3RvbSkgPyBpbnNwZWN0Q3VzdG9tIDogbnVsbDtcblxudmFyIHF1b3RlcyA9IHtcbiAgICBfX3Byb3RvX186IG51bGwsXG4gICAgJ2RvdWJsZSc6ICdcIicsXG4gICAgc2luZ2xlOiBcIidcIlxufTtcbnZhciBxdW90ZVJFcyA9IHtcbiAgICBfX3Byb3RvX186IG51bGwsXG4gICAgJ2RvdWJsZSc6IC8oW1wiXFxcXF0pL2csXG4gICAgc2luZ2xlOiAvKFsnXFxcXF0pL2dcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaW5zcGVjdF8ob2JqLCBvcHRpb25zLCBkZXB0aCwgc2Vlbikge1xuICAgIHZhciBvcHRzID0gb3B0aW9ucyB8fCB7fTtcblxuICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSAmJiAhaGFzKHF1b3Rlcywgb3B0cy5xdW90ZVN0eWxlKSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJxdW90ZVN0eWxlXCIgbXVzdCBiZSBcInNpbmdsZVwiIG9yIFwiZG91YmxlXCInKTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgICBoYXMob3B0cywgJ21heFN0cmluZ0xlbmd0aCcpICYmICh0eXBlb2Ygb3B0cy5tYXhTdHJpbmdMZW5ndGggPT09ICdudW1iZXInXG4gICAgICAgICAgICA/IG9wdHMubWF4U3RyaW5nTGVuZ3RoIDwgMCAmJiBvcHRzLm1heFN0cmluZ0xlbmd0aCAhPT0gSW5maW5pdHlcbiAgICAgICAgICAgIDogb3B0cy5tYXhTdHJpbmdMZW5ndGggIT09IG51bGxcbiAgICAgICAgKVxuICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJtYXhTdHJpbmdMZW5ndGhcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYSBwb3NpdGl2ZSBpbnRlZ2VyLCBJbmZpbml0eSwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIHZhciBjdXN0b21JbnNwZWN0ID0gaGFzKG9wdHMsICdjdXN0b21JbnNwZWN0JykgPyBvcHRzLmN1c3RvbUluc3BlY3QgOiB0cnVlO1xuICAgIGlmICh0eXBlb2YgY3VzdG9tSW5zcGVjdCAhPT0gJ2Jvb2xlYW4nICYmIGN1c3RvbUluc3BlY3QgIT09ICdzeW1ib2wnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImN1c3RvbUluc3BlY3RcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYHRydWVgLCBgZmFsc2VgLCBvciBgXFwnc3ltYm9sXFwnYCcpO1xuICAgIH1cblxuICAgIGlmIChcbiAgICAgICAgaGFzKG9wdHMsICdpbmRlbnQnKVxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gbnVsbFxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gJ1xcdCdcbiAgICAgICAgJiYgIShwYXJzZUludChvcHRzLmluZGVudCwgMTApID09PSBvcHRzLmluZGVudCAmJiBvcHRzLmluZGVudCA+IDApXG4gICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImluZGVudFwiIG11c3QgYmUgXCJcXFxcdFwiLCBhbiBpbnRlZ2VyID4gMCwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIGlmIChoYXMob3B0cywgJ251bWVyaWNTZXBhcmF0b3InKSAmJiB0eXBlb2Ygb3B0cy5udW1lcmljU2VwYXJhdG9yICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignb3B0aW9uIFwibnVtZXJpY1NlcGFyYXRvclwiLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBgdHJ1ZWAgb3IgYGZhbHNlYCcpO1xuICAgIH1cbiAgICB2YXIgbnVtZXJpY1NlcGFyYXRvciA9IG9wdHMubnVtZXJpY1NlcGFyYXRvcjtcblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gJ3VuZGVmaW5lZCc7XG4gICAgfVxuICAgIGlmIChvYmogPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICdudWxsJztcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdib29sZWFuJykge1xuICAgICAgICByZXR1cm4gb2JqID8gJ3RydWUnIDogJ2ZhbHNlJztcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIGluc3BlY3RTdHJpbmcob2JqLCBvcHRzKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlmIChvYmogPT09IDApIHtcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eSAvIG9iaiA+IDAgPyAnMCcgOiAnLTAnO1xuICAgICAgICB9XG4gICAgICAgIHZhciBzdHIgPSBTdHJpbmcob2JqKTtcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgc3RyKSA6IHN0cjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdiaWdpbnQnKSB7XG4gICAgICAgIHZhciBiaWdJbnRTdHIgPSBTdHJpbmcob2JqKSArICduJztcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgYmlnSW50U3RyKSA6IGJpZ0ludFN0cjtcbiAgICB9XG5cbiAgICB2YXIgbWF4RGVwdGggPSB0eXBlb2Ygb3B0cy5kZXB0aCA9PT0gJ3VuZGVmaW5lZCcgPyA1IDogb3B0cy5kZXB0aDtcbiAgICBpZiAodHlwZW9mIGRlcHRoID09PSAndW5kZWZpbmVkJykgeyBkZXB0aCA9IDA7IH1cbiAgICBpZiAoZGVwdGggPj0gbWF4RGVwdGggJiYgbWF4RGVwdGggPiAwICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBpc0FycmF5KG9iaikgPyAnW0FycmF5XScgOiAnW09iamVjdF0nO1xuICAgIH1cblxuICAgIHZhciBpbmRlbnQgPSBnZXRJbmRlbnQob3B0cywgZGVwdGgpO1xuXG4gICAgaWYgKHR5cGVvZiBzZWVuID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWVuID0gW107XG4gICAgfSBlbHNlIGlmIChpbmRleE9mKHNlZW4sIG9iaikgPj0gMCkge1xuICAgICAgICByZXR1cm4gJ1tDaXJjdWxhcl0nO1xuICAgIH1cblxuICAgIGZ1bmN0aW9uIGluc3BlY3QodmFsdWUsIGZyb20sIG5vSW5kZW50KSB7XG4gICAgICAgIGlmIChmcm9tKSB7XG4gICAgICAgICAgICBzZWVuID0gJGFyclNsaWNlLmNhbGwoc2Vlbik7XG4gICAgICAgICAgICBzZWVuLnB1c2goZnJvbSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vSW5kZW50KSB7XG4gICAgICAgICAgICB2YXIgbmV3T3B0cyA9IHtcbiAgICAgICAgICAgICAgICBkZXB0aDogb3B0cy5kZXB0aFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSkge1xuICAgICAgICAgICAgICAgIG5ld09wdHMucXVvdGVTdHlsZSA9IG9wdHMucXVvdGVTdHlsZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBpbnNwZWN0Xyh2YWx1ZSwgbmV3T3B0cywgZGVwdGggKyAxLCBzZWVuKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gaW5zcGVjdF8odmFsdWUsIG9wdHMsIGRlcHRoICsgMSwgc2Vlbik7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdmdW5jdGlvbicgJiYgIWlzUmVnRXhwKG9iaikpIHsgLy8gaW4gb2xkZXIgZW5naW5lcywgcmVnZXhlcyBhcmUgY2FsbGFibGVcbiAgICAgICAgdmFyIG5hbWUgPSBuYW1lT2Yob2JqKTtcbiAgICAgICAgdmFyIGtleXMgPSBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCk7XG4gICAgICAgIHJldHVybiAnW0Z1bmN0aW9uJyArIChuYW1lID8gJzogJyArIG5hbWUgOiAnIChhbm9ueW1vdXMpJykgKyAnXScgKyAoa2V5cy5sZW5ndGggPiAwID8gJyB7ICcgKyAkam9pbi5jYWxsKGtleXMsICcsICcpICsgJyB9JyA6ICcnKTtcbiAgICB9XG4gICAgaWYgKGlzU3ltYm9sKG9iaikpIHtcbiAgICAgICAgdmFyIHN5bVN0cmluZyA9IGhhc1NoYW1tZWRTeW1ib2xzID8gJHJlcGxhY2UuY2FsbChTdHJpbmcob2JqKSwgL14oU3ltYm9sXFwoLipcXCkpX1teKV0qJC8sICckMScpIDogc3ltVG9TdHJpbmcuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgIWhhc1NoYW1tZWRTeW1ib2xzID8gbWFya0JveGVkKHN5bVN0cmluZykgOiBzeW1TdHJpbmc7XG4gICAgfVxuICAgIGlmIChpc0VsZW1lbnQob2JqKSkge1xuICAgICAgICB2YXIgcyA9ICc8JyArICR0b0xvd2VyQ2FzZS5jYWxsKFN0cmluZyhvYmoubm9kZU5hbWUpKTtcbiAgICAgICAgdmFyIGF0dHJzID0gb2JqLmF0dHJpYnV0ZXMgfHwgW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXR0cnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHMgKz0gJyAnICsgYXR0cnNbaV0ubmFtZSArICc9JyArIHdyYXBRdW90ZXMocXVvdGUoYXR0cnNbaV0udmFsdWUpLCAnZG91YmxlJywgb3B0cyk7XG4gICAgICAgIH1cbiAgICAgICAgcyArPSAnPic7XG4gICAgICAgIGlmIChvYmouY2hpbGROb2RlcyAmJiBvYmouY2hpbGROb2Rlcy5sZW5ndGgpIHsgcyArPSAnLi4uJzsgfVxuICAgICAgICBzICs9ICc8LycgKyAkdG9Mb3dlckNhc2UuY2FsbChTdHJpbmcob2JqLm5vZGVOYW1lKSkgKyAnPic7XG4gICAgICAgIHJldHVybiBzO1xuICAgIH1cbiAgICBpZiAoaXNBcnJheShvYmopKSB7XG4gICAgICAgIGlmIChvYmoubGVuZ3RoID09PSAwKSB7IHJldHVybiAnW10nOyB9XG4gICAgICAgIHZhciB4cyA9IGFyck9iaktleXMob2JqLCBpbnNwZWN0KTtcbiAgICAgICAgaWYgKGluZGVudCAmJiAhc2luZ2xlTGluZVZhbHVlcyh4cykpIHtcbiAgICAgICAgICAgIHJldHVybiAnWycgKyBpbmRlbnRlZEpvaW4oeHMsIGluZGVudCkgKyAnXSc7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuICdbICcgKyAkam9pbi5jYWxsKHhzLCAnLCAnKSArICcgXSc7XG4gICAgfVxuICAgIGlmIChpc0Vycm9yKG9iaikpIHtcbiAgICAgICAgdmFyIHBhcnRzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICBpZiAoISgnY2F1c2UnIGluIEVycm9yLnByb3RvdHlwZSkgJiYgJ2NhdXNlJyBpbiBvYmogJiYgIWlzRW51bWVyYWJsZS5jYWxsKG9iaiwgJ2NhdXNlJykpIHtcbiAgICAgICAgICAgIHJldHVybiAneyBbJyArIFN0cmluZyhvYmopICsgJ10gJyArICRqb2luLmNhbGwoJGNvbmNhdC5jYWxsKCdbY2F1c2VdOiAnICsgaW5zcGVjdChvYmouY2F1c2UpLCBwYXJ0cyksICcsICcpICsgJyB9JztcbiAgICAgICAgfVxuICAgICAgICBpZiAocGFydHMubGVuZ3RoID09PSAwKSB7IHJldHVybiAnWycgKyBTdHJpbmcob2JqKSArICddJzsgfVxuICAgICAgICByZXR1cm4gJ3sgWycgKyBTdHJpbmcob2JqKSArICddICcgKyAkam9pbi5jYWxsKHBhcnRzLCAnLCAnKSArICcgfSc7XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBjdXN0b21JbnNwZWN0KSB7XG4gICAgICAgIGlmIChpbnNwZWN0U3ltYm9sICYmIHR5cGVvZiBvYmpbaW5zcGVjdFN5bWJvbF0gPT09ICdmdW5jdGlvbicgJiYgdXRpbEluc3BlY3QpIHtcbiAgICAgICAgICAgIHJldHVybiB1dGlsSW5zcGVjdChvYmosIHsgZGVwdGg6IG1heERlcHRoIC0gZGVwdGggfSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY3VzdG9tSW5zcGVjdCAhPT0gJ3N5bWJvbCcgJiYgdHlwZW9mIG9iai5pbnNwZWN0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICByZXR1cm4gb2JqLmluc3BlY3QoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAoaXNNYXAob2JqKSkge1xuICAgICAgICB2YXIgbWFwUGFydHMgPSBbXTtcbiAgICAgICAgaWYgKG1hcEZvckVhY2gpIHtcbiAgICAgICAgICAgIG1hcEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSwga2V5KSB7XG4gICAgICAgICAgICAgICAgbWFwUGFydHMucHVzaChpbnNwZWN0KGtleSwgb2JqLCB0cnVlKSArICcgPT4gJyArIGluc3BlY3QodmFsdWUsIG9iaikpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGNvbGxlY3Rpb25PZignTWFwJywgbWFwU2l6ZS5jYWxsKG9iaiksIG1hcFBhcnRzLCBpbmRlbnQpO1xuICAgIH1cbiAgICBpZiAoaXNTZXQob2JqKSkge1xuICAgICAgICB2YXIgc2V0UGFydHMgPSBbXTtcbiAgICAgICAgaWYgKHNldEZvckVhY2gpIHtcbiAgICAgICAgICAgIHNldEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICAgIHNldFBhcnRzLnB1c2goaW5zcGVjdCh2YWx1ZSwgb2JqKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY29sbGVjdGlvbk9mKCdTZXQnLCBzZXRTaXplLmNhbGwob2JqKSwgc2V0UGFydHMsIGluZGVudCk7XG4gICAgfVxuICAgIGlmIChpc1dlYWtNYXAob2JqKSkge1xuICAgICAgICByZXR1cm4gd2Vha0NvbGxlY3Rpb25PZignV2Vha01hcCcpO1xuICAgIH1cbiAgICBpZiAoaXNXZWFrU2V0KG9iaikpIHtcbiAgICAgICAgcmV0dXJuIHdlYWtDb2xsZWN0aW9uT2YoJ1dlYWtTZXQnKTtcbiAgICB9XG4gICAgaWYgKGlzV2Vha1JlZihvYmopKSB7XG4gICAgICAgIHJldHVybiB3ZWFrQ29sbGVjdGlvbk9mKCdXZWFrUmVmJyk7XG4gICAgfVxuICAgIGlmIChpc051bWJlcihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoaW5zcGVjdChOdW1iZXIob2JqKSkpO1xuICAgIH1cbiAgICBpZiAoaXNCaWdJbnQob2JqKSkge1xuICAgICAgICByZXR1cm4gbWFya0JveGVkKGluc3BlY3QoYmlnSW50VmFsdWVPZi5jYWxsKG9iaikpKTtcbiAgICB9XG4gICAgaWYgKGlzQm9vbGVhbihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoYm9vbGVhblZhbHVlT2YuY2FsbChvYmopKTtcbiAgICB9XG4gICAgaWYgKGlzU3RyaW5nKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIG1hcmtCb3hlZChpbnNwZWN0KFN0cmluZyhvYmopKSk7XG4gICAgfVxuICAgIC8vIG5vdGU6IGluIElFIDgsIHNvbWV0aW1lcyBgZ2xvYmFsICE9PSB3aW5kb3dgIGJ1dCBib3RoIGFyZSB0aGUgcHJvdG90eXBlcyBvZiBlYWNoIG90aGVyXG4gICAgLyogZXNsaW50LWVudiBicm93c2VyICovXG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIG9iaiA9PT0gd2luZG93KSB7XG4gICAgICAgIHJldHVybiAneyBbb2JqZWN0IFdpbmRvd10gfSc7XG4gICAgfVxuICAgIGlmIChcbiAgICAgICAgKHR5cGVvZiBnbG9iYWxUaGlzICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbFRoaXMpXG4gICAgICAgIHx8ICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbClcbiAgICApIHtcbiAgICAgICAgcmV0dXJuICd7IFtvYmplY3QgZ2xvYmFsVGhpc10gfSc7XG4gICAgfVxuICAgIGlmICghaXNEYXRlKG9iaikgJiYgIWlzUmVnRXhwKG9iaikpIHtcbiAgICAgICAgdmFyIHlzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICB2YXIgaXNQbGFpbk9iamVjdCA9IGdQTyA/IGdQTyhvYmopID09PSBPYmplY3QucHJvdG90eXBlIDogb2JqIGluc3RhbmNlb2YgT2JqZWN0IHx8IG9iai5jb25zdHJ1Y3RvciA9PT0gT2JqZWN0O1xuICAgICAgICB2YXIgcHJvdG9UYWcgPSBvYmogaW5zdGFuY2VvZiBPYmplY3QgPyAnJyA6ICdudWxsIHByb3RvdHlwZSc7XG4gICAgICAgIHZhciBzdHJpbmdUYWcgPSAhaXNQbGFpbk9iamVjdCAmJiB0b1N0cmluZ1RhZyAmJiBPYmplY3Qob2JqKSA9PT0gb2JqICYmIHRvU3RyaW5nVGFnIGluIG9iaiA/ICRzbGljZS5jYWxsKHRvU3RyKG9iaiksIDgsIC0xKSA6IHByb3RvVGFnID8gJ09iamVjdCcgOiAnJztcbiAgICAgICAgdmFyIGNvbnN0cnVjdG9yVGFnID0gaXNQbGFpbk9iamVjdCB8fCB0eXBlb2Ygb2JqLmNvbnN0cnVjdG9yICE9PSAnZnVuY3Rpb24nID8gJycgOiBvYmouY29uc3RydWN0b3IubmFtZSA/IG9iai5jb25zdHJ1Y3Rvci5uYW1lICsgJyAnIDogJyc7XG4gICAgICAgIHZhciB0YWcgPSBjb25zdHJ1Y3RvclRhZyArIChzdHJpbmdUYWcgfHwgcHJvdG9UYWcgPyAnWycgKyAkam9pbi5jYWxsKCRjb25jYXQuY2FsbChbXSwgc3RyaW5nVGFnIHx8IFtdLCBwcm90b1RhZyB8fCBbXSksICc6ICcpICsgJ10gJyA6ICcnKTtcbiAgICAgICAgaWYgKHlzLmxlbmd0aCA9PT0gMCkgeyByZXR1cm4gdGFnICsgJ3t9JzsgfVxuICAgICAgICBpZiAoaW5kZW50KSB7XG4gICAgICAgICAgICByZXR1cm4gdGFnICsgJ3snICsgaW5kZW50ZWRKb2luKHlzLCBpbmRlbnQpICsgJ30nO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0YWcgKyAneyAnICsgJGpvaW4uY2FsbCh5cywgJywgJykgKyAnIH0nO1xuICAgIH1cbiAgICByZXR1cm4gU3RyaW5nKG9iaik7XG59O1xuXG5mdW5jdGlvbiB3cmFwUXVvdGVzKHMsIGRlZmF1bHRTdHlsZSwgb3B0cykge1xuICAgIHZhciBzdHlsZSA9IG9wdHMucXVvdGVTdHlsZSB8fCBkZWZhdWx0U3R5bGU7XG4gICAgdmFyIHF1b3RlQ2hhciA9IHF1b3Rlc1tzdHlsZV07XG4gICAgcmV0dXJuIHF1b3RlQ2hhciArIHMgKyBxdW90ZUNoYXI7XG59XG5cbmZ1bmN0aW9uIHF1b3RlKHMpIHtcbiAgICByZXR1cm4gJHJlcGxhY2UuY2FsbChTdHJpbmcocyksIC9cIi9nLCAnJnF1b3Q7Jyk7XG59XG5cbmZ1bmN0aW9uIGlzQXJyYXkob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBBcnJheV0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNEYXRlKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgRGF0ZV0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNSZWdFeHAob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBSZWdFeHBdJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzRXJyb3Iob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBFcnJvcl0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNTdHJpbmcob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBTdHJpbmddJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzTnVtYmVyKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgTnVtYmVyXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc0Jvb2xlYW4ob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBCb29sZWFuXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5cbi8vIFN5bWJvbCBhbmQgQmlnSW50IGRvIGhhdmUgU3ltYm9sLnRvU3RyaW5nVGFnIGJ5IHNwZWMsIHNvIHRoYXQgY2FuJ3QgYmUgdXNlZCB0byBlbGltaW5hdGUgZmFsc2UgcG9zaXRpdmVzXG5mdW5jdGlvbiBpc1N5bWJvbChvYmopIHtcbiAgICBpZiAoaGFzU2hhbW1lZFN5bWJvbHMpIHtcbiAgICAgICAgcmV0dXJuIG9iaiAmJiB0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBvYmogaW5zdGFuY2VvZiBTeW1ib2w7XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnc3ltYm9sJykge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCFvYmogfHwgdHlwZW9mIG9iaiAhPT0gJ29iamVjdCcgfHwgIXN5bVRvU3RyaW5nKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgc3ltVG9TdHJpbmcuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNCaWdJbnQob2JqKSB7XG4gICAgaWYgKCFvYmogfHwgdHlwZW9mIG9iaiAhPT0gJ29iamVjdCcgfHwgIWJpZ0ludFZhbHVlT2YpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBiaWdJbnRWYWx1ZU9mLmNhbGwob2JqKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbnZhciBoYXNPd24gPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5IHx8IGZ1bmN0aW9uIChrZXkpIHsgcmV0dXJuIGtleSBpbiB0aGlzOyB9O1xuZnVuY3Rpb24gaGFzKG9iaiwga2V5KSB7XG4gICAgcmV0dXJuIGhhc093bi5jYWxsKG9iaiwga2V5KTtcbn1cblxuZnVuY3Rpb24gdG9TdHIob2JqKSB7XG4gICAgcmV0dXJuIG9iamVjdFRvU3RyaW5nLmNhbGwob2JqKTtcbn1cblxuZnVuY3Rpb24gbmFtZU9mKGYpIHtcbiAgICBpZiAoZi5uYW1lKSB7IHJldHVybiBmLm5hbWU7IH1cbiAgICB2YXIgbSA9ICRtYXRjaC5jYWxsKGZ1bmN0aW9uVG9TdHJpbmcuY2FsbChmKSwgL15mdW5jdGlvblxccyooW1xcdyRdKykvKTtcbiAgICBpZiAobSkgeyByZXR1cm4gbVsxXTsgfVxuICAgIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiBpbmRleE9mKHhzLCB4KSB7XG4gICAgaWYgKHhzLmluZGV4T2YpIHsgcmV0dXJuIHhzLmluZGV4T2YoeCk7IH1cbiAgICBmb3IgKHZhciBpID0gMCwgbCA9IHhzLmxlbmd0aDsgaSA8IGw7IGkrKykge1xuICAgICAgICBpZiAoeHNbaV0gPT09IHgpIHsgcmV0dXJuIGk7IH1cbiAgICB9XG4gICAgcmV0dXJuIC0xO1xufVxuXG5mdW5jdGlvbiBpc01hcCh4KSB7XG4gICAgaWYgKCFtYXBTaXplIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIG1hcFNpemUuY2FsbCh4KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHNldFNpemUuY2FsbCh4KTtcbiAgICAgICAgfSBjYXRjaCAocykge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHggaW5zdGFuY2VvZiBNYXA7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1dlYWtNYXAoeCkge1xuICAgIGlmICghd2Vha01hcEhhcyB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICB3ZWFrTWFwSGFzLmNhbGwoeCwgd2Vha01hcEhhcyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB3ZWFrU2V0SGFzLmNhbGwoeCwgd2Vha1NldEhhcyk7XG4gICAgICAgIH0gY2F0Y2ggKHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgV2Vha01hcDsgLy8gY29yZS1qcyB3b3JrYXJvdW5kLCBwcmUtdjIuNS4wXG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzV2Vha1JlZih4KSB7XG4gICAgaWYgKCF3ZWFrUmVmRGVyZWYgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgd2Vha1JlZkRlcmVmLmNhbGwoeCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1NldCh4KSB7XG4gICAgaWYgKCFzZXRTaXplIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHNldFNpemUuY2FsbCh4KTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIG1hcFNpemUuY2FsbCh4KTtcbiAgICAgICAgfSBjYXRjaCAobSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHggaW5zdGFuY2VvZiBTZXQ7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1dlYWtTZXQoeCkge1xuICAgIGlmICghd2Vha1NldEhhcyB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICB3ZWFrU2V0SGFzLmNhbGwoeCwgd2Vha1NldEhhcyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICB3ZWFrTWFwSGFzLmNhbGwoeCwgd2Vha01hcEhhcyk7XG4gICAgICAgIH0gY2F0Y2ggKHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgV2Vha1NldDsgLy8gY29yZS1qcyB3b3JrYXJvdW5kLCBwcmUtdjIuNS4wXG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzRWxlbWVudCh4KSB7XG4gICAgaWYgKCF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0JykgeyByZXR1cm4gZmFsc2U7IH1cbiAgICBpZiAodHlwZW9mIEhUTUxFbGVtZW50ICE9PSAndW5kZWZpbmVkJyAmJiB4IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiB0eXBlb2YgeC5ub2RlTmFtZSA9PT0gJ3N0cmluZycgJiYgdHlwZW9mIHguZ2V0QXR0cmlidXRlID09PSAnZnVuY3Rpb24nO1xufVxuXG5mdW5jdGlvbiBpbnNwZWN0U3RyaW5nKHN0ciwgb3B0cykge1xuICAgIGlmIChzdHIubGVuZ3RoID4gb3B0cy5tYXhTdHJpbmdMZW5ndGgpIHtcbiAgICAgICAgdmFyIHJlbWFpbmluZyA9IHN0ci5sZW5ndGggLSBvcHRzLm1heFN0cmluZ0xlbmd0aDtcbiAgICAgICAgdmFyIHRyYWlsZXIgPSAnLi4uICcgKyByZW1haW5pbmcgKyAnIG1vcmUgY2hhcmFjdGVyJyArIChyZW1haW5pbmcgPiAxID8gJ3MnIDogJycpO1xuICAgICAgICByZXR1cm4gaW5zcGVjdFN0cmluZygkc2xpY2UuY2FsbChzdHIsIDAsIG9wdHMubWF4U3RyaW5nTGVuZ3RoKSwgb3B0cykgKyB0cmFpbGVyO1xuICAgIH1cbiAgICB2YXIgcXVvdGVSRSA9IHF1b3RlUkVzW29wdHMucXVvdGVTdHlsZSB8fCAnc2luZ2xlJ107XG4gICAgcXVvdGVSRS5sYXN0SW5kZXggPSAwO1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1jb250cm9sLXJlZ2V4XG4gICAgdmFyIHMgPSAkcmVwbGFjZS5jYWxsKCRyZXBsYWNlLmNhbGwoc3RyLCBxdW90ZVJFLCAnXFxcXCQxJyksIC9bXFx4MDAtXFx4MWZdL2csIGxvd2J5dGUpO1xuICAgIHJldHVybiB3cmFwUXVvdGVzKHMsICdzaW5nbGUnLCBvcHRzKTtcbn1cblxuZnVuY3Rpb24gbG93Ynl0ZShjKSB7XG4gICAgdmFyIG4gPSBjLmNoYXJDb2RlQXQoMCk7XG4gICAgdmFyIHggPSB7XG4gICAgICAgIDg6ICdiJyxcbiAgICAgICAgOTogJ3QnLFxuICAgICAgICAxMDogJ24nLFxuICAgICAgICAxMjogJ2YnLFxuICAgICAgICAxMzogJ3InXG4gICAgfVtuXTtcbiAgICBpZiAoeCkgeyByZXR1cm4gJ1xcXFwnICsgeDsgfVxuICAgIHJldHVybiAnXFxcXHgnICsgKG4gPCAweDEwID8gJzAnIDogJycpICsgJHRvVXBwZXJDYXNlLmNhbGwobi50b1N0cmluZygxNikpO1xufVxuXG5mdW5jdGlvbiBtYXJrQm94ZWQoc3RyKSB7XG4gICAgcmV0dXJuICdPYmplY3QoJyArIHN0ciArICcpJztcbn1cblxuZnVuY3Rpb24gd2Vha0NvbGxlY3Rpb25PZih0eXBlKSB7XG4gICAgcmV0dXJuIHR5cGUgKyAnIHsgPyB9Jztcbn1cblxuZnVuY3Rpb24gY29sbGVjdGlvbk9mKHR5cGUsIHNpemUsIGVudHJpZXMsIGluZGVudCkge1xuICAgIHZhciBqb2luZWRFbnRyaWVzID0gaW5kZW50ID8gaW5kZW50ZWRKb2luKGVudHJpZXMsIGluZGVudCkgOiAkam9pbi5jYWxsKGVudHJpZXMsICcsICcpO1xuICAgIHJldHVybiB0eXBlICsgJyAoJyArIHNpemUgKyAnKSB7JyArIGpvaW5lZEVudHJpZXMgKyAnfSc7XG59XG5cbmZ1bmN0aW9uIHNpbmdsZUxpbmVWYWx1ZXMoeHMpIHtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHhzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChpbmRleE9mKHhzW2ldLCAnXFxuJykgPj0gMCkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xufVxuXG5mdW5jdGlvbiBnZXRJbmRlbnQob3B0cywgZGVwdGgpIHtcbiAgICB2YXIgYmFzZUluZGVudDtcbiAgICBpZiAob3B0cy5pbmRlbnQgPT09ICdcXHQnKSB7XG4gICAgICAgIGJhc2VJbmRlbnQgPSAnXFx0JztcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBvcHRzLmluZGVudCA9PT0gJ251bWJlcicgJiYgb3B0cy5pbmRlbnQgPiAwKSB7XG4gICAgICAgIGJhc2VJbmRlbnQgPSAkam9pbi5jYWxsKEFycmF5KG9wdHMuaW5kZW50ICsgMSksICcgJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICAgIGJhc2U6IGJhc2VJbmRlbnQsXG4gICAgICAgIHByZXY6ICRqb2luLmNhbGwoQXJyYXkoZGVwdGggKyAxKSwgYmFzZUluZGVudClcbiAgICB9O1xufVxuXG5mdW5jdGlvbiBpbmRlbnRlZEpvaW4oeHMsIGluZGVudCkge1xuICAgIGlmICh4cy5sZW5ndGggPT09IDApIHsgcmV0dXJuICcnOyB9XG4gICAgdmFyIGxpbmVKb2luZXIgPSAnXFxuJyArIGluZGVudC5wcmV2ICsgaW5kZW50LmJhc2U7XG4gICAgcmV0dXJuIGxpbmVKb2luZXIgKyAkam9pbi5jYWxsKHhzLCAnLCcgKyBsaW5lSm9pbmVyKSArICdcXG4nICsgaW5kZW50LnByZXY7XG59XG5cbmZ1bmN0aW9uIGFyck9iaktleXMob2JqLCBpbnNwZWN0KSB7XG4gICAgdmFyIGlzQXJyID0gaXNBcnJheShvYmopO1xuICAgIHZhciB4cyA9IFtdO1xuICAgIGlmIChpc0Fycikge1xuICAgICAgICB4cy5sZW5ndGggPSBvYmoubGVuZ3RoO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IG9iai5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgeHNbaV0gPSBoYXMob2JqLCBpKSA/IGluc3BlY3Qob2JqW2ldLCBvYmopIDogJyc7XG4gICAgICAgIH1cbiAgICB9XG4gICAgdmFyIHN5bXMgPSB0eXBlb2YgZ09QUyA9PT0gJ2Z1bmN0aW9uJyA/IGdPUFMob2JqKSA6IFtdO1xuICAgIHZhciBzeW1NYXA7XG4gICAgaWYgKGhhc1NoYW1tZWRTeW1ib2xzKSB7XG4gICAgICAgIHN5bU1hcCA9IHt9O1xuICAgICAgICBmb3IgKHZhciBrID0gMDsgayA8IHN5bXMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgICAgIHN5bU1hcFsnJCcgKyBzeW1zW2tdXSA9IHN5bXNba107XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKHZhciBrZXkgaW4gb2JqKSB7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXhcbiAgICAgICAgaWYgKCFoYXMob2JqLCBrZXkpKSB7IGNvbnRpbnVlOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLWNvbnRpbnVlXG4gICAgICAgIGlmIChpc0FyciAmJiBTdHJpbmcoTnVtYmVyKGtleSkpID09PSBrZXkgJiYga2V5IDwgb2JqLmxlbmd0aCkgeyBjb250aW51ZTsgfSAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4LCBuby1jb250aW51ZVxuICAgICAgICBpZiAoaGFzU2hhbW1lZFN5bWJvbHMgJiYgc3ltTWFwWyckJyArIGtleV0gaW5zdGFuY2VvZiBTeW1ib2wpIHtcbiAgICAgICAgICAgIC8vIHRoaXMgaXMgdG8gcHJldmVudCBzaGFtbWVkIFN5bWJvbHMsIHdoaWNoIGFyZSBzdG9yZWQgYXMgc3RyaW5ncywgZnJvbSBiZWluZyBpbmNsdWRlZCBpbiB0aGUgc3RyaW5nIGtleSBzZWN0aW9uXG4gICAgICAgICAgICBjb250aW51ZTsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tY29udGludWVcbiAgICAgICAgfSBlbHNlIGlmICgkdGVzdC5jYWxsKC9bXlxcdyRdLywga2V5KSkge1xuICAgICAgICAgICAgeHMucHVzaChpbnNwZWN0KGtleSwgb2JqKSArICc6ICcgKyBpbnNwZWN0KG9ialtrZXldLCBvYmopKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHhzLnB1c2goa2V5ICsgJzogJyArIGluc3BlY3Qob2JqW2tleV0sIG9iaikpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZ09QUyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IHN5bXMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgIGlmIChpc0VudW1lcmFibGUuY2FsbChvYmosIHN5bXNbal0pKSB7XG4gICAgICAgICAgICAgICAgeHMucHVzaCgnWycgKyBpbnNwZWN0KHN5bXNbal0pICsgJ106ICcgKyBpbnNwZWN0KG9ialtzeW1zW2pdXSwgb2JqKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHhzO1xufVxuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGluc3BlY3QgPSByZXF1aXJlKCdvYmplY3QtaW5zcGVjdCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG5cbi8qXG4qIFRoaXMgZnVuY3Rpb24gdHJhdmVyc2VzIHRoZSBsaXN0IHJldHVybmluZyB0aGUgbm9kZSBjb3JyZXNwb25kaW5nIHRvIHRoZSBnaXZlbiBrZXkuXG4qXG4qIFRoYXQgbm9kZSBpcyBhbHNvIG1vdmVkIHRvIHRoZSBoZWFkIG9mIHRoZSBsaXN0LCBzbyB0aGF0IGlmIGl0J3MgYWNjZXNzZWQgYWdhaW4gd2UgZG9uJ3QgbmVlZCB0byB0cmF2ZXJzZSB0aGUgd2hvbGUgbGlzdC5cbiogQnkgZG9pbmcgc28sIGFsbCB0aGUgcmVjZW50bHkgdXNlZCBub2RlcyBjYW4gYmUgYWNjZXNzZWQgcmVsYXRpdmVseSBxdWlja2x5LlxuKi9cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLmxpc3RHZXROb2RlfSAqL1xuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG52YXIgbGlzdEdldE5vZGUgPSBmdW5jdGlvbiAobGlzdCwga2V5LCBpc0RlbGV0ZSkge1xuXHQvKiogQHR5cGUge3R5cGVvZiBsaXN0IHwgTm9uTnVsbGFibGU8KHR5cGVvZiBsaXN0KVsnbmV4dCddPn0gKi9cblx0dmFyIHByZXYgPSBsaXN0O1xuXHQvKiogQHR5cGUgeyh0eXBlb2YgbGlzdClbJ25leHQnXX0gKi9cblx0dmFyIGN1cnI7XG5cdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBlcWVxZXFcblx0Zm9yICg7IChjdXJyID0gcHJldi5uZXh0KSAhPSBudWxsOyBwcmV2ID0gY3Vycikge1xuXHRcdGlmIChjdXJyLmtleSA9PT0ga2V5KSB7XG5cdFx0XHRwcmV2Lm5leHQgPSBjdXJyLm5leHQ7XG5cdFx0XHRpZiAoIWlzRGVsZXRlKSB7XG5cdFx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0XHRcdFx0Y3Vyci5uZXh0ID0gLyoqIEB0eXBlIHtOb25OdWxsYWJsZTx0eXBlb2YgbGlzdC5uZXh0Pn0gKi8gKGxpc3QubmV4dCk7XG5cdFx0XHRcdGxpc3QubmV4dCA9IGN1cnI7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcGFyYW0tcmVhc3NpZ25cblx0XHRcdH1cblx0XHRcdHJldHVybiBjdXJyO1xuXHRcdH1cblx0fVxufTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykubGlzdEdldH0gKi9cbnZhciBsaXN0R2V0ID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSkge1xuXHRpZiAoIW9iamVjdHMpIHtcblx0XHRyZXR1cm4gdm9pZCB1bmRlZmluZWQ7XG5cdH1cblx0dmFyIG5vZGUgPSBsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXkpO1xuXHRyZXR1cm4gbm9kZSAmJiBub2RlLnZhbHVlO1xufTtcbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLmxpc3RTZXR9ICovXG52YXIgbGlzdFNldCA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXksIHZhbHVlKSB7XG5cdHZhciBub2RlID0gbGlzdEdldE5vZGUob2JqZWN0cywga2V5KTtcblx0aWYgKG5vZGUpIHtcblx0XHRub2RlLnZhbHVlID0gdmFsdWU7XG5cdH0gZWxzZSB7XG5cdFx0Ly8gUHJlcGVuZCB0aGUgbmV3IG5vZGUgdG8gdGhlIGJlZ2lubmluZyBvZiB0aGUgbGlzdFxuXHRcdG9iamVjdHMubmV4dCA9IC8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLkxpc3ROb2RlPHR5cGVvZiB2YWx1ZSwgdHlwZW9mIGtleT59ICovICh7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcGFyYW0tcmVhc3NpZ24sIG5vLWV4dHJhLXBhcmVuc1xuXHRcdFx0a2V5OiBrZXksXG5cdFx0XHRuZXh0OiBvYmplY3RzLm5leHQsXG5cdFx0XHR2YWx1ZTogdmFsdWVcblx0XHR9KTtcblx0fVxufTtcbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLmxpc3RIYXN9ICovXG52YXIgbGlzdEhhcyA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXkpIHtcblx0aWYgKCFvYmplY3RzKSB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG5cdHJldHVybiAhIWxpc3RHZXROb2RlKG9iamVjdHMsIGtleSk7XG59O1xuLyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykubGlzdERlbGV0ZX0gKi9cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBjb25zaXN0ZW50LXJldHVyblxudmFyIGxpc3REZWxldGUgPSBmdW5jdGlvbiAob2JqZWN0cywga2V5KSB7XG5cdGlmIChvYmplY3RzKSB7XG5cdFx0cmV0dXJuIGxpc3RHZXROb2RlKG9iamVjdHMsIGtleSwgdHJ1ZSk7XG5cdH1cbn07XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGdldFNpZGVDaGFubmVsTGlzdCgpIHtcblx0LyoqIEB0eXBlZGVmIHtSZXR1cm5UeXBlPHR5cGVvZiBnZXRTaWRlQ2hhbm5lbExpc3Q+fSBDaGFubmVsICovXG5cdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydnZXQnXT5bMF19IEsgKi9cblx0LyoqIEB0eXBlZGVmIHtQYXJhbWV0ZXJzPENoYW5uZWxbJ3NldCddPlsxXX0gViAqL1xuXG5cdC8qKiBAdHlwZSB7aW1wb3J0KCcuL2xpc3QuZC50cycpLlJvb3ROb2RlPFYsIEs+IHwgdW5kZWZpbmVkfSAqLyB2YXIgJG87XG5cblx0LyoqIEB0eXBlIHtDaGFubmVsfSAqL1xuXHR2YXIgY2hhbm5lbCA9IHtcblx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICghY2hhbm5lbC5oYXMoa2V5KSkge1xuXHRcdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignU2lkZSBjaGFubmVsIGRvZXMgbm90IGNvbnRhaW4gJyArIGluc3BlY3Qoa2V5KSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHQnZGVsZXRlJzogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0dmFyIHJvb3QgPSAkbyAmJiAkby5uZXh0O1xuXHRcdFx0dmFyIGRlbGV0ZWROb2RlID0gbGlzdERlbGV0ZSgkbywga2V5KTtcblx0XHRcdGlmIChkZWxldGVkTm9kZSAmJiByb290ICYmIHJvb3QgPT09IGRlbGV0ZWROb2RlKSB7XG5cdFx0XHRcdCRvID0gdm9pZCB1bmRlZmluZWQ7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gISFkZWxldGVkTm9kZTtcblx0XHR9LFxuXHRcdGdldDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuIGxpc3RHZXQoJG8sIGtleSk7XG5cdFx0fSxcblx0XHRoYXM6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdHJldHVybiBsaXN0SGFzKCRvLCBrZXkpO1xuXHRcdH0sXG5cdFx0c2V0OiBmdW5jdGlvbiAoa2V5LCB2YWx1ZSkge1xuXHRcdFx0aWYgKCEkbykge1xuXHRcdFx0XHQvLyBJbml0aWFsaXplIHRoZSBsaW5rZWQgbGlzdCBhcyBhbiBlbXB0eSBub2RlLCBzbyB0aGF0IHdlIGRvbid0IGhhdmUgdG8gc3BlY2lhbC1jYXNlIGhhbmRsaW5nIG9mIHRoZSBmaXJzdCBub2RlOiB3ZSBjYW4gYWx3YXlzIHJlZmVyIHRvIGl0IGFzIChwcmV2aW91cyBub2RlKS5uZXh0LCBpbnN0ZWFkIG9mIHNvbWV0aGluZyBsaWtlIChsaXN0KS5oZWFkXG5cdFx0XHRcdCRvID0ge1xuXHRcdFx0XHRcdG5leHQ6IHZvaWQgdW5kZWZpbmVkXG5cdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXh0cmEtcGFyZW5zXG5cdFx0XHRsaXN0U2V0KC8qKiBAdHlwZSB7Tm9uTnVsbGFibGU8dHlwZW9mICRvPn0gKi8gKCRvKSwga2V5LCB2YWx1ZSk7XG5cdFx0fVxuXHR9O1xuXHQvLyBAdHMtZXhwZWN0LWVycm9yIFRPRE86IGZpZ3VyZSBvdXQgd2h5IHRoaXMgaXMgZXJyb3Jpbmdcblx0cmV0dXJuIGNoYW5uZWw7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gT2JqZWN0O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9ldmFsJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IEV2YWxFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3JhbmdlJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFJhbmdlRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9yZWYnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gUmVmZXJlbmNlRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9zeW50YXgnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gU3ludGF4RXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi91cmknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gVVJJRXJyb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9hYnMnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gTWF0aC5hYnM7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9hYnMnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gTWF0aC5mbG9vcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL21heCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLm1heDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL21pbicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLm1pbjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3BvdycpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLnBvdztcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2dPUEQnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG52YXIgJGdPUEQgPSByZXF1aXJlKCcuL2dPUEQnKTtcblxuaWYgKCRnT1BEKSB7XG5cdHRyeSB7XG5cdFx0JGdPUEQoW10sICdsZW5ndGgnKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIElFIDggaGFzIGEgYnJva2VuIGdPUERcblx0XHQkZ09QRCA9IG51bGw7XG5cdH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSAkZ09QRDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG52YXIgJGRlZmluZVByb3BlcnR5ID0gT2JqZWN0LmRlZmluZVByb3BlcnR5IHx8IGZhbHNlO1xuaWYgKCRkZWZpbmVQcm9wZXJ0eSkge1xuXHR0cnkge1xuXHRcdCRkZWZpbmVQcm9wZXJ0eSh7fSwgJ2EnLCB7IHZhbHVlOiAxIH0pO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Ly8gSUUgOCBoYXMgYSBicm9rZW4gZGVmaW5lUHJvcGVydHlcblx0XHQkZGVmaW5lUHJvcGVydHkgPSBmYWxzZTtcblx0fVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9ICRkZWZpbmVQcm9wZXJ0eTtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3NoYW1zJyl9ICovXG4vKiBlc2xpbnQgY29tcGxleGl0eTogWzIsIDE4XSwgbWF4LXN0YXRlbWVudHM6IFsyLCAzM10gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaGFzU3ltYm9scygpIHtcblx0aWYgKHR5cGVvZiBTeW1ib2wgIT09ICdmdW5jdGlvbicgfHwgdHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2YgU3ltYm9sLml0ZXJhdG9yID09PSAnc3ltYm9sJykgeyByZXR1cm4gdHJ1ZTsgfVxuXG5cdC8qKiBAdHlwZSB7eyBbayBpbiBzeW1ib2xdPzogdW5rbm93biB9fSAqL1xuXHR2YXIgb2JqID0ge307XG5cdHZhciBzeW0gPSBTeW1ib2woJ3Rlc3QnKTtcblx0dmFyIHN5bU9iaiA9IE9iamVjdChzeW0pO1xuXHRpZiAodHlwZW9mIHN5bSA9PT0gJ3N0cmluZycpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0aWYgKE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChzeW0pICE9PSAnW29iamVjdCBTeW1ib2xdJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChzeW1PYmopICE9PSAnW29iamVjdCBTeW1ib2xdJykgeyByZXR1cm4gZmFsc2U7IH1cblxuXHQvLyB0ZW1wIGRpc2FibGVkIHBlciBodHRwczovL2dpdGh1Yi5jb20vbGpoYXJiL29iamVjdC5hc3NpZ24vaXNzdWVzLzE3XG5cdC8vIGlmIChzeW0gaW5zdGFuY2VvZiBTeW1ib2wpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdC8vIHRlbXAgZGlzYWJsZWQgcGVyIGh0dHBzOi8vZ2l0aHViLmNvbS9XZWJSZWZsZWN0aW9uL2dldC1vd24tcHJvcGVydHktc3ltYm9scy9pc3N1ZXMvNFxuXHQvLyBpZiAoIShzeW1PYmogaW5zdGFuY2VvZiBTeW1ib2wpKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdC8vIGlmICh0eXBlb2YgU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZyAhPT0gJ2Z1bmN0aW9uJykgeyByZXR1cm4gZmFsc2U7IH1cblx0Ly8gaWYgKFN0cmluZyhzeW0pICE9PSBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHR2YXIgc3ltVmFsID0gNDI7XG5cdG9ialtzeW1dID0gc3ltVmFsO1xuXHRmb3IgKHZhciBfIGluIG9iaikgeyByZXR1cm4gZmFsc2U7IH0gLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tdW5yZWFjaGFibGUtbG9vcFxuXHRpZiAodHlwZW9mIE9iamVjdC5rZXlzID09PSAnZnVuY3Rpb24nICYmIE9iamVjdC5rZXlzKG9iaikubGVuZ3RoICE9PSAwKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICh0eXBlb2YgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMgPT09ICdmdW5jdGlvbicgJiYgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMob2JqKS5sZW5ndGggIT09IDApIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0dmFyIHN5bXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKG9iaik7XG5cdGlmIChzeW1zLmxlbmd0aCAhPT0gMSB8fCBzeW1zWzBdICE9PSBzeW0pIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0aWYgKCFPYmplY3QucHJvdG90eXBlLnByb3BlcnR5SXNFbnVtZXJhYmxlLmNhbGwob2JqLCBzeW0pKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICh0eXBlb2YgT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciA9PT0gJ2Z1bmN0aW9uJykge1xuXHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0XHR2YXIgZGVzY3JpcHRvciA9IC8qKiBAdHlwZSB7UHJvcGVydHlEZXNjcmlwdG9yfSAqLyAoT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihvYmosIHN5bSkpO1xuXHRcdGlmIChkZXNjcmlwdG9yLnZhbHVlICE9PSBzeW1WYWwgfHwgZGVzY3JpcHRvci5lbnVtZXJhYmxlICE9PSB0cnVlKSB7IHJldHVybiBmYWxzZTsgfVxuXHR9XG5cblx0cmV0dXJuIHRydWU7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIG9yaWdTeW1ib2wgPSB0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2w7XG52YXIgaGFzU3ltYm9sU2hhbSA9IHJlcXVpcmUoJy4vc2hhbXMnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaGFzTmF0aXZlU3ltYm9scygpIHtcblx0aWYgKHR5cGVvZiBvcmlnU3ltYm9sICE9PSAnZnVuY3Rpb24nKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbCAhPT0gJ2Z1bmN0aW9uJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKHR5cGVvZiBvcmlnU3ltYm9sKCdmb28nKSAhPT0gJ3N5bWJvbCcpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2YgU3ltYm9sKCdiYXInKSAhPT0gJ3N5bWJvbCcpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0cmV0dXJuIGhhc1N5bWJvbFNoYW0oKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiBlc2xpbnQgbm8taW52YWxpZC10aGlzOiAxICovXG5cbnZhciBFUlJPUl9NRVNTQUdFID0gJ0Z1bmN0aW9uLnByb3RvdHlwZS5iaW5kIGNhbGxlZCBvbiBpbmNvbXBhdGlibGUgJztcbnZhciB0b1N0ciA9IE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmc7XG52YXIgbWF4ID0gTWF0aC5tYXg7XG52YXIgZnVuY1R5cGUgPSAnW29iamVjdCBGdW5jdGlvbl0nO1xuXG52YXIgY29uY2F0dHkgPSBmdW5jdGlvbiBjb25jYXR0eShhLCBiKSB7XG4gICAgdmFyIGFyciA9IFtdO1xuXG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgIGFycltpXSA9IGFbaV07XG4gICAgfVxuICAgIGZvciAodmFyIGogPSAwOyBqIDwgYi5sZW5ndGg7IGogKz0gMSkge1xuICAgICAgICBhcnJbaiArIGEubGVuZ3RoXSA9IGJbal07XG4gICAgfVxuXG4gICAgcmV0dXJuIGFycjtcbn07XG5cbnZhciBzbGljeSA9IGZ1bmN0aW9uIHNsaWN5KGFyckxpa2UsIG9mZnNldCkge1xuICAgIHZhciBhcnIgPSBbXTtcbiAgICBmb3IgKHZhciBpID0gb2Zmc2V0IHx8IDAsIGogPSAwOyBpIDwgYXJyTGlrZS5sZW5ndGg7IGkgKz0gMSwgaiArPSAxKSB7XG4gICAgICAgIGFycltqXSA9IGFyckxpa2VbaV07XG4gICAgfVxuICAgIHJldHVybiBhcnI7XG59O1xuXG52YXIgam9pbnkgPSBmdW5jdGlvbiAoYXJyLCBqb2luZXIpIHtcbiAgICB2YXIgc3RyID0gJyc7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhcnIubGVuZ3RoOyBpICs9IDEpIHtcbiAgICAgICAgc3RyICs9IGFycltpXTtcbiAgICAgICAgaWYgKGkgKyAxIDwgYXJyLmxlbmd0aCkge1xuICAgICAgICAgICAgc3RyICs9IGpvaW5lcjtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gc3RyO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBiaW5kKHRoYXQpIHtcbiAgICB2YXIgdGFyZ2V0ID0gdGhpcztcbiAgICBpZiAodHlwZW9mIHRhcmdldCAhPT0gJ2Z1bmN0aW9uJyB8fCB0b1N0ci5hcHBseSh0YXJnZXQpICE9PSBmdW5jVHlwZSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKEVSUk9SX01FU1NBR0UgKyB0YXJnZXQpO1xuICAgIH1cbiAgICB2YXIgYXJncyA9IHNsaWN5KGFyZ3VtZW50cywgMSk7XG5cbiAgICB2YXIgYm91bmQ7XG4gICAgdmFyIGJpbmRlciA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgaWYgKHRoaXMgaW5zdGFuY2VvZiBib3VuZCkge1xuICAgICAgICAgICAgdmFyIHJlc3VsdCA9IHRhcmdldC5hcHBseShcbiAgICAgICAgICAgICAgICB0aGlzLFxuICAgICAgICAgICAgICAgIGNvbmNhdHR5KGFyZ3MsIGFyZ3VtZW50cylcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBpZiAoT2JqZWN0KHJlc3VsdCkgPT09IHJlc3VsdCkge1xuICAgICAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGFyZ2V0LmFwcGx5KFxuICAgICAgICAgICAgdGhhdCxcbiAgICAgICAgICAgIGNvbmNhdHR5KGFyZ3MsIGFyZ3VtZW50cylcbiAgICAgICAgKTtcblxuICAgIH07XG5cbiAgICB2YXIgYm91bmRMZW5ndGggPSBtYXgoMCwgdGFyZ2V0Lmxlbmd0aCAtIGFyZ3MubGVuZ3RoKTtcbiAgICB2YXIgYm91bmRBcmdzID0gW107XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBib3VuZExlbmd0aDsgaSsrKSB7XG4gICAgICAgIGJvdW5kQXJnc1tpXSA9ICckJyArIGk7XG4gICAgfVxuXG4gICAgYm91bmQgPSBGdW5jdGlvbignYmluZGVyJywgJ3JldHVybiBmdW5jdGlvbiAoJyArIGpvaW55KGJvdW5kQXJncywgJywnKSArICcpeyByZXR1cm4gYmluZGVyLmFwcGx5KHRoaXMsYXJndW1lbnRzKTsgfScpKGJpbmRlcik7XG5cbiAgICBpZiAodGFyZ2V0LnByb3RvdHlwZSkge1xuICAgICAgICB2YXIgRW1wdHkgPSBmdW5jdGlvbiBFbXB0eSgpIHt9O1xuICAgICAgICBFbXB0eS5wcm90b3R5cGUgPSB0YXJnZXQucHJvdG90eXBlO1xuICAgICAgICBib3VuZC5wcm90b3R5cGUgPSBuZXcgRW1wdHkoKTtcbiAgICAgICAgRW1wdHkucHJvdG90eXBlID0gbnVsbDtcbiAgICB9XG5cbiAgICByZXR1cm4gYm91bmQ7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGltcGxlbWVudGF0aW9uID0gcmVxdWlyZSgnLi9pbXBsZW1lbnRhdGlvbicpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IEZ1bmN0aW9uLnByb3RvdHlwZS5iaW5kIHx8IGltcGxlbWVudGF0aW9uO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZnVuY3Rpb25DYWxsJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IEZ1bmN0aW9uLnByb3RvdHlwZS5jYWxsO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZnVuY3Rpb25BcHBseScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9yZWZsZWN0QXBwbHknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gdHlwZW9mIFJlZmxlY3QgIT09ICd1bmRlZmluZWQnICYmIFJlZmxlY3QgJiYgUmVmbGVjdC5hcHBseTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBiaW5kID0gcmVxdWlyZSgnZnVuY3Rpb24tYmluZCcpO1xuXG52YXIgJGFwcGx5ID0gcmVxdWlyZSgnLi9mdW5jdGlvbkFwcGx5Jyk7XG52YXIgJGNhbGwgPSByZXF1aXJlKCcuL2Z1bmN0aW9uQ2FsbCcpO1xudmFyICRyZWZsZWN0QXBwbHkgPSByZXF1aXJlKCcuL3JlZmxlY3RBcHBseScpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9hY3R1YWxBcHBseScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSAkcmVmbGVjdEFwcGx5IHx8IGJpbmQuY2FsbCgkY2FsbCwgJGFwcGx5KTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBiaW5kID0gcmVxdWlyZSgnZnVuY3Rpb24tYmluZCcpO1xudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xuXG52YXIgJGNhbGwgPSByZXF1aXJlKCcuL2Z1bmN0aW9uQ2FsbCcpO1xudmFyICRhY3R1YWxBcHBseSA9IHJlcXVpcmUoJy4vYWN0dWFsQXBwbHknKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gY2FsbEJpbmRCYXNpYyhhcmdzKSB7XG5cdGlmIChhcmdzLmxlbmd0aCA8IDEgfHwgdHlwZW9mIGFyZ3NbMF0gIT09ICdmdW5jdGlvbicpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYSBmdW5jdGlvbiBpcyByZXF1aXJlZCcpO1xuXHR9XG5cdHJldHVybiAkYWN0dWFsQXBwbHkoYmluZCwgJGNhbGwsIGFyZ3MpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBjYWxsQmluZCA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzJyk7XG52YXIgZ09QRCA9IHJlcXVpcmUoJ2dvcGQnKTtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVucywgbm8tcHJvdG9cbnZhciBoYXNQcm90b0FjY2Vzc29yID0gLyoqIEB0eXBlIHt7IF9fcHJvdG9fXz86IHR5cGVvZiBBcnJheS5wcm90b3R5cGUgfX0gKi8gKFtdKS5fX3Byb3RvX18gPT09IEFycmF5LnByb3RvdHlwZTtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVuc1xudmFyIGRlc2MgPSBoYXNQcm90b0FjY2Vzc29yICYmIGdPUEQgJiYgZ09QRChPYmplY3QucHJvdG90eXBlLCAvKiogQHR5cGUge2tleW9mIHR5cGVvZiBPYmplY3QucHJvdG90eXBlfSAqLyAoJ19fcHJvdG9fXycpKTtcblxudmFyICRPYmplY3QgPSBPYmplY3Q7XG52YXIgJGdldFByb3RvdHlwZU9mID0gJE9iamVjdC5nZXRQcm90b3R5cGVPZjtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZ2V0Jyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGRlc2MgJiYgdHlwZW9mIGRlc2MuZ2V0ID09PSAnZnVuY3Rpb24nXG5cdD8gY2FsbEJpbmQoW2Rlc2MuZ2V0XSlcblx0OiB0eXBlb2YgJGdldFByb3RvdHlwZU9mID09PSAnZnVuY3Rpb24nXG5cdFx0PyAvKiogQHR5cGUge2ltcG9ydCgnLi9nZXQnKX0gKi8gZnVuY3Rpb24gZ2V0RHVuZGVyKHZhbHVlKSB7XG5cdFx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZXFlcWVxXG5cdFx0XHRyZXR1cm4gJGdldFByb3RvdHlwZU9mKHZhbHVlID09IG51bGwgPyB2YWx1ZSA6ICRPYmplY3QodmFsdWUpKTtcblx0XHR9XG5cdFx0OiBmYWxzZTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBjYWxsID0gRnVuY3Rpb24ucHJvdG90eXBlLmNhbGw7XG52YXIgJGhhc093biA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gYmluZC5jYWxsKGNhbGwsICRoYXNPd24pO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHVuZGVmaW5lZDtcblxudmFyICRPYmplY3QgPSByZXF1aXJlKCdlcy1vYmplY3QtYXRvbXMnKTtcblxudmFyICRFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycycpO1xudmFyICRFdmFsRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvZXZhbCcpO1xudmFyICRSYW5nZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3JhbmdlJyk7XG52YXIgJFJlZmVyZW5jZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3JlZicpO1xudmFyICRTeW50YXhFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy9zeW50YXgnKTtcbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkVVJJRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdXJpJyk7XG5cbnZhciBhYnMgPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvYWJzJyk7XG52YXIgZmxvb3IgPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvZmxvb3InKTtcbnZhciBtYXggPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvbWF4Jyk7XG52YXIgbWluID0gcmVxdWlyZSgnbWF0aC1pbnRyaW5zaWNzL21pbicpO1xudmFyIHBvdyA9IHJlcXVpcmUoJ21hdGgtaW50cmluc2ljcy9wb3cnKTtcblxudmFyICRGdW5jdGlvbiA9IEZ1bmN0aW9uO1xuXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgY29uc2lzdGVudC1yZXR1cm5cbnZhciBnZXRFdmFsbGVkQ29uc3RydWN0b3IgPSBmdW5jdGlvbiAoZXhwcmVzc2lvblN5bnRheCkge1xuXHR0cnkge1xuXHRcdHJldHVybiAkRnVuY3Rpb24oJ1widXNlIHN0cmljdFwiOyByZXR1cm4gKCcgKyBleHByZXNzaW9uU3ludGF4ICsgJykuY29uc3RydWN0b3I7JykoKTtcblx0fSBjYXRjaCAoZSkge31cbn07XG5cbnZhciAkZ09QRCA9IHJlcXVpcmUoJ2dvcGQnKTtcbnZhciAkZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCdlcy1kZWZpbmUtcHJvcGVydHknKTtcblxudmFyIHRocm93VHlwZUVycm9yID0gZnVuY3Rpb24gKCkge1xuXHR0aHJvdyBuZXcgJFR5cGVFcnJvcigpO1xufTtcbnZhciBUaHJvd1R5cGVFcnJvciA9ICRnT1BEXG5cdD8gKGZ1bmN0aW9uICgpIHtcblx0XHR0cnkge1xuXHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXVudXNlZC1leHByZXNzaW9ucywgbm8tY2FsbGVyLCBuby1yZXN0cmljdGVkLXByb3BlcnRpZXNcblx0XHRcdGFyZ3VtZW50cy5jYWxsZWU7IC8vIElFIDggZG9lcyBub3QgdGhyb3cgaGVyZVxuXHRcdFx0cmV0dXJuIHRocm93VHlwZUVycm9yO1xuXHRcdH0gY2F0Y2ggKGNhbGxlZVRocm93cykge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Ly8gSUUgOCB0aHJvd3Mgb24gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihhcmd1bWVudHMsICcnKVxuXHRcdFx0XHRyZXR1cm4gJGdPUEQoYXJndW1lbnRzLCAnY2FsbGVlJykuZ2V0O1xuXHRcdFx0fSBjYXRjaCAoZ09QRHRocm93cykge1xuXHRcdFx0XHRyZXR1cm4gdGhyb3dUeXBlRXJyb3I7XG5cdFx0XHR9XG5cdFx0fVxuXHR9KCkpXG5cdDogdGhyb3dUeXBlRXJyb3I7XG5cbnZhciBoYXNTeW1ib2xzID0gcmVxdWlyZSgnaGFzLXN5bWJvbHMnKSgpO1xudmFyIGdldER1bmRlclByb3RvID0gcmVxdWlyZSgnZHVuZGVyLXByb3RvL2dldCcpO1xuXG52YXIgZ2V0UHJvdG8gPSAodHlwZW9mIFJlZmxlY3QgPT09ICdmdW5jdGlvbicgJiYgUmVmbGVjdC5nZXRQcm90b3R5cGVPZilcblx0fHwgJE9iamVjdC5nZXRQcm90b3R5cGVPZlxuXHR8fCBnZXREdW5kZXJQcm90bztcblxudmFyICRhcHBseSA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzL2Z1bmN0aW9uQXBwbHknKTtcbnZhciAkY2FsbCA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzL2Z1bmN0aW9uQ2FsbCcpO1xuXG52YXIgbmVlZHNFdmFsID0ge307XG5cbnZhciBUeXBlZEFycmF5ID0gdHlwZW9mIFVpbnQ4QXJyYXkgPT09ICd1bmRlZmluZWQnIHx8ICFnZXRQcm90byA/IHVuZGVmaW5lZCA6IGdldFByb3RvKFVpbnQ4QXJyYXkpO1xuXG52YXIgSU5UUklOU0lDUyA9IHtcblx0X19wcm90b19fOiBudWxsLFxuXHQnJUFnZ3JlZ2F0ZUVycm9yJSc6IHR5cGVvZiBBZ2dyZWdhdGVFcnJvciA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBBZ2dyZWdhdGVFcnJvcixcblx0JyVBcnJheSUnOiBBcnJheSxcblx0JyVBcnJheUJ1ZmZlciUnOiB0eXBlb2YgQXJyYXlCdWZmZXIgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQXJyYXlCdWZmZXIsXG5cdCclQXJyYXlJdGVyYXRvclByb3RvdHlwZSUnOiBoYXNTeW1ib2xzICYmIGdldFByb3RvID8gZ2V0UHJvdG8oW11bU3ltYm9sLml0ZXJhdG9yXSgpKSA6IHVuZGVmaW5lZCxcblx0JyVBc3luY0Zyb21TeW5jSXRlcmF0b3JQcm90b3R5cGUlJzogdW5kZWZpbmVkLFxuXHQnJUFzeW5jRnVuY3Rpb24lJzogbmVlZHNFdmFsLFxuXHQnJUFzeW5jR2VuZXJhdG9yJSc6IG5lZWRzRXZhbCxcblx0JyVBc3luY0dlbmVyYXRvckZ1bmN0aW9uJSc6IG5lZWRzRXZhbCxcblx0JyVBc3luY0l0ZXJhdG9yUHJvdG90eXBlJSc6IG5lZWRzRXZhbCxcblx0JyVBdG9taWNzJSc6IHR5cGVvZiBBdG9taWNzID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEF0b21pY3MsXG5cdCclQmlnSW50JSc6IHR5cGVvZiBCaWdJbnQgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQmlnSW50LFxuXHQnJUJpZ0ludDY0QXJyYXklJzogdHlwZW9mIEJpZ0ludDY0QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQmlnSW50NjRBcnJheSxcblx0JyVCaWdVaW50NjRBcnJheSUnOiB0eXBlb2YgQmlnVWludDY0QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQmlnVWludDY0QXJyYXksXG5cdCclQm9vbGVhbiUnOiBCb29sZWFuLFxuXHQnJURhdGFWaWV3JSc6IHR5cGVvZiBEYXRhVmlldyA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBEYXRhVmlldyxcblx0JyVEYXRlJSc6IERhdGUsXG5cdCclZGVjb2RlVVJJJSc6IGRlY29kZVVSSSxcblx0JyVkZWNvZGVVUklDb21wb25lbnQlJzogZGVjb2RlVVJJQ29tcG9uZW50LFxuXHQnJWVuY29kZVVSSSUnOiBlbmNvZGVVUkksXG5cdCclZW5jb2RlVVJJQ29tcG9uZW50JSc6IGVuY29kZVVSSUNvbXBvbmVudCxcblx0JyVFcnJvciUnOiAkRXJyb3IsXG5cdCclZXZhbCUnOiBldmFsLCAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLWV2YWxcblx0JyVFdmFsRXJyb3IlJzogJEV2YWxFcnJvcixcblx0JyVGbG9hdDMyQXJyYXklJzogdHlwZW9mIEZsb2F0MzJBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBGbG9hdDMyQXJyYXksXG5cdCclRmxvYXQ2NEFycmF5JSc6IHR5cGVvZiBGbG9hdDY0QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRmxvYXQ2NEFycmF5LFxuXHQnJUZpbmFsaXphdGlvblJlZ2lzdHJ5JSc6IHR5cGVvZiBGaW5hbGl6YXRpb25SZWdpc3RyeSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBGaW5hbGl6YXRpb25SZWdpc3RyeSxcblx0JyVGdW5jdGlvbiUnOiAkRnVuY3Rpb24sXG5cdCclR2VuZXJhdG9yRnVuY3Rpb24lJzogbmVlZHNFdmFsLFxuXHQnJUludDhBcnJheSUnOiB0eXBlb2YgSW50OEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEludDhBcnJheSxcblx0JyVJbnQxNkFycmF5JSc6IHR5cGVvZiBJbnQxNkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEludDE2QXJyYXksXG5cdCclSW50MzJBcnJheSUnOiB0eXBlb2YgSW50MzJBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBJbnQzMkFycmF5LFxuXHQnJWlzRmluaXRlJSc6IGlzRmluaXRlLFxuXHQnJWlzTmFOJSc6IGlzTmFOLFxuXHQnJUl0ZXJhdG9yUHJvdG90eXBlJSc6IGhhc1N5bWJvbHMgJiYgZ2V0UHJvdG8gPyBnZXRQcm90byhnZXRQcm90byhbXVtTeW1ib2wuaXRlcmF0b3JdKCkpKSA6IHVuZGVmaW5lZCxcblx0JyVKU09OJSc6IHR5cGVvZiBKU09OID09PSAnb2JqZWN0JyA/IEpTT04gOiB1bmRlZmluZWQsXG5cdCclTWFwJSc6IHR5cGVvZiBNYXAgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogTWFwLFxuXHQnJU1hcEl0ZXJhdG9yUHJvdG90eXBlJSc6IHR5cGVvZiBNYXAgPT09ICd1bmRlZmluZWQnIHx8ICFoYXNTeW1ib2xzIHx8ICFnZXRQcm90byA/IHVuZGVmaW5lZCA6IGdldFByb3RvKG5ldyBNYXAoKVtTeW1ib2wuaXRlcmF0b3JdKCkpLFxuXHQnJU1hdGglJzogTWF0aCxcblx0JyVOdW1iZXIlJzogTnVtYmVyLFxuXHQnJU9iamVjdCUnOiAkT2JqZWN0LFxuXHQnJU9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IlJzogJGdPUEQsXG5cdCclcGFyc2VGbG9hdCUnOiBwYXJzZUZsb2F0LFxuXHQnJXBhcnNlSW50JSc6IHBhcnNlSW50LFxuXHQnJVByb21pc2UlJzogdHlwZW9mIFByb21pc2UgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogUHJvbWlzZSxcblx0JyVQcm94eSUnOiB0eXBlb2YgUHJveHkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogUHJveHksXG5cdCclUmFuZ2VFcnJvciUnOiAkUmFuZ2VFcnJvcixcblx0JyVSZWZlcmVuY2VFcnJvciUnOiAkUmVmZXJlbmNlRXJyb3IsXG5cdCclUmVmbGVjdCUnOiB0eXBlb2YgUmVmbGVjdCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBSZWZsZWN0LFxuXHQnJVJlZ0V4cCUnOiBSZWdFeHAsXG5cdCclU2V0JSc6IHR5cGVvZiBTZXQgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogU2V0LFxuXHQnJVNldEl0ZXJhdG9yUHJvdG90eXBlJSc6IHR5cGVvZiBTZXQgPT09ICd1bmRlZmluZWQnIHx8ICFoYXNTeW1ib2xzIHx8ICFnZXRQcm90byA/IHVuZGVmaW5lZCA6IGdldFByb3RvKG5ldyBTZXQoKVtTeW1ib2wuaXRlcmF0b3JdKCkpLFxuXHQnJVNoYXJlZEFycmF5QnVmZmVyJSc6IHR5cGVvZiBTaGFyZWRBcnJheUJ1ZmZlciA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBTaGFyZWRBcnJheUJ1ZmZlcixcblx0JyVTdHJpbmclJzogU3RyaW5nLFxuXHQnJVN0cmluZ0l0ZXJhdG9yUHJvdG90eXBlJSc6IGhhc1N5bWJvbHMgJiYgZ2V0UHJvdG8gPyBnZXRQcm90bygnJ1tTeW1ib2wuaXRlcmF0b3JdKCkpIDogdW5kZWZpbmVkLFxuXHQnJVN5bWJvbCUnOiBoYXNTeW1ib2xzID8gU3ltYm9sIDogdW5kZWZpbmVkLFxuXHQnJVN5bnRheEVycm9yJSc6ICRTeW50YXhFcnJvcixcblx0JyVUaHJvd1R5cGVFcnJvciUnOiBUaHJvd1R5cGVFcnJvcixcblx0JyVUeXBlZEFycmF5JSc6IFR5cGVkQXJyYXksXG5cdCclVHlwZUVycm9yJSc6ICRUeXBlRXJyb3IsXG5cdCclVWludDhBcnJheSUnOiB0eXBlb2YgVWludDhBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50OEFycmF5LFxuXHQnJVVpbnQ4Q2xhbXBlZEFycmF5JSc6IHR5cGVvZiBVaW50OENsYW1wZWRBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50OENsYW1wZWRBcnJheSxcblx0JyVVaW50MTZBcnJheSUnOiB0eXBlb2YgVWludDE2QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogVWludDE2QXJyYXksXG5cdCclVWludDMyQXJyYXklJzogdHlwZW9mIFVpbnQzMkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQzMkFycmF5LFxuXHQnJVVSSUVycm9yJSc6ICRVUklFcnJvcixcblx0JyVXZWFrTWFwJSc6IHR5cGVvZiBXZWFrTWFwID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFdlYWtNYXAsXG5cdCclV2Vha1JlZiUnOiB0eXBlb2YgV2Vha1JlZiA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBXZWFrUmVmLFxuXHQnJVdlYWtTZXQlJzogdHlwZW9mIFdlYWtTZXQgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogV2Vha1NldCxcblxuXHQnJUZ1bmN0aW9uLnByb3RvdHlwZS5jYWxsJSc6ICRjYWxsLFxuXHQnJUZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseSUnOiAkYXBwbHksXG5cdCclT2JqZWN0LmRlZmluZVByb3BlcnR5JSc6ICRkZWZpbmVQcm9wZXJ0eSxcblx0JyVNYXRoLmFicyUnOiBhYnMsXG5cdCclTWF0aC5mbG9vciUnOiBmbG9vcixcblx0JyVNYXRoLm1heCUnOiBtYXgsXG5cdCclTWF0aC5taW4lJzogbWluLFxuXHQnJU1hdGgucG93JSc6IHBvd1xufTtcblxuaWYgKGdldFByb3RvKSB7XG5cdHRyeSB7XG5cdFx0bnVsbC5lcnJvcjsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnNcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIGh0dHBzOi8vZ2l0aHViLmNvbS90YzM5L3Byb3Bvc2FsLXNoYWRvd3JlYWxtL3B1bGwvMzg0I2lzc3VlY29tbWVudC0xMzY0MjY0MjI5XG5cdFx0dmFyIGVycm9yUHJvdG8gPSBnZXRQcm90byhnZXRQcm90byhlKSk7XG5cdFx0SU5UUklOU0lDU1snJUVycm9yLnByb3RvdHlwZSUnXSA9IGVycm9yUHJvdG87XG5cdH1cbn1cblxudmFyIGRvRXZhbCA9IGZ1bmN0aW9uIGRvRXZhbChuYW1lKSB7XG5cdHZhciB2YWx1ZTtcblx0aWYgKG5hbWUgPT09ICclQXN5bmNGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2FzeW5jIGZ1bmN0aW9uICgpIHt9Jyk7XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVHZW5lcmF0b3JGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2Z1bmN0aW9uKiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNHZW5lcmF0b3JGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2FzeW5jIGZ1bmN0aW9uKiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNHZW5lcmF0b3IlJykge1xuXHRcdHZhciBmbiA9IGRvRXZhbCgnJUFzeW5jR2VuZXJhdG9yRnVuY3Rpb24lJyk7XG5cdFx0aWYgKGZuKSB7XG5cdFx0XHR2YWx1ZSA9IGZuLnByb3RvdHlwZTtcblx0XHR9XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVBc3luY0l0ZXJhdG9yUHJvdG90eXBlJScpIHtcblx0XHR2YXIgZ2VuID0gZG9FdmFsKCclQXN5bmNHZW5lcmF0b3IlJyk7XG5cdFx0aWYgKGdlbiAmJiBnZXRQcm90bykge1xuXHRcdFx0dmFsdWUgPSBnZXRQcm90byhnZW4ucHJvdG90eXBlKTtcblx0XHR9XG5cdH1cblxuXHRJTlRSSU5TSUNTW25hbWVdID0gdmFsdWU7XG5cblx0cmV0dXJuIHZhbHVlO1xufTtcblxudmFyIExFR0FDWV9BTElBU0VTID0ge1xuXHRfX3Byb3RvX186IG51bGwsXG5cdCclQXJyYXlCdWZmZXJQcm90b3R5cGUlJzogWydBcnJheUJ1ZmZlcicsICdwcm90b3R5cGUnXSxcblx0JyVBcnJheVByb3RvdHlwZSUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUFycmF5UHJvdG9fZW50cmllcyUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZScsICdlbnRyaWVzJ10sXG5cdCclQXJyYXlQcm90b19mb3JFYWNoJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ2ZvckVhY2gnXSxcblx0JyVBcnJheVByb3RvX2tleXMlJzogWydBcnJheScsICdwcm90b3R5cGUnLCAna2V5cyddLFxuXHQnJUFycmF5UHJvdG9fdmFsdWVzJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ3ZhbHVlcyddLFxuXHQnJUFzeW5jRnVuY3Rpb25Qcm90b3R5cGUlJzogWydBc3luY0Z1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUFzeW5jR2VuZXJhdG9yJSc6IFsnQXN5bmNHZW5lcmF0b3JGdW5jdGlvbicsICdwcm90b3R5cGUnXSxcblx0JyVBc3luY0dlbmVyYXRvclByb3RvdHlwZSUnOiBbJ0FzeW5jR2VuZXJhdG9yRnVuY3Rpb24nLCAncHJvdG90eXBlJywgJ3Byb3RvdHlwZSddLFxuXHQnJUJvb2xlYW5Qcm90b3R5cGUlJzogWydCb29sZWFuJywgJ3Byb3RvdHlwZSddLFxuXHQnJURhdGFWaWV3UHJvdG90eXBlJSc6IFsnRGF0YVZpZXcnLCAncHJvdG90eXBlJ10sXG5cdCclRGF0ZVByb3RvdHlwZSUnOiBbJ0RhdGUnLCAncHJvdG90eXBlJ10sXG5cdCclRXJyb3JQcm90b3R5cGUlJzogWydFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVFdmFsRXJyb3JQcm90b3R5cGUlJzogWydFdmFsRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclRmxvYXQzMkFycmF5UHJvdG90eXBlJSc6IFsnRmxvYXQzMkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUZsb2F0NjRBcnJheVByb3RvdHlwZSUnOiBbJ0Zsb2F0NjRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVGdW5jdGlvblByb3RvdHlwZSUnOiBbJ0Z1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUdlbmVyYXRvciUnOiBbJ0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUdlbmVyYXRvclByb3RvdHlwZSUnOiBbJ0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZScsICdwcm90b3R5cGUnXSxcblx0JyVJbnQ4QXJyYXlQcm90b3R5cGUlJzogWydJbnQ4QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSW50MTZBcnJheVByb3RvdHlwZSUnOiBbJ0ludDE2QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSW50MzJBcnJheVByb3RvdHlwZSUnOiBbJ0ludDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSlNPTlBhcnNlJSc6IFsnSlNPTicsICdwYXJzZSddLFxuXHQnJUpTT05TdHJpbmdpZnklJzogWydKU09OJywgJ3N0cmluZ2lmeSddLFxuXHQnJU1hcFByb3RvdHlwZSUnOiBbJ01hcCcsICdwcm90b3R5cGUnXSxcblx0JyVOdW1iZXJQcm90b3R5cGUlJzogWydOdW1iZXInLCAncHJvdG90eXBlJ10sXG5cdCclT2JqZWN0UHJvdG90eXBlJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZSddLFxuXHQnJU9ialByb3RvX3RvU3RyaW5nJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZScsICd0b1N0cmluZyddLFxuXHQnJU9ialByb3RvX3ZhbHVlT2YlJzogWydPYmplY3QnLCAncHJvdG90eXBlJywgJ3ZhbHVlT2YnXSxcblx0JyVQcm9taXNlUHJvdG90eXBlJSc6IFsnUHJvbWlzZScsICdwcm90b3R5cGUnXSxcblx0JyVQcm9taXNlUHJvdG9fdGhlbiUnOiBbJ1Byb21pc2UnLCAncHJvdG90eXBlJywgJ3RoZW4nXSxcblx0JyVQcm9taXNlX2FsbCUnOiBbJ1Byb21pc2UnLCAnYWxsJ10sXG5cdCclUHJvbWlzZV9yZWplY3QlJzogWydQcm9taXNlJywgJ3JlamVjdCddLFxuXHQnJVByb21pc2VfcmVzb2x2ZSUnOiBbJ1Byb21pc2UnLCAncmVzb2x2ZSddLFxuXHQnJVJhbmdlRXJyb3JQcm90b3R5cGUlJzogWydSYW5nZUVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVJlZmVyZW5jZUVycm9yUHJvdG90eXBlJSc6IFsnUmVmZXJlbmNlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclUmVnRXhwUHJvdG90eXBlJSc6IFsnUmVnRXhwJywgJ3Byb3RvdHlwZSddLFxuXHQnJVNldFByb3RvdHlwZSUnOiBbJ1NldCcsICdwcm90b3R5cGUnXSxcblx0JyVTaGFyZWRBcnJheUJ1ZmZlclByb3RvdHlwZSUnOiBbJ1NoYXJlZEFycmF5QnVmZmVyJywgJ3Byb3RvdHlwZSddLFxuXHQnJVN0cmluZ1Byb3RvdHlwZSUnOiBbJ1N0cmluZycsICdwcm90b3R5cGUnXSxcblx0JyVTeW1ib2xQcm90b3R5cGUlJzogWydTeW1ib2wnLCAncHJvdG90eXBlJ10sXG5cdCclU3ludGF4RXJyb3JQcm90b3R5cGUlJzogWydTeW50YXhFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVUeXBlZEFycmF5UHJvdG90eXBlJSc6IFsnVHlwZWRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVUeXBlRXJyb3JQcm90b3R5cGUlJzogWydUeXBlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclVWludDhBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQ4QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVWludDhDbGFtcGVkQXJyYXlQcm90b3R5cGUlJzogWydVaW50OENsYW1wZWRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVVaW50MTZBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQxNkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVVpbnQzMkFycmF5UHJvdG90eXBlJSc6IFsnVWludDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVVJJRXJyb3JQcm90b3R5cGUlJzogWydVUklFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVXZWFrTWFwUHJvdG90eXBlJSc6IFsnV2Vha01hcCcsICdwcm90b3R5cGUnXSxcblx0JyVXZWFrU2V0UHJvdG90eXBlJSc6IFsnV2Vha1NldCcsICdwcm90b3R5cGUnXVxufTtcblxudmFyIGJpbmQgPSByZXF1aXJlKCdmdW5jdGlvbi1iaW5kJyk7XG52YXIgaGFzT3duID0gcmVxdWlyZSgnaGFzb3duJyk7XG52YXIgJGNvbmNhdCA9IGJpbmQuY2FsbCgkY2FsbCwgQXJyYXkucHJvdG90eXBlLmNvbmNhdCk7XG52YXIgJHNwbGljZUFwcGx5ID0gYmluZC5jYWxsKCRhcHBseSwgQXJyYXkucHJvdG90eXBlLnNwbGljZSk7XG52YXIgJHJlcGxhY2UgPSBiaW5kLmNhbGwoJGNhbGwsIFN0cmluZy5wcm90b3R5cGUucmVwbGFjZSk7XG52YXIgJHN0clNsaWNlID0gYmluZC5jYWxsKCRjYWxsLCBTdHJpbmcucHJvdG90eXBlLnNsaWNlKTtcbnZhciAkZXhlYyA9IGJpbmQuY2FsbCgkY2FsbCwgUmVnRXhwLnByb3RvdHlwZS5leGVjKTtcblxuLyogYWRhcHRlZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sb2Rhc2gvbG9kYXNoL2Jsb2IvNC4xNy4xNS9kaXN0L2xvZGFzaC5qcyNMNjczNS1MNjc0NCAqL1xudmFyIHJlUHJvcE5hbWUgPSAvW14lLltcXF1dK3xcXFsoPzooLT9cXGQrKD86XFwuXFxkKyk/KXwoW1wiJ10pKCg/Oig/IVxcMilbXlxcXFxdfFxcXFwuKSo/KVxcMilcXF18KD89KD86XFwufFxcW1xcXSkoPzpcXC58XFxbXFxdfCUkKSkvZztcbnZhciByZUVzY2FwZUNoYXIgPSAvXFxcXChcXFxcKT8vZzsgLyoqIFVzZWQgdG8gbWF0Y2ggYmFja3NsYXNoZXMgaW4gcHJvcGVydHkgcGF0aHMuICovXG52YXIgc3RyaW5nVG9QYXRoID0gZnVuY3Rpb24gc3RyaW5nVG9QYXRoKHN0cmluZykge1xuXHR2YXIgZmlyc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAwLCAxKTtcblx0dmFyIGxhc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAtMSk7XG5cdGlmIChmaXJzdCA9PT0gJyUnICYmIGxhc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgY2xvc2luZyBgJWAnKTtcblx0fSBlbHNlIGlmIChsYXN0ID09PSAnJScgJiYgZmlyc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgb3BlbmluZyBgJWAnKTtcblx0fVxuXHR2YXIgcmVzdWx0ID0gW107XG5cdCRyZXBsYWNlKHN0cmluZywgcmVQcm9wTmFtZSwgZnVuY3Rpb24gKG1hdGNoLCBudW1iZXIsIHF1b3RlLCBzdWJTdHJpbmcpIHtcblx0XHRyZXN1bHRbcmVzdWx0Lmxlbmd0aF0gPSBxdW90ZSA/ICRyZXBsYWNlKHN1YlN0cmluZywgcmVFc2NhcGVDaGFyLCAnJDEnKSA6IG51bWJlciB8fCBtYXRjaDtcblx0fSk7XG5cdHJldHVybiByZXN1bHQ7XG59O1xuLyogZW5kIGFkYXB0YXRpb24gKi9cblxudmFyIGdldEJhc2VJbnRyaW5zaWMgPSBmdW5jdGlvbiBnZXRCYXNlSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHR2YXIgaW50cmluc2ljTmFtZSA9IG5hbWU7XG5cdHZhciBhbGlhcztcblx0aWYgKGhhc093bihMRUdBQ1lfQUxJQVNFUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHRhbGlhcyA9IExFR0FDWV9BTElBU0VTW2ludHJpbnNpY05hbWVdO1xuXHRcdGludHJpbnNpY05hbWUgPSAnJScgKyBhbGlhc1swXSArICclJztcblx0fVxuXG5cdGlmIChoYXNPd24oSU5UUklOU0lDUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHR2YXIgdmFsdWUgPSBJTlRSSU5TSUNTW2ludHJpbnNpY05hbWVdO1xuXHRcdGlmICh2YWx1ZSA9PT0gbmVlZHNFdmFsKSB7XG5cdFx0XHR2YWx1ZSA9IGRvRXZhbChpbnRyaW5zaWNOYW1lKTtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ3VuZGVmaW5lZCcgJiYgIWFsbG93TWlzc2luZykge1xuXHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyAnICsgbmFtZSArICcgZXhpc3RzLCBidXQgaXMgbm90IGF2YWlsYWJsZS4gUGxlYXNlIGZpbGUgYW4gaXNzdWUhJyk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHtcblx0XHRcdGFsaWFzOiBhbGlhcyxcblx0XHRcdG5hbWU6IGludHJpbnNpY05hbWUsXG5cdFx0XHR2YWx1ZTogdmFsdWVcblx0XHR9O1xuXHR9XG5cblx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignaW50cmluc2ljICcgKyBuYW1lICsgJyBkb2VzIG5vdCBleGlzdCEnKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gR2V0SW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHRpZiAodHlwZW9mIG5hbWUgIT09ICdzdHJpbmcnIHx8IG5hbWUubGVuZ3RoID09PSAwKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyBuYW1lIG11c3QgYmUgYSBub24tZW1wdHkgc3RyaW5nJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiAxICYmIHR5cGVvZiBhbGxvd01pc3NpbmcgIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdcImFsbG93TWlzc2luZ1wiIGFyZ3VtZW50IG11c3QgYmUgYSBib29sZWFuJyk7XG5cdH1cblxuXHRpZiAoJGV4ZWMoL14lP1teJV0qJT8kLywgbmFtZSkgPT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdgJWAgbWF5IG5vdCBiZSBwcmVzZW50IGFueXdoZXJlIGJ1dCBhdCB0aGUgYmVnaW5uaW5nIGFuZCBlbmQgb2YgdGhlIGludHJpbnNpYyBuYW1lJyk7XG5cdH1cblx0dmFyIHBhcnRzID0gc3RyaW5nVG9QYXRoKG5hbWUpO1xuXHR2YXIgaW50cmluc2ljQmFzZU5hbWUgPSBwYXJ0cy5sZW5ndGggPiAwID8gcGFydHNbMF0gOiAnJztcblxuXHR2YXIgaW50cmluc2ljID0gZ2V0QmFzZUludHJpbnNpYygnJScgKyBpbnRyaW5zaWNCYXNlTmFtZSArICclJywgYWxsb3dNaXNzaW5nKTtcblx0dmFyIGludHJpbnNpY1JlYWxOYW1lID0gaW50cmluc2ljLm5hbWU7XG5cdHZhciB2YWx1ZSA9IGludHJpbnNpYy52YWx1ZTtcblx0dmFyIHNraXBGdXJ0aGVyQ2FjaGluZyA9IGZhbHNlO1xuXG5cdHZhciBhbGlhcyA9IGludHJpbnNpYy5hbGlhcztcblx0aWYgKGFsaWFzKSB7XG5cdFx0aW50cmluc2ljQmFzZU5hbWUgPSBhbGlhc1swXTtcblx0XHQkc3BsaWNlQXBwbHkocGFydHMsICRjb25jYXQoWzAsIDFdLCBhbGlhcykpO1xuXHR9XG5cblx0Zm9yICh2YXIgaSA9IDEsIGlzT3duID0gdHJ1ZTsgaSA8IHBhcnRzLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0dmFyIHBhcnQgPSBwYXJ0c1tpXTtcblx0XHR2YXIgZmlyc3QgPSAkc3RyU2xpY2UocGFydCwgMCwgMSk7XG5cdFx0dmFyIGxhc3QgPSAkc3RyU2xpY2UocGFydCwgLTEpO1xuXHRcdGlmIChcblx0XHRcdChcblx0XHRcdFx0KGZpcnN0ID09PSAnXCInIHx8IGZpcnN0ID09PSBcIidcIiB8fCBmaXJzdCA9PT0gJ2AnKVxuXHRcdFx0XHR8fCAobGFzdCA9PT0gJ1wiJyB8fCBsYXN0ID09PSBcIidcIiB8fCBsYXN0ID09PSAnYCcpXG5cdFx0XHQpXG5cdFx0XHQmJiBmaXJzdCAhPT0gbGFzdFxuXHRcdCkge1xuXHRcdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcigncHJvcGVydHkgbmFtZXMgd2l0aCBxdW90ZXMgbXVzdCBoYXZlIG1hdGNoaW5nIHF1b3RlcycpO1xuXHRcdH1cblx0XHRpZiAocGFydCA9PT0gJ2NvbnN0cnVjdG9yJyB8fCAhaXNPd24pIHtcblx0XHRcdHNraXBGdXJ0aGVyQ2FjaGluZyA9IHRydWU7XG5cdFx0fVxuXG5cdFx0aW50cmluc2ljQmFzZU5hbWUgKz0gJy4nICsgcGFydDtcblx0XHRpbnRyaW5zaWNSZWFsTmFtZSA9ICclJyArIGludHJpbnNpY0Jhc2VOYW1lICsgJyUnO1xuXG5cdFx0aWYgKGhhc093bihJTlRSSU5TSUNTLCBpbnRyaW5zaWNSZWFsTmFtZSkpIHtcblx0XHRcdHZhbHVlID0gSU5UUklOU0lDU1tpbnRyaW5zaWNSZWFsTmFtZV07XG5cdFx0fSBlbHNlIGlmICh2YWx1ZSAhPSBudWxsKSB7XG5cdFx0XHRpZiAoIShwYXJ0IGluIHZhbHVlKSkge1xuXHRcdFx0XHRpZiAoIWFsbG93TWlzc2luZykge1xuXHRcdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdiYXNlIGludHJpbnNpYyBmb3IgJyArIG5hbWUgKyAnIGV4aXN0cywgYnV0IHRoZSBwcm9wZXJ0eSBpcyBub3QgYXZhaWxhYmxlLicpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiB2b2lkIHVuZGVmaW5lZDtcblx0XHRcdH1cblx0XHRcdGlmICgkZ09QRCAmJiAoaSArIDEpID49IHBhcnRzLmxlbmd0aCkge1xuXHRcdFx0XHR2YXIgZGVzYyA9ICRnT1BEKHZhbHVlLCBwYXJ0KTtcblx0XHRcdFx0aXNPd24gPSAhIWRlc2M7XG5cblx0XHRcdFx0Ly8gQnkgY29udmVudGlvbiwgd2hlbiBhIGRhdGEgcHJvcGVydHkgaXMgY29udmVydGVkIHRvIGFuIGFjY2Vzc29yXG5cdFx0XHRcdC8vIHByb3BlcnR5IHRvIGVtdWxhdGUgYSBkYXRhIHByb3BlcnR5IHRoYXQgZG9lcyBub3Qgc3VmZmVyIGZyb21cblx0XHRcdFx0Ly8gdGhlIG92ZXJyaWRlIG1pc3Rha2UsIHRoYXQgYWNjZXNzb3IncyBnZXR0ZXIgaXMgbWFya2VkIHdpdGhcblx0XHRcdFx0Ly8gYW4gYG9yaWdpbmFsVmFsdWVgIHByb3BlcnR5LiBIZXJlLCB3aGVuIHdlIGRldGVjdCB0aGlzLCB3ZVxuXHRcdFx0XHQvLyB1cGhvbGQgdGhlIGlsbHVzaW9uIGJ5IHByZXRlbmRpbmcgdG8gc2VlIHRoYXQgb3JpZ2luYWwgZGF0YVxuXHRcdFx0XHQvLyBwcm9wZXJ0eSwgaS5lLiwgcmV0dXJuaW5nIHRoZSB2YWx1ZSByYXRoZXIgdGhhbiB0aGUgZ2V0dGVyXG5cdFx0XHRcdC8vIGl0c2VsZi5cblx0XHRcdFx0aWYgKGlzT3duICYmICdnZXQnIGluIGRlc2MgJiYgISgnb3JpZ2luYWxWYWx1ZScgaW4gZGVzYy5nZXQpKSB7XG5cdFx0XHRcdFx0dmFsdWUgPSBkZXNjLmdldDtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR2YWx1ZSA9IHZhbHVlW3BhcnRdO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpc093biA9IGhhc093bih2YWx1ZSwgcGFydCk7XG5cdFx0XHRcdHZhbHVlID0gdmFsdWVbcGFydF07XG5cdFx0XHR9XG5cblx0XHRcdGlmIChpc093biAmJiAhc2tpcEZ1cnRoZXJDYWNoaW5nKSB7XG5cdFx0XHRcdElOVFJJTlNJQ1NbaW50cmluc2ljUmVhbE5hbWVdID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB2YWx1ZTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgJGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnZXMtZGVmaW5lLXByb3BlcnR5Jyk7XG5cbnZhciAkU3ludGF4RXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvc3ludGF4Jyk7XG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG5cbnZhciBnb3BkID0gcmVxdWlyZSgnZ29wZCcpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBkZWZpbmVEYXRhUHJvcGVydHkoXG5cdG9iaixcblx0cHJvcGVydHksXG5cdHZhbHVlXG4pIHtcblx0aWYgKCFvYmogfHwgKHR5cGVvZiBvYmogIT09ICdvYmplY3QnICYmIHR5cGVvZiBvYmogIT09ICdmdW5jdGlvbicpKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2BvYmpgIG11c3QgYmUgYW4gb2JqZWN0IG9yIGEgZnVuY3Rpb25gJyk7XG5cdH1cblx0aWYgKHR5cGVvZiBwcm9wZXJ0eSAhPT0gJ3N0cmluZycgJiYgdHlwZW9mIHByb3BlcnR5ICE9PSAnc3ltYm9sJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgcHJvcGVydHlgIG11c3QgYmUgYSBzdHJpbmcgb3IgYSBzeW1ib2xgJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiAzICYmIHR5cGVvZiBhcmd1bWVudHNbM10gIT09ICdib29sZWFuJyAmJiBhcmd1bWVudHNbM10gIT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYG5vbkVudW1lcmFibGVgLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIGJvb2xlYW4gb3IgbnVsbCcpO1xuXHR9XG5cdGlmIChhcmd1bWVudHMubGVuZ3RoID4gNCAmJiB0eXBlb2YgYXJndW1lbnRzWzRdICE9PSAnYm9vbGVhbicgJiYgYXJndW1lbnRzWzRdICE9PSBudWxsKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2Bub25Xcml0YWJsZWAsIGlmIHByb3ZpZGVkLCBtdXN0IGJlIGEgYm9vbGVhbiBvciBudWxsJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiA1ICYmIHR5cGVvZiBhcmd1bWVudHNbNV0gIT09ICdib29sZWFuJyAmJiBhcmd1bWVudHNbNV0gIT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYG5vbkNvbmZpZ3VyYWJsZWAsIGlmIHByb3ZpZGVkLCBtdXN0IGJlIGEgYm9vbGVhbiBvciBudWxsJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiA2ICYmIHR5cGVvZiBhcmd1bWVudHNbNl0gIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgbG9vc2VgLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIGJvb2xlYW4nKTtcblx0fVxuXG5cdHZhciBub25FbnVtZXJhYmxlID0gYXJndW1lbnRzLmxlbmd0aCA+IDMgPyBhcmd1bWVudHNbM10gOiBudWxsO1xuXHR2YXIgbm9uV3JpdGFibGUgPSBhcmd1bWVudHMubGVuZ3RoID4gNCA/IGFyZ3VtZW50c1s0XSA6IG51bGw7XG5cdHZhciBub25Db25maWd1cmFibGUgPSBhcmd1bWVudHMubGVuZ3RoID4gNSA/IGFyZ3VtZW50c1s1XSA6IG51bGw7XG5cdHZhciBsb29zZSA9IGFyZ3VtZW50cy5sZW5ndGggPiA2ID8gYXJndW1lbnRzWzZdIDogZmFsc2U7XG5cblx0LyogQHR5cGUge2ZhbHNlIHwgVHlwZWRQcm9wZXJ0eURlc2NyaXB0b3I8dW5rbm93bj59ICovXG5cdHZhciBkZXNjID0gISFnb3BkICYmIGdvcGQob2JqLCBwcm9wZXJ0eSk7XG5cblx0aWYgKCRkZWZpbmVQcm9wZXJ0eSkge1xuXHRcdCRkZWZpbmVQcm9wZXJ0eShvYmosIHByb3BlcnR5LCB7XG5cdFx0XHRjb25maWd1cmFibGU6IG5vbkNvbmZpZ3VyYWJsZSA9PT0gbnVsbCAmJiBkZXNjID8gZGVzYy5jb25maWd1cmFibGUgOiAhbm9uQ29uZmlndXJhYmxlLFxuXHRcdFx0ZW51bWVyYWJsZTogbm9uRW51bWVyYWJsZSA9PT0gbnVsbCAmJiBkZXNjID8gZGVzYy5lbnVtZXJhYmxlIDogIW5vbkVudW1lcmFibGUsXG5cdFx0XHR2YWx1ZTogdmFsdWUsXG5cdFx0XHR3cml0YWJsZTogbm9uV3JpdGFibGUgPT09IG51bGwgJiYgZGVzYyA/IGRlc2Mud3JpdGFibGUgOiAhbm9uV3JpdGFibGVcblx0XHR9KTtcblx0fSBlbHNlIGlmIChsb29zZSB8fCAoIW5vbkVudW1lcmFibGUgJiYgIW5vbldyaXRhYmxlICYmICFub25Db25maWd1cmFibGUpKSB7XG5cdFx0Ly8gbXVzdCBmYWxsIGJhY2sgdG8gW1tTZXRdXSwgYW5kIHdhcyBub3QgZXhwbGljaXRseSBhc2tlZCB0byBtYWtlIG5vbi1lbnVtZXJhYmxlLCBub24td3JpdGFibGUsIG9yIG5vbi1jb25maWd1cmFibGVcblx0XHRvYmpbcHJvcGVydHldID0gdmFsdWU7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcGFyYW0tcmVhc3NpZ25cblx0fSBlbHNlIHtcblx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdUaGlzIGVudmlyb25tZW50IGRvZXMgbm90IHN1cHBvcnQgZGVmaW5pbmcgYSBwcm9wZXJ0eSBhcyBub24tY29uZmlndXJhYmxlLCBub24td3JpdGFibGUsIG9yIG5vbi1lbnVtZXJhYmxlLicpO1xuXHR9XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyICRkZWZpbmVQcm9wZXJ0eSA9IHJlcXVpcmUoJ2VzLWRlZmluZS1wcm9wZXJ0eScpO1xuXG52YXIgaGFzUHJvcGVydHlEZXNjcmlwdG9ycyA9IGZ1bmN0aW9uIGhhc1Byb3BlcnR5RGVzY3JpcHRvcnMoKSB7XG5cdHJldHVybiAhISRkZWZpbmVQcm9wZXJ0eTtcbn07XG5cbmhhc1Byb3BlcnR5RGVzY3JpcHRvcnMuaGFzQXJyYXlMZW5ndGhEZWZpbmVCdWcgPSBmdW5jdGlvbiBoYXNBcnJheUxlbmd0aERlZmluZUJ1ZygpIHtcblx0Ly8gbm9kZSB2MC42IGhhcyBhIGJ1ZyB3aGVyZSBhcnJheSBsZW5ndGhzIGNhbiBiZSBTZXQgYnV0IG5vdCBEZWZpbmVkXG5cdGlmICghJGRlZmluZVByb3BlcnR5KSB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblx0dHJ5IHtcblx0XHRyZXR1cm4gJGRlZmluZVByb3BlcnR5KFtdLCAnbGVuZ3RoJywgeyB2YWx1ZTogMSB9KS5sZW5ndGggIT09IDE7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQvLyBJbiBGaXJlZm94IDQtMjIsIGRlZmluaW5nIGxlbmd0aCBvbiBhbiBhcnJheSB0aHJvd3MgYW4gZXhjZXB0aW9uLlxuXHRcdHJldHVybiB0cnVlO1xuXHR9XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGhhc1Byb3BlcnR5RGVzY3JpcHRvcnM7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xudmFyIGRlZmluZSA9IHJlcXVpcmUoJ2RlZmluZS1kYXRhLXByb3BlcnR5Jyk7XG52YXIgaGFzRGVzY3JpcHRvcnMgPSByZXF1aXJlKCdoYXMtcHJvcGVydHktZGVzY3JpcHRvcnMnKSgpO1xudmFyIGdPUEQgPSByZXF1aXJlKCdnb3BkJyk7XG5cbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkZmxvb3IgPSBHZXRJbnRyaW5zaWMoJyVNYXRoLmZsb29yJScpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBzZXRGdW5jdGlvbkxlbmd0aChmbiwgbGVuZ3RoKSB7XG5cdGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYGZuYCBpcyBub3QgYSBmdW5jdGlvbicpO1xuXHR9XG5cdGlmICh0eXBlb2YgbGVuZ3RoICE9PSAnbnVtYmVyJyB8fCBsZW5ndGggPCAwIHx8IGxlbmd0aCA+IDB4RkZGRkZGRkYgfHwgJGZsb29yKGxlbmd0aCkgIT09IGxlbmd0aCkge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgbGVuZ3RoYCBtdXN0IGJlIGEgcG9zaXRpdmUgMzItYml0IGludGVnZXInKTtcblx0fVxuXG5cdHZhciBsb29zZSA9IGFyZ3VtZW50cy5sZW5ndGggPiAyICYmICEhYXJndW1lbnRzWzJdO1xuXG5cdHZhciBmdW5jdGlvbkxlbmd0aElzQ29uZmlndXJhYmxlID0gdHJ1ZTtcblx0dmFyIGZ1bmN0aW9uTGVuZ3RoSXNXcml0YWJsZSA9IHRydWU7XG5cdGlmICgnbGVuZ3RoJyBpbiBmbiAmJiBnT1BEKSB7XG5cdFx0dmFyIGRlc2MgPSBnT1BEKGZuLCAnbGVuZ3RoJyk7XG5cdFx0aWYgKGRlc2MgJiYgIWRlc2MuY29uZmlndXJhYmxlKSB7XG5cdFx0XHRmdW5jdGlvbkxlbmd0aElzQ29uZmlndXJhYmxlID0gZmFsc2U7XG5cdFx0fVxuXHRcdGlmIChkZXNjICYmICFkZXNjLndyaXRhYmxlKSB7XG5cdFx0XHRmdW5jdGlvbkxlbmd0aElzV3JpdGFibGUgPSBmYWxzZTtcblx0XHR9XG5cdH1cblxuXHRpZiAoZnVuY3Rpb25MZW5ndGhJc0NvbmZpZ3VyYWJsZSB8fCBmdW5jdGlvbkxlbmd0aElzV3JpdGFibGUgfHwgIWxvb3NlKSB7XG5cdFx0aWYgKGhhc0Rlc2NyaXB0b3JzKSB7XG5cdFx0XHRkZWZpbmUoLyoqIEB0eXBlIHtQYXJhbWV0ZXJzPGRlZmluZT5bMF19ICovIChmbiksICdsZW5ndGgnLCBsZW5ndGgsIHRydWUsIHRydWUpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRkZWZpbmUoLyoqIEB0eXBlIHtQYXJhbWV0ZXJzPGRlZmluZT5bMF19ICovIChmbiksICdsZW5ndGgnLCBsZW5ndGgpO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gZm47XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGJpbmQgPSByZXF1aXJlKCdmdW5jdGlvbi1iaW5kJyk7XG52YXIgJGFwcGx5ID0gcmVxdWlyZSgnLi9mdW5jdGlvbkFwcGx5Jyk7XG52YXIgYWN0dWFsQXBwbHkgPSByZXF1aXJlKCcuL2FjdHVhbEFwcGx5Jyk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2FwcGx5QmluZCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBhcHBseUJpbmQoKSB7XG5cdHJldHVybiBhY3R1YWxBcHBseShiaW5kLCAkYXBwbHksIGFyZ3VtZW50cyk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHNldEZ1bmN0aW9uTGVuZ3RoID0gcmVxdWlyZSgnc2V0LWZ1bmN0aW9uLWxlbmd0aCcpO1xuXG52YXIgJGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnZXMtZGVmaW5lLXByb3BlcnR5Jyk7XG5cbnZhciBjYWxsQmluZEJhc2ljID0gcmVxdWlyZSgnY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMnKTtcbnZhciBhcHBseUJpbmQgPSByZXF1aXJlKCdjYWxsLWJpbmQtYXBwbHktaGVscGVycy9hcHBseUJpbmQnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBjYWxsQmluZChvcmlnaW5hbEZ1bmN0aW9uKSB7XG5cdHZhciBmdW5jID0gY2FsbEJpbmRCYXNpYyhhcmd1bWVudHMpO1xuXHR2YXIgYWRqdXN0ZWRMZW5ndGggPSBvcmlnaW5hbEZ1bmN0aW9uLmxlbmd0aCAtIChhcmd1bWVudHMubGVuZ3RoIC0gMSk7XG5cdHJldHVybiBzZXRGdW5jdGlvbkxlbmd0aChcblx0XHRmdW5jLFxuXHRcdDEgKyAoYWRqdXN0ZWRMZW5ndGggPiAwID8gYWRqdXN0ZWRMZW5ndGggOiAwKSxcblx0XHR0cnVlXG5cdCk7XG59O1xuXG5pZiAoJGRlZmluZVByb3BlcnR5KSB7XG5cdCRkZWZpbmVQcm9wZXJ0eShtb2R1bGUuZXhwb3J0cywgJ2FwcGx5JywgeyB2YWx1ZTogYXBwbHlCaW5kIH0pO1xufSBlbHNlIHtcblx0bW9kdWxlLmV4cG9ydHMuYXBwbHkgPSBhcHBseUJpbmQ7XG59XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xuXG52YXIgY2FsbEJpbmQgPSByZXF1aXJlKCdjYWxsLWJpbmQnKTtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVuc1xudmFyICRpbmRleE9mID0gY2FsbEJpbmQoLyoqIEB0eXBlIHt0eXBlb2YgU3RyaW5nLnByb3RvdHlwZS5pbmRleE9mfSAqLyAoR2V0SW50cmluc2ljKCdTdHJpbmcucHJvdG90eXBlLmluZGV4T2YnKSkpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBjYWxsQm91bmRJbnRyaW5zaWMobmFtZSwgYWxsb3dNaXNzaW5nKSB7XG5cdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0dmFyIGludHJpbnNpYyA9IC8qKiBAdHlwZSB7UGFyYW1ldGVyczx0eXBlb2YgY2FsbEJpbmQ+WzBdfSAqLyAoR2V0SW50cmluc2ljKG5hbWUsICEhYWxsb3dNaXNzaW5nKSk7XG5cdGlmICh0eXBlb2YgaW50cmluc2ljID09PSAnZnVuY3Rpb24nICYmICRpbmRleE9mKG5hbWUsICcucHJvdG90eXBlLicpID4gLTEpIHtcblx0XHRyZXR1cm4gY2FsbEJpbmQoaW50cmluc2ljKTtcblx0fVxuXHRyZXR1cm4gaW50cmluc2ljO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG52YXIgY2FsbEJvdW5kID0gcmVxdWlyZSgnY2FsbC1ib3VuZCcpO1xudmFyIGluc3BlY3QgPSByZXF1aXJlKCdvYmplY3QtaW5zcGVjdCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJE1hcCA9IEdldEludHJpbnNpYygnJU1hcCUnLCB0cnVlKTtcblxuLyoqIEB0eXBlIHs8SywgVj4odGhpc0FyZzogTWFwPEssIFY+LCBrZXk6IEspID0+IFZ9ICovXG52YXIgJG1hcEdldCA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5nZXQnLCB0cnVlKTtcbi8qKiBAdHlwZSB7PEssIFY+KHRoaXNBcmc6IE1hcDxLLCBWPiwga2V5OiBLLCB2YWx1ZTogVikgPT4gdm9pZH0gKi9cbnZhciAkbWFwU2V0ID0gY2FsbEJvdW5kKCdNYXAucHJvdG90eXBlLnNldCcsIHRydWUpO1xuLyoqIEB0eXBlIHs8SywgVj4odGhpc0FyZzogTWFwPEssIFY+LCBrZXk6IEspID0+IGJvb2xlYW59ICovXG52YXIgJG1hcEhhcyA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5oYXMnLCB0cnVlKTtcbi8qKiBAdHlwZSB7PEssIFY+KHRoaXNBcmc6IE1hcDxLLCBWPiwga2V5OiBLKSA9PiBib29sZWFufSAqL1xudmFyICRtYXBEZWxldGUgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuZGVsZXRlJywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLLCBWPih0aGlzQXJnOiBNYXA8SywgVj4pID0+IG51bWJlcn0gKi9cbnZhciAkbWFwU2l6ZSA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5zaXplJywgdHJ1ZSk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9ICEhJE1hcCAmJiAvKiogQHR5cGUge0V4Y2x1ZGU8aW1wb3J0KCcuJyksIGZhbHNlPn0gKi8gZnVuY3Rpb24gZ2V0U2lkZUNoYW5uZWxNYXAoKSB7XG5cdC8qKiBAdHlwZWRlZiB7UmV0dXJuVHlwZTx0eXBlb2YgZ2V0U2lkZUNoYW5uZWxNYXA+fSBDaGFubmVsICovXG5cdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydnZXQnXT5bMF19IEsgKi9cblx0LyoqIEB0eXBlZGVmIHtQYXJhbWV0ZXJzPENoYW5uZWxbJ3NldCddPlsxXX0gViAqL1xuXG5cdC8qKiBAdHlwZSB7TWFwPEssIFY+IHwgdW5kZWZpbmVkfSAqLyB2YXIgJG07XG5cblx0LyoqIEB0eXBlIHtDaGFubmVsfSAqL1xuXHR2YXIgY2hhbm5lbCA9IHtcblx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICghY2hhbm5lbC5oYXMoa2V5KSkge1xuXHRcdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignU2lkZSBjaGFubmVsIGRvZXMgbm90IGNvbnRhaW4gJyArIGluc3BlY3Qoa2V5KSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHQnZGVsZXRlJzogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0aWYgKCRtKSB7XG5cdFx0XHRcdHZhciByZXN1bHQgPSAkbWFwRGVsZXRlKCRtLCBrZXkpO1xuXHRcdFx0XHRpZiAoJG1hcFNpemUoJG0pID09PSAwKSB7XG5cdFx0XHRcdFx0JG0gPSB2b2lkIHVuZGVmaW5lZDtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH0sXG5cdFx0Z2V0OiBmdW5jdGlvbiAoa2V5KSB7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgY29uc2lzdGVudC1yZXR1cm5cblx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRyZXR1cm4gJG1hcEdldCgkbSwga2V5KTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdGhhczogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0aWYgKCRtKSB7XG5cdFx0XHRcdHJldHVybiAkbWFwSGFzKCRtLCBrZXkpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH0sXG5cdFx0c2V0OiBmdW5jdGlvbiAoa2V5LCB2YWx1ZSkge1xuXHRcdFx0aWYgKCEkbSkge1xuXHRcdFx0XHQvLyBAdHMtZXhwZWN0LWVycm9yIFRTIGNhbid0IGhhbmRsZSBuYXJyb3dpbmcgYSB2YXJpYWJsZSBpbnNpZGUgYSBjbG9zdXJlXG5cdFx0XHRcdCRtID0gbmV3ICRNYXAoKTtcblx0XHRcdH1cblx0XHRcdCRtYXBTZXQoJG0sIGtleSwgdmFsdWUpO1xuXHRcdH1cblx0fTtcblxuXHQvLyBAdHMtZXhwZWN0LWVycm9yIFRPRE86IGZpZ3VyZSBvdXQgd2h5IFRTIGlzIGVycm9yaW5nIGhlcmVcblx0cmV0dXJuIGNoYW5uZWw7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIEdldEludHJpbnNpYyA9IHJlcXVpcmUoJ2dldC1pbnRyaW5zaWMnKTtcbnZhciBjYWxsQm91bmQgPSByZXF1aXJlKCdjYWxsLWJvdW5kJyk7XG52YXIgaW5zcGVjdCA9IHJlcXVpcmUoJ29iamVjdC1pbnNwZWN0Jyk7XG52YXIgZ2V0U2lkZUNoYW5uZWxNYXAgPSByZXF1aXJlKCdzaWRlLWNoYW5uZWwtbWFwJyk7XG5cbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkV2Vha01hcCA9IEdldEludHJpbnNpYygnJVdlYWtNYXAlJywgdHJ1ZSk7XG5cbi8qKiBAdHlwZSB7PEsgZXh0ZW5kcyBvYmplY3QsIFY+KHRoaXNBcmc6IFdlYWtNYXA8SywgVj4sIGtleTogSykgPT4gVn0gKi9cbnZhciAkd2Vha01hcEdldCA9IGNhbGxCb3VuZCgnV2Vha01hcC5wcm90b3R5cGUuZ2V0JywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLIGV4dGVuZHMgb2JqZWN0LCBWPih0aGlzQXJnOiBXZWFrTWFwPEssIFY+LCBrZXk6IEssIHZhbHVlOiBWKSA9PiB2b2lkfSAqL1xudmFyICR3ZWFrTWFwU2V0ID0gY2FsbEJvdW5kKCdXZWFrTWFwLnByb3RvdHlwZS5zZXQnLCB0cnVlKTtcbi8qKiBAdHlwZSB7PEsgZXh0ZW5kcyBvYmplY3QsIFY+KHRoaXNBcmc6IFdlYWtNYXA8SywgVj4sIGtleTogSykgPT4gYm9vbGVhbn0gKi9cbnZhciAkd2Vha01hcEhhcyA9IGNhbGxCb3VuZCgnV2Vha01hcC5wcm90b3R5cGUuaGFzJywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLIGV4dGVuZHMgb2JqZWN0LCBWPih0aGlzQXJnOiBXZWFrTWFwPEssIFY+LCBrZXk6IEspID0+IGJvb2xlYW59ICovXG52YXIgJHdlYWtNYXBEZWxldGUgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLmRlbGV0ZScsIHRydWUpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSAkV2Vha01hcFxuXHQ/IC8qKiBAdHlwZSB7RXhjbHVkZTxpbXBvcnQoJy4nKSwgZmFsc2U+fSAqLyBmdW5jdGlvbiBnZXRTaWRlQ2hhbm5lbFdlYWtNYXAoKSB7XG5cdFx0LyoqIEB0eXBlZGVmIHtSZXR1cm5UeXBlPHR5cGVvZiBnZXRTaWRlQ2hhbm5lbFdlYWtNYXA+fSBDaGFubmVsICovXG5cdFx0LyoqIEB0eXBlZGVmIHtQYXJhbWV0ZXJzPENoYW5uZWxbJ2dldCddPlswXX0gSyAqL1xuXHRcdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydzZXQnXT5bMV19IFYgKi9cblxuXHRcdC8qKiBAdHlwZSB7V2Vha01hcDxLICYgb2JqZWN0LCBWPiB8IHVuZGVmaW5lZH0gKi8gdmFyICR3bTtcblx0XHQvKiogQHR5cGUge0NoYW5uZWwgfCB1bmRlZmluZWR9ICovIHZhciAkbTtcblxuXHRcdC8qKiBAdHlwZSB7Q2hhbm5lbH0gKi9cblx0XHR2YXIgY2hhbm5lbCA9IHtcblx0XHRcdGFzc2VydDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0XHRpZiAoIWNoYW5uZWwuaGFzKGtleSkpIHtcblx0XHRcdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignU2lkZSBjaGFubmVsIGRvZXMgbm90IGNvbnRhaW4gJyArIGluc3BlY3Qoa2V5KSk7XG5cdFx0XHRcdH1cblx0XHRcdH0sXG5cdFx0XHQnZGVsZXRlJzogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0XHRpZiAoJFdlYWtNYXAgJiYga2V5ICYmICh0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyB8fCB0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSkge1xuXHRcdFx0XHRcdGlmICgkd20pIHtcblx0XHRcdFx0XHRcdHJldHVybiAkd2Vha01hcERlbGV0ZSgkd20sIGtleSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGVsc2UgaWYgKGdldFNpZGVDaGFubmVsTWFwKSB7XG5cdFx0XHRcdFx0aWYgKCRtKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJG1bJ2RlbGV0ZSddKGtleSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdH0sXG5cdFx0XHRnZXQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0XHRpZiAoJHdtKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJHdlYWtNYXBHZXQoJHdtLCBrZXkpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gJG0gJiYgJG0uZ2V0KGtleSk7XG5cdFx0XHR9LFxuXHRcdFx0aGFzOiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRcdGlmICgkV2Vha01hcCAmJiBrZXkgJiYgKHR5cGVvZiBrZXkgPT09ICdvYmplY3QnIHx8IHR5cGVvZiBrZXkgPT09ICdmdW5jdGlvbicpKSB7XG5cdFx0XHRcdFx0aWYgKCR3bSkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICR3ZWFrTWFwSGFzKCR3bSwga2V5KTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuICEhJG0gJiYgJG0uaGFzKGtleSk7XG5cdFx0XHR9LFxuXHRcdFx0c2V0OiBmdW5jdGlvbiAoa2V5LCB2YWx1ZSkge1xuXHRcdFx0XHRpZiAoJFdlYWtNYXAgJiYga2V5ICYmICh0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyB8fCB0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSkge1xuXHRcdFx0XHRcdGlmICghJHdtKSB7XG5cdFx0XHRcdFx0XHQkd20gPSBuZXcgJFdlYWtNYXAoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0JHdlYWtNYXBTZXQoJHdtLCBrZXksIHZhbHVlKTtcblx0XHRcdFx0fSBlbHNlIGlmIChnZXRTaWRlQ2hhbm5lbE1hcCkge1xuXHRcdFx0XHRcdGlmICghJG0pIHtcblx0XHRcdFx0XHRcdCRtID0gZ2V0U2lkZUNoYW5uZWxNYXAoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVuc1xuXHRcdFx0XHRcdC8qKiBAdHlwZSB7Tm9uTnVsbGFibGU8dHlwZW9mICRtPn0gKi8gKCRtKS5zZXQoa2V5LCB2YWx1ZSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9O1xuXG5cdFx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUT0RPOiBmaWd1cmUgb3V0IHdoeSB0aGlzIGlzIGVycm9yaW5nXG5cdFx0cmV0dXJuIGNoYW5uZWw7XG5cdH1cblx0OiBnZXRTaWRlQ2hhbm5lbE1hcDtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciBpbnNwZWN0ID0gcmVxdWlyZSgnb2JqZWN0LWluc3BlY3QnKTtcbnZhciBnZXRTaWRlQ2hhbm5lbExpc3QgPSByZXF1aXJlKCdzaWRlLWNoYW5uZWwtbGlzdCcpO1xudmFyIGdldFNpZGVDaGFubmVsTWFwID0gcmVxdWlyZSgnc2lkZS1jaGFubmVsLW1hcCcpO1xudmFyIGdldFNpZGVDaGFubmVsV2Vha01hcCA9IHJlcXVpcmUoJ3NpZGUtY2hhbm5lbC13ZWFrbWFwJyk7XG5cbnZhciBtYWtlQ2hhbm5lbCA9IGdldFNpZGVDaGFubmVsV2Vha01hcCB8fCBnZXRTaWRlQ2hhbm5lbE1hcCB8fCBnZXRTaWRlQ2hhbm5lbExpc3Q7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGdldFNpZGVDaGFubmVsKCkge1xuXHQvKiogQHR5cGVkZWYge1JldHVyblR5cGU8dHlwZW9mIGdldFNpZGVDaGFubmVsPn0gQ2hhbm5lbCAqL1xuXG5cdC8qKiBAdHlwZSB7Q2hhbm5lbCB8IHVuZGVmaW5lZH0gKi8gdmFyICRjaGFubmVsRGF0YTtcblxuXHQvKiogQHR5cGUge0NoYW5uZWx9ICovXG5cdHZhciBjaGFubmVsID0ge1xuXHRcdGFzc2VydDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0aWYgKCFjaGFubmVsLmhhcyhrZXkpKSB7XG5cdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdTaWRlIGNoYW5uZWwgZG9lcyBub3QgY29udGFpbiAnICsgaW5zcGVjdChrZXkpKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdCdkZWxldGUnOiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRyZXR1cm4gISEkY2hhbm5lbERhdGEgJiYgJGNoYW5uZWxEYXRhWydkZWxldGUnXShrZXkpO1xuXHRcdH0sXG5cdFx0Z2V0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRyZXR1cm4gJGNoYW5uZWxEYXRhICYmICRjaGFubmVsRGF0YS5nZXQoa2V5KTtcblx0XHR9LFxuXHRcdGhhczogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuICEhJGNoYW5uZWxEYXRhICYmICRjaGFubmVsRGF0YS5oYXMoa2V5KTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdGlmICghJGNoYW5uZWxEYXRhKSB7XG5cdFx0XHRcdCRjaGFubmVsRGF0YSA9IG1ha2VDaGFubmVsKCk7XG5cdFx0XHR9XG5cblx0XHRcdCRjaGFubmVsRGF0YS5zZXQoa2V5LCB2YWx1ZSk7XG5cdFx0fVxuXHR9O1xuXHQvLyBAdHMtZXhwZWN0LWVycm9yIFRPRE86IGZpZ3VyZSBvdXQgd2h5IHRoaXMgaXMgZXJyb3Jpbmdcblx0cmV0dXJuIGNoYW5uZWw7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHJlcGxhY2UgPSBTdHJpbmcucHJvdG90eXBlLnJlcGxhY2U7XG52YXIgcGVyY2VudFR3ZW50aWVzID0gLyUyMC9nO1xuXG52YXIgRm9ybWF0ID0ge1xuICAgIFJGQzE3Mzg6ICdSRkMxNzM4JyxcbiAgICBSRkMzOTg2OiAnUkZDMzk4Nidcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICAgICdkZWZhdWx0JzogRm9ybWF0LlJGQzM5ODYsXG4gICAgZm9ybWF0dGVyczoge1xuICAgICAgICBSRkMxNzM4OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICAgIHJldHVybiByZXBsYWNlLmNhbGwodmFsdWUsIHBlcmNlbnRUd2VudGllcywgJysnKTtcbiAgICAgICAgfSxcbiAgICAgICAgUkZDMzk4NjogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICByZXR1cm4gU3RyaW5nKHZhbHVlKTtcbiAgICAgICAgfVxuICAgIH0sXG4gICAgUkZDMTczODogRm9ybWF0LlJGQzE3MzgsXG4gICAgUkZDMzk4NjogRm9ybWF0LlJGQzM5ODZcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgZm9ybWF0cyA9IHJlcXVpcmUoJy4vZm9ybWF0cycpO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBpc0FycmF5ID0gQXJyYXkuaXNBcnJheTtcblxudmFyIGhleFRhYmxlID0gKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgYXJyYXkgPSBbXTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IDI1NjsgKytpKSB7XG4gICAgICAgIGFycmF5LnB1c2goJyUnICsgKChpIDwgMTYgPyAnMCcgOiAnJykgKyBpLnRvU3RyaW5nKDE2KSkudG9VcHBlckNhc2UoKSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGFycmF5O1xufSgpKTtcblxudmFyIGNvbXBhY3RRdWV1ZSA9IGZ1bmN0aW9uIGNvbXBhY3RRdWV1ZShxdWV1ZSkge1xuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAxKSB7XG4gICAgICAgIHZhciBpdGVtID0gcXVldWUucG9wKCk7XG4gICAgICAgIHZhciBvYmogPSBpdGVtLm9ialtpdGVtLnByb3BdO1xuXG4gICAgICAgIGlmIChpc0FycmF5KG9iaikpIHtcbiAgICAgICAgICAgIHZhciBjb21wYWN0ZWQgPSBbXTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBvYmoubGVuZ3RoOyArK2opIHtcbiAgICAgICAgICAgICAgICBpZiAodHlwZW9mIG9ialtqXSAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICAgICAgY29tcGFjdGVkLnB1c2gob2JqW2pdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGl0ZW0ub2JqW2l0ZW0ucHJvcF0gPSBjb21wYWN0ZWQ7XG4gICAgICAgIH1cbiAgICB9XG59O1xuXG52YXIgYXJyYXlUb09iamVjdCA9IGZ1bmN0aW9uIGFycmF5VG9PYmplY3Qoc291cmNlLCBvcHRpb25zKSB7XG4gICAgdmFyIG9iaiA9IG9wdGlvbnMgJiYgb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzb3VyY2UubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBzb3VyY2VbaV0gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBvYmpbaV0gPSBzb3VyY2VbaV07XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gb2JqO1xufTtcblxudmFyIG1lcmdlID0gZnVuY3Rpb24gbWVyZ2UodGFyZ2V0LCBzb3VyY2UsIG9wdGlvbnMpIHtcbiAgICAvKiBlc2xpbnQgbm8tcGFyYW0tcmVhc3NpZ246IDAgKi9cbiAgICBpZiAoIXNvdXJjZSkge1xuICAgICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygc291cmNlICE9PSAnb2JqZWN0Jykge1xuICAgICAgICBpZiAoaXNBcnJheSh0YXJnZXQpKSB7XG4gICAgICAgICAgICB0YXJnZXQucHVzaChzb3VyY2UpO1xuICAgICAgICB9IGVsc2UgaWYgKHRhcmdldCAmJiB0eXBlb2YgdGFyZ2V0ID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgaWYgKChvcHRpb25zICYmIChvcHRpb25zLnBsYWluT2JqZWN0cyB8fCBvcHRpb25zLmFsbG93UHJvdG90eXBlcykpIHx8ICFoYXMuY2FsbChPYmplY3QucHJvdG90eXBlLCBzb3VyY2UpKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0W3NvdXJjZV0gPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIFt0YXJnZXQsIHNvdXJjZV07XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cblxuICAgIGlmICghdGFyZ2V0IHx8IHR5cGVvZiB0YXJnZXQgIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBbdGFyZ2V0XS5jb25jYXQoc291cmNlKTtcbiAgICB9XG5cbiAgICB2YXIgbWVyZ2VUYXJnZXQgPSB0YXJnZXQ7XG4gICAgaWYgKGlzQXJyYXkodGFyZ2V0KSAmJiAhaXNBcnJheShzb3VyY2UpKSB7XG4gICAgICAgIG1lcmdlVGFyZ2V0ID0gYXJyYXlUb09iamVjdCh0YXJnZXQsIG9wdGlvbnMpO1xuICAgIH1cblxuICAgIGlmIChpc0FycmF5KHRhcmdldCkgJiYgaXNBcnJheShzb3VyY2UpKSB7XG4gICAgICAgIHNvdXJjZS5mb3JFYWNoKGZ1bmN0aW9uIChpdGVtLCBpKSB7XG4gICAgICAgICAgICBpZiAoaGFzLmNhbGwodGFyZ2V0LCBpKSkge1xuICAgICAgICAgICAgICAgIHZhciB0YXJnZXRJdGVtID0gdGFyZ2V0W2ldO1xuICAgICAgICAgICAgICAgIGlmICh0YXJnZXRJdGVtICYmIHR5cGVvZiB0YXJnZXRJdGVtID09PSAnb2JqZWN0JyAmJiBpdGVtICYmIHR5cGVvZiBpdGVtID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRbaV0gPSBtZXJnZSh0YXJnZXRJdGVtLCBpdGVtLCBvcHRpb25zKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXQucHVzaChpdGVtKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRhcmdldFtpXSA9IGl0ZW07XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cblxuICAgIHJldHVybiBPYmplY3Qua2V5cyhzb3VyY2UpLnJlZHVjZShmdW5jdGlvbiAoYWNjLCBrZXkpIHtcbiAgICAgICAgdmFyIHZhbHVlID0gc291cmNlW2tleV07XG5cbiAgICAgICAgaWYgKGhhcy5jYWxsKGFjYywga2V5KSkge1xuICAgICAgICAgICAgYWNjW2tleV0gPSBtZXJnZShhY2Nba2V5XSwgdmFsdWUsIG9wdGlvbnMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYWNjW2tleV0gPSB2YWx1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gYWNjO1xuICAgIH0sIG1lcmdlVGFyZ2V0KTtcbn07XG5cbnZhciBhc3NpZ24gPSBmdW5jdGlvbiBhc3NpZ25TaW5nbGVTb3VyY2UodGFyZ2V0LCBzb3VyY2UpIHtcbiAgICByZXR1cm4gT2JqZWN0LmtleXMoc291cmNlKS5yZWR1Y2UoZnVuY3Rpb24gKGFjYywga2V5KSB7XG4gICAgICAgIGFjY1trZXldID0gc291cmNlW2tleV07XG4gICAgICAgIHJldHVybiBhY2M7XG4gICAgfSwgdGFyZ2V0KTtcbn07XG5cbnZhciBkZWNvZGUgPSBmdW5jdGlvbiAoc3RyLCBkZWNvZGVyLCBjaGFyc2V0KSB7XG4gICAgdmFyIHN0cldpdGhvdXRQbHVzID0gc3RyLnJlcGxhY2UoL1xcKy9nLCAnICcpO1xuICAgIGlmIChjaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgLy8gdW5lc2NhcGUgbmV2ZXIgdGhyb3dzLCBubyB0cnkuLi5jYXRjaCBuZWVkZWQ6XG4gICAgICAgIHJldHVybiBzdHJXaXRob3V0UGx1cy5yZXBsYWNlKC8lWzAtOWEtZl17Mn0vZ2ksIHVuZXNjYXBlKTtcbiAgICB9XG4gICAgLy8gdXRmLThcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gZGVjb2RlVVJJQ29tcG9uZW50KHN0cldpdGhvdXRQbHVzKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIHJldHVybiBzdHJXaXRob3V0UGx1cztcbiAgICB9XG59O1xuXG52YXIgZW5jb2RlID0gZnVuY3Rpb24gZW5jb2RlKHN0ciwgZGVmYXVsdEVuY29kZXIsIGNoYXJzZXQsIGtpbmQsIGZvcm1hdCkge1xuICAgIC8vIFRoaXMgY29kZSB3YXMgb3JpZ2luYWxseSB3cml0dGVuIGJ5IEJyaWFuIFdoaXRlIChtc2NkZXgpIGZvciB0aGUgaW8uanMgY29yZSBxdWVyeXN0cmluZyBsaWJyYXJ5LlxuICAgIC8vIEl0IGhhcyBiZWVuIGFkYXB0ZWQgaGVyZSBmb3Igc3RyaWN0ZXIgYWRoZXJlbmNlIHRvIFJGQyAzOTg2XG4gICAgaWYgKHN0ci5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG5cbiAgICB2YXIgc3RyaW5nID0gc3RyO1xuICAgIGlmICh0eXBlb2Ygc3RyID09PSAnc3ltYm9sJykge1xuICAgICAgICBzdHJpbmcgPSBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3RyKTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHN0cmluZyA9IFN0cmluZyhzdHIpO1xuICAgIH1cblxuICAgIGlmIChjaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgcmV0dXJuIGVzY2FwZShzdHJpbmcpLnJlcGxhY2UoLyV1WzAtOWEtZl17NH0vZ2ksIGZ1bmN0aW9uICgkMCkge1xuICAgICAgICAgICAgcmV0dXJuICclMjYlMjMnICsgcGFyc2VJbnQoJDAuc2xpY2UoMiksIDE2KSArICclM0InO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICB2YXIgb3V0ID0gJyc7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHJpbmcubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgdmFyIGMgPSBzdHJpbmcuY2hhckNvZGVBdChpKTtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBjID09PSAweDJEIC8vIC1cbiAgICAgICAgICAgIHx8IGMgPT09IDB4MkUgLy8gLlxuICAgICAgICAgICAgfHwgYyA9PT0gMHg1RiAvLyBfXG4gICAgICAgICAgICB8fCBjID09PSAweDdFIC8vIH5cbiAgICAgICAgICAgIHx8IChjID49IDB4MzAgJiYgYyA8PSAweDM5KSAvLyAwLTlcbiAgICAgICAgICAgIHx8IChjID49IDB4NDEgJiYgYyA8PSAweDVBKSAvLyBhLXpcbiAgICAgICAgICAgIHx8IChjID49IDB4NjEgJiYgYyA8PSAweDdBKSAvLyBBLVpcbiAgICAgICAgICAgIHx8IChmb3JtYXQgPT09IGZvcm1hdHMuUkZDMTczOCAmJiAoYyA9PT0gMHgyOCB8fCBjID09PSAweDI5KSkgLy8gKCApXG4gICAgICAgICkge1xuICAgICAgICAgICAgb3V0ICs9IHN0cmluZy5jaGFyQXQoaSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjIDwgMHg4MCkge1xuICAgICAgICAgICAgb3V0ID0gb3V0ICsgaGV4VGFibGVbY107XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjIDwgMHg4MDApIHtcbiAgICAgICAgICAgIG91dCA9IG91dCArIChoZXhUYWJsZVsweEMwIHwgKGMgPj4gNildICsgaGV4VGFibGVbMHg4MCB8IChjICYgMHgzRildKTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGMgPCAweEQ4MDAgfHwgYyA+PSAweEUwMDApIHtcbiAgICAgICAgICAgIG91dCA9IG91dCArIChoZXhUYWJsZVsweEUwIHwgKGMgPj4gMTIpXSArIGhleFRhYmxlWzB4ODAgfCAoKGMgPj4gNikgJiAweDNGKV0gKyBoZXhUYWJsZVsweDgwIHwgKGMgJiAweDNGKV0pO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpICs9IDE7XG4gICAgICAgIGMgPSAweDEwMDAwICsgKCgoYyAmIDB4M0ZGKSA8PCAxMCkgfCAoc3RyaW5nLmNoYXJDb2RlQXQoaSkgJiAweDNGRikpO1xuICAgICAgICAvKiBlc2xpbnQgb3BlcmF0b3ItbGluZWJyZWFrOiBbMiwgXCJiZWZvcmVcIl0gKi9cbiAgICAgICAgb3V0ICs9IGhleFRhYmxlWzB4RjAgfCAoYyA+PiAxOCldXG4gICAgICAgICAgICArIGhleFRhYmxlWzB4ODAgfCAoKGMgPj4gMTIpICYgMHgzRildXG4gICAgICAgICAgICArIGhleFRhYmxlWzB4ODAgfCAoKGMgPj4gNikgJiAweDNGKV1cbiAgICAgICAgICAgICsgaGV4VGFibGVbMHg4MCB8IChjICYgMHgzRildO1xuICAgIH1cblxuICAgIHJldHVybiBvdXQ7XG59O1xuXG52YXIgY29tcGFjdCA9IGZ1bmN0aW9uIGNvbXBhY3QodmFsdWUpIHtcbiAgICB2YXIgcXVldWUgPSBbeyBvYmo6IHsgbzogdmFsdWUgfSwgcHJvcDogJ28nIH1dO1xuICAgIHZhciByZWZzID0gW107XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHF1ZXVlLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBpdGVtID0gcXVldWVbaV07XG4gICAgICAgIHZhciBvYmogPSBpdGVtLm9ialtpdGVtLnByb3BdO1xuXG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMob2JqKTtcbiAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBrZXlzLmxlbmd0aDsgKytqKSB7XG4gICAgICAgICAgICB2YXIga2V5ID0ga2V5c1tqXTtcbiAgICAgICAgICAgIHZhciB2YWwgPSBvYmpba2V5XTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdmFsID09PSAnb2JqZWN0JyAmJiB2YWwgIT09IG51bGwgJiYgcmVmcy5pbmRleE9mKHZhbCkgPT09IC0xKSB7XG4gICAgICAgICAgICAgICAgcXVldWUucHVzaCh7IG9iajogb2JqLCBwcm9wOiBrZXkgfSk7XG4gICAgICAgICAgICAgICAgcmVmcy5wdXNoKHZhbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjb21wYWN0UXVldWUocXVldWUpO1xuXG4gICAgcmV0dXJuIHZhbHVlO1xufTtcblxudmFyIGlzUmVnRXhwID0gZnVuY3Rpb24gaXNSZWdFeHAob2JqKSB7XG4gICAgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChvYmopID09PSAnW29iamVjdCBSZWdFeHBdJztcbn07XG5cbnZhciBpc0J1ZmZlciA9IGZ1bmN0aW9uIGlzQnVmZmVyKG9iaikge1xuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICByZXR1cm4gISEob2JqLmNvbnN0cnVjdG9yICYmIG9iai5jb25zdHJ1Y3Rvci5pc0J1ZmZlciAmJiBvYmouY29uc3RydWN0b3IuaXNCdWZmZXIob2JqKSk7XG59O1xuXG52YXIgY29tYmluZSA9IGZ1bmN0aW9uIGNvbWJpbmUoYSwgYikge1xuICAgIHJldHVybiBbXS5jb25jYXQoYSwgYik7XG59O1xuXG52YXIgbWF5YmVNYXAgPSBmdW5jdGlvbiBtYXliZU1hcCh2YWwsIGZuKSB7XG4gICAgaWYgKGlzQXJyYXkodmFsKSkge1xuICAgICAgICB2YXIgbWFwcGVkID0gW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdmFsLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgICAgICBtYXBwZWQucHVzaChmbih2YWxbaV0pKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbWFwcGVkO1xuICAgIH1cbiAgICByZXR1cm4gZm4odmFsKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICAgIGFycmF5VG9PYmplY3Q6IGFycmF5VG9PYmplY3QsXG4gICAgYXNzaWduOiBhc3NpZ24sXG4gICAgY29tYmluZTogY29tYmluZSxcbiAgICBjb21wYWN0OiBjb21wYWN0LFxuICAgIGRlY29kZTogZGVjb2RlLFxuICAgIGVuY29kZTogZW5jb2RlLFxuICAgIGlzQnVmZmVyOiBpc0J1ZmZlcixcbiAgICBpc1JlZ0V4cDogaXNSZWdFeHAsXG4gICAgbWF5YmVNYXA6IG1heWJlTWFwLFxuICAgIG1lcmdlOiBtZXJnZVxufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBnZXRTaWRlQ2hhbm5lbCA9IHJlcXVpcmUoJ3NpZGUtY2hhbm5lbCcpO1xudmFyIHV0aWxzID0gcmVxdWlyZSgnLi91dGlscycpO1xudmFyIGZvcm1hdHMgPSByZXF1aXJlKCcuL2Zvcm1hdHMnKTtcbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xuXG52YXIgYXJyYXlQcmVmaXhHZW5lcmF0b3JzID0ge1xuICAgIGJyYWNrZXRzOiBmdW5jdGlvbiBicmFja2V0cyhwcmVmaXgpIHtcbiAgICAgICAgcmV0dXJuIHByZWZpeCArICdbXSc7XG4gICAgfSxcbiAgICBjb21tYTogJ2NvbW1hJyxcbiAgICBpbmRpY2VzOiBmdW5jdGlvbiBpbmRpY2VzKHByZWZpeCwga2V5KSB7XG4gICAgICAgIHJldHVybiBwcmVmaXggKyAnWycgKyBrZXkgKyAnXSc7XG4gICAgfSxcbiAgICByZXBlYXQ6IGZ1bmN0aW9uIHJlcGVhdChwcmVmaXgpIHtcbiAgICAgICAgcmV0dXJuIHByZWZpeDtcbiAgICB9XG59O1xuXG52YXIgaXNBcnJheSA9IEFycmF5LmlzQXJyYXk7XG52YXIgcHVzaCA9IEFycmF5LnByb3RvdHlwZS5wdXNoO1xudmFyIHB1c2hUb0FycmF5ID0gZnVuY3Rpb24gKGFyciwgdmFsdWVPckFycmF5KSB7XG4gICAgcHVzaC5hcHBseShhcnIsIGlzQXJyYXkodmFsdWVPckFycmF5KSA/IHZhbHVlT3JBcnJheSA6IFt2YWx1ZU9yQXJyYXldKTtcbn07XG5cbnZhciB0b0lTTyA9IERhdGUucHJvdG90eXBlLnRvSVNPU3RyaW5nO1xuXG52YXIgZGVmYXVsdEZvcm1hdCA9IGZvcm1hdHNbJ2RlZmF1bHQnXTtcbnZhciBkZWZhdWx0cyA9IHtcbiAgICBhZGRRdWVyeVByZWZpeDogZmFsc2UsXG4gICAgYWxsb3dEb3RzOiBmYWxzZSxcbiAgICBjaGFyc2V0OiAndXRmLTgnLFxuICAgIGNoYXJzZXRTZW50aW5lbDogZmFsc2UsXG4gICAgZGVsaW1pdGVyOiAnJicsXG4gICAgZW5jb2RlOiB0cnVlLFxuICAgIGVuY29kZXI6IHV0aWxzLmVuY29kZSxcbiAgICBlbmNvZGVWYWx1ZXNPbmx5OiBmYWxzZSxcbiAgICBmb3JtYXQ6IGRlZmF1bHRGb3JtYXQsXG4gICAgZm9ybWF0dGVyOiBmb3JtYXRzLmZvcm1hdHRlcnNbZGVmYXVsdEZvcm1hdF0sXG4gICAgLy8gZGVwcmVjYXRlZFxuICAgIGluZGljZXM6IGZhbHNlLFxuICAgIHNlcmlhbGl6ZURhdGU6IGZ1bmN0aW9uIHNlcmlhbGl6ZURhdGUoZGF0ZSkge1xuICAgICAgICByZXR1cm4gdG9JU08uY2FsbChkYXRlKTtcbiAgICB9LFxuICAgIHNraXBOdWxsczogZmFsc2UsXG4gICAgc3RyaWN0TnVsbEhhbmRsaW5nOiBmYWxzZVxufTtcblxudmFyIGlzTm9uTnVsbGlzaFByaW1pdGl2ZSA9IGZ1bmN0aW9uIGlzTm9uTnVsbGlzaFByaW1pdGl2ZSh2KSB7XG4gICAgcmV0dXJuIHR5cGVvZiB2ID09PSAnc3RyaW5nJ1xuICAgICAgICB8fCB0eXBlb2YgdiA9PT0gJ251bWJlcidcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdib29sZWFuJ1xuICAgICAgICB8fCB0eXBlb2YgdiA9PT0gJ3N5bWJvbCdcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdiaWdpbnQnO1xufTtcblxudmFyIHNlbnRpbmVsID0ge307XG5cbnZhciBzdHJpbmdpZnkgPSBmdW5jdGlvbiBzdHJpbmdpZnkoXG4gICAgb2JqZWN0LFxuICAgIHByZWZpeCxcbiAgICBnZW5lcmF0ZUFycmF5UHJlZml4LFxuICAgIGNvbW1hUm91bmRUcmlwLFxuICAgIHN0cmljdE51bGxIYW5kbGluZyxcbiAgICBza2lwTnVsbHMsXG4gICAgZW5jb2RlcixcbiAgICBmaWx0ZXIsXG4gICAgc29ydCxcbiAgICBhbGxvd0RvdHMsXG4gICAgc2VyaWFsaXplRGF0ZSxcbiAgICBmb3JtYXQsXG4gICAgZm9ybWF0dGVyLFxuICAgIGVuY29kZVZhbHVlc09ubHksXG4gICAgY2hhcnNldCxcbiAgICBzaWRlQ2hhbm5lbFxuKSB7XG4gICAgdmFyIG9iaiA9IG9iamVjdDtcblxuICAgIHZhciB0bXBTYyA9IHNpZGVDaGFubmVsO1xuICAgIHZhciBzdGVwID0gMDtcbiAgICB2YXIgZmluZEZsYWcgPSBmYWxzZTtcbiAgICB3aGlsZSAoKHRtcFNjID0gdG1wU2MuZ2V0KHNlbnRpbmVsKSkgIT09IHZvaWQgdW5kZWZpbmVkICYmICFmaW5kRmxhZykge1xuICAgICAgICAvLyBXaGVyZSBvYmplY3QgbGFzdCBhcHBlYXJlZCBpbiB0aGUgcmVmIHRyZWVcbiAgICAgICAgdmFyIHBvcyA9IHRtcFNjLmdldChvYmplY3QpO1xuICAgICAgICBzdGVwICs9IDE7XG4gICAgICAgIGlmICh0eXBlb2YgcG9zICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgaWYgKHBvcyA9PT0gc3RlcCkge1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBSYW5nZUVycm9yKCdDeWNsaWMgb2JqZWN0IHZhbHVlJyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGZpbmRGbGFnID0gdHJ1ZTsgLy8gQnJlYWsgd2hpbGVcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAodHlwZW9mIHRtcFNjLmdldChzZW50aW5lbCkgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBzdGVwID0gMDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0eXBlb2YgZmlsdGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIG9iaiA9IGZpbHRlcihwcmVmaXgsIG9iaik7XG4gICAgfSBlbHNlIGlmIChvYmogaW5zdGFuY2VvZiBEYXRlKSB7XG4gICAgICAgIG9iaiA9IHNlcmlhbGl6ZURhdGUob2JqKTtcbiAgICB9IGVsc2UgaWYgKGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgaXNBcnJheShvYmopKSB7XG4gICAgICAgIG9iaiA9IHV0aWxzLm1heWJlTWFwKG9iaiwgZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICBpZiAodmFsdWUgaW5zdGFuY2VvZiBEYXRlKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHNlcmlhbGl6ZURhdGUodmFsdWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAob2JqID09PSBudWxsKSB7XG4gICAgICAgIGlmIChzdHJpY3ROdWxsSGFuZGxpbmcpIHtcbiAgICAgICAgICAgIHJldHVybiBlbmNvZGVyICYmICFlbmNvZGVWYWx1ZXNPbmx5ID8gZW5jb2RlcihwcmVmaXgsIGRlZmF1bHRzLmVuY29kZXIsIGNoYXJzZXQsICdrZXknLCBmb3JtYXQpIDogcHJlZml4O1xuICAgICAgICB9XG5cbiAgICAgICAgb2JqID0gJyc7XG4gICAgfVxuXG4gICAgaWYgKGlzTm9uTnVsbGlzaFByaW1pdGl2ZShvYmopIHx8IHV0aWxzLmlzQnVmZmVyKG9iaikpIHtcbiAgICAgICAgaWYgKGVuY29kZXIpIHtcbiAgICAgICAgICAgIHZhciBrZXlWYWx1ZSA9IGVuY29kZVZhbHVlc09ubHkgPyBwcmVmaXggOiBlbmNvZGVyKHByZWZpeCwgZGVmYXVsdHMuZW5jb2RlciwgY2hhcnNldCwgJ2tleScsIGZvcm1hdCk7XG4gICAgICAgICAgICByZXR1cm4gW2Zvcm1hdHRlcihrZXlWYWx1ZSkgKyAnPScgKyBmb3JtYXR0ZXIoZW5jb2RlcihvYmosIGRlZmF1bHRzLmVuY29kZXIsIGNoYXJzZXQsICd2YWx1ZScsIGZvcm1hdCkpXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gW2Zvcm1hdHRlcihwcmVmaXgpICsgJz0nICsgZm9ybWF0dGVyKFN0cmluZyhvYmopKV07XG4gICAgfVxuXG4gICAgdmFyIHZhbHVlcyA9IFtdO1xuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHJldHVybiB2YWx1ZXM7XG4gICAgfVxuXG4gICAgdmFyIG9iaktleXM7XG4gICAgaWYgKGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgaXNBcnJheShvYmopKSB7XG4gICAgICAgIC8vIHdlIG5lZWQgdG8gam9pbiBlbGVtZW50cyBpblxuICAgICAgICBpZiAoZW5jb2RlVmFsdWVzT25seSAmJiBlbmNvZGVyKSB7XG4gICAgICAgICAgICBvYmogPSB1dGlscy5tYXliZU1hcChvYmosIGVuY29kZXIpO1xuICAgICAgICB9XG4gICAgICAgIG9iaktleXMgPSBbeyB2YWx1ZTogb2JqLmxlbmd0aCA+IDAgPyBvYmouam9pbignLCcpIHx8IG51bGwgOiB2b2lkIHVuZGVmaW5lZCB9XTtcbiAgICB9IGVsc2UgaWYgKGlzQXJyYXkoZmlsdGVyKSkge1xuICAgICAgICBvYmpLZXlzID0gZmlsdGVyO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMob2JqKTtcbiAgICAgICAgb2JqS2V5cyA9IHNvcnQgPyBrZXlzLnNvcnQoc29ydCkgOiBrZXlzO1xuICAgIH1cblxuICAgIHZhciBhZGp1c3RlZFByZWZpeCA9IGNvbW1hUm91bmRUcmlwICYmIGlzQXJyYXkob2JqKSAmJiBvYmoubGVuZ3RoID09PSAxID8gcHJlZml4ICsgJ1tdJyA6IHByZWZpeDtcblxuICAgIGZvciAodmFyIGogPSAwOyBqIDwgb2JqS2V5cy5sZW5ndGg7ICsraikge1xuICAgICAgICB2YXIga2V5ID0gb2JqS2V5c1tqXTtcbiAgICAgICAgdmFyIHZhbHVlID0gdHlwZW9mIGtleSA9PT0gJ29iamVjdCcgJiYgdHlwZW9mIGtleS52YWx1ZSAhPT0gJ3VuZGVmaW5lZCcgPyBrZXkudmFsdWUgOiBvYmpba2V5XTtcblxuICAgICAgICBpZiAoc2tpcE51bGxzICYmIHZhbHVlID09PSBudWxsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBrZXlQcmVmaXggPSBpc0FycmF5KG9iailcbiAgICAgICAgICAgID8gdHlwZW9mIGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdmdW5jdGlvbicgPyBnZW5lcmF0ZUFycmF5UHJlZml4KGFkanVzdGVkUHJlZml4LCBrZXkpIDogYWRqdXN0ZWRQcmVmaXhcbiAgICAgICAgICAgIDogYWRqdXN0ZWRQcmVmaXggKyAoYWxsb3dEb3RzID8gJy4nICsga2V5IDogJ1snICsga2V5ICsgJ10nKTtcblxuICAgICAgICBzaWRlQ2hhbm5lbC5zZXQob2JqZWN0LCBzdGVwKTtcbiAgICAgICAgdmFyIHZhbHVlU2lkZUNoYW5uZWwgPSBnZXRTaWRlQ2hhbm5lbCgpO1xuICAgICAgICB2YWx1ZVNpZGVDaGFubmVsLnNldChzZW50aW5lbCwgc2lkZUNoYW5uZWwpO1xuICAgICAgICBwdXNoVG9BcnJheSh2YWx1ZXMsIHN0cmluZ2lmeShcbiAgICAgICAgICAgIHZhbHVlLFxuICAgICAgICAgICAga2V5UHJlZml4LFxuICAgICAgICAgICAgZ2VuZXJhdGVBcnJheVByZWZpeCxcbiAgICAgICAgICAgIGNvbW1hUm91bmRUcmlwLFxuICAgICAgICAgICAgc3RyaWN0TnVsbEhhbmRsaW5nLFxuICAgICAgICAgICAgc2tpcE51bGxzLFxuICAgICAgICAgICAgZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2NvbW1hJyAmJiBlbmNvZGVWYWx1ZXNPbmx5ICYmIGlzQXJyYXkob2JqKSA/IG51bGwgOiBlbmNvZGVyLFxuICAgICAgICAgICAgZmlsdGVyLFxuICAgICAgICAgICAgc29ydCxcbiAgICAgICAgICAgIGFsbG93RG90cyxcbiAgICAgICAgICAgIHNlcmlhbGl6ZURhdGUsXG4gICAgICAgICAgICBmb3JtYXQsXG4gICAgICAgICAgICBmb3JtYXR0ZXIsXG4gICAgICAgICAgICBlbmNvZGVWYWx1ZXNPbmx5LFxuICAgICAgICAgICAgY2hhcnNldCxcbiAgICAgICAgICAgIHZhbHVlU2lkZUNoYW5uZWxcbiAgICAgICAgKSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHZhbHVlcztcbn07XG5cbnZhciBub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zID0gZnVuY3Rpb24gbm9ybWFsaXplU3RyaW5naWZ5T3B0aW9ucyhvcHRzKSB7XG4gICAgaWYgKCFvcHRzKSB7XG4gICAgICAgIHJldHVybiBkZWZhdWx0cztcbiAgICB9XG5cbiAgICBpZiAob3B0cy5lbmNvZGVyICE9PSBudWxsICYmIHR5cGVvZiBvcHRzLmVuY29kZXIgIT09ICd1bmRlZmluZWQnICYmIHR5cGVvZiBvcHRzLmVuY29kZXIgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRW5jb2RlciBoYXMgdG8gYmUgYSBmdW5jdGlvbi4nKTtcbiAgICB9XG5cbiAgICB2YXIgY2hhcnNldCA9IG9wdHMuY2hhcnNldCB8fCBkZWZhdWx0cy5jaGFyc2V0O1xuICAgIGlmICh0eXBlb2Ygb3B0cy5jaGFyc2V0ICE9PSAndW5kZWZpbmVkJyAmJiBvcHRzLmNoYXJzZXQgIT09ICd1dGYtOCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGNoYXJzZXQgb3B0aW9uIG11c3QgYmUgZWl0aGVyIHV0Zi04LCBpc28tODg1OS0xLCBvciB1bmRlZmluZWQnKTtcbiAgICB9XG5cbiAgICB2YXIgZm9ybWF0ID0gZm9ybWF0c1snZGVmYXVsdCddO1xuICAgIGlmICh0eXBlb2Ygb3B0cy5mb3JtYXQgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIGlmICghaGFzLmNhbGwoZm9ybWF0cy5mb3JtYXR0ZXJzLCBvcHRzLmZvcm1hdCkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1Vua25vd24gZm9ybWF0IG9wdGlvbiBwcm92aWRlZC4nKTtcbiAgICAgICAgfVxuICAgICAgICBmb3JtYXQgPSBvcHRzLmZvcm1hdDtcbiAgICB9XG4gICAgdmFyIGZvcm1hdHRlciA9IGZvcm1hdHMuZm9ybWF0dGVyc1tmb3JtYXRdO1xuXG4gICAgdmFyIGZpbHRlciA9IGRlZmF1bHRzLmZpbHRlcjtcbiAgICBpZiAodHlwZW9mIG9wdHMuZmlsdGVyID09PSAnZnVuY3Rpb24nIHx8IGlzQXJyYXkob3B0cy5maWx0ZXIpKSB7XG4gICAgICAgIGZpbHRlciA9IG9wdHMuZmlsdGVyO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICAgIGFkZFF1ZXJ5UHJlZml4OiB0eXBlb2Ygb3B0cy5hZGRRdWVyeVByZWZpeCA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5hZGRRdWVyeVByZWZpeCA6IGRlZmF1bHRzLmFkZFF1ZXJ5UHJlZml4LFxuICAgICAgICBhbGxvd0RvdHM6IHR5cGVvZiBvcHRzLmFsbG93RG90cyA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5hbGxvd0RvdHMgOiAhIW9wdHMuYWxsb3dEb3RzLFxuICAgICAgICBjaGFyc2V0OiBjaGFyc2V0LFxuICAgICAgICBjaGFyc2V0U2VudGluZWw6IHR5cGVvZiBvcHRzLmNoYXJzZXRTZW50aW5lbCA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5jaGFyc2V0U2VudGluZWwgOiBkZWZhdWx0cy5jaGFyc2V0U2VudGluZWwsXG4gICAgICAgIGRlbGltaXRlcjogdHlwZW9mIG9wdHMuZGVsaW1pdGVyID09PSAndW5kZWZpbmVkJyA/IGRlZmF1bHRzLmRlbGltaXRlciA6IG9wdHMuZGVsaW1pdGVyLFxuICAgICAgICBlbmNvZGU6IHR5cGVvZiBvcHRzLmVuY29kZSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5lbmNvZGUgOiBkZWZhdWx0cy5lbmNvZGUsXG4gICAgICAgIGVuY29kZXI6IHR5cGVvZiBvcHRzLmVuY29kZXIgPT09ICdmdW5jdGlvbicgPyBvcHRzLmVuY29kZXIgOiBkZWZhdWx0cy5lbmNvZGVyLFxuICAgICAgICBlbmNvZGVWYWx1ZXNPbmx5OiB0eXBlb2Ygb3B0cy5lbmNvZGVWYWx1ZXNPbmx5ID09PSAnYm9vbGVhbicgPyBvcHRzLmVuY29kZVZhbHVlc09ubHkgOiBkZWZhdWx0cy5lbmNvZGVWYWx1ZXNPbmx5LFxuICAgICAgICBmaWx0ZXI6IGZpbHRlcixcbiAgICAgICAgZm9ybWF0OiBmb3JtYXQsXG4gICAgICAgIGZvcm1hdHRlcjogZm9ybWF0dGVyLFxuICAgICAgICBzZXJpYWxpemVEYXRlOiB0eXBlb2Ygb3B0cy5zZXJpYWxpemVEYXRlID09PSAnZnVuY3Rpb24nID8gb3B0cy5zZXJpYWxpemVEYXRlIDogZGVmYXVsdHMuc2VyaWFsaXplRGF0ZSxcbiAgICAgICAgc2tpcE51bGxzOiB0eXBlb2Ygb3B0cy5za2lwTnVsbHMgPT09ICdib29sZWFuJyA/IG9wdHMuc2tpcE51bGxzIDogZGVmYXVsdHMuc2tpcE51bGxzLFxuICAgICAgICBzb3J0OiB0eXBlb2Ygb3B0cy5zb3J0ID09PSAnZnVuY3Rpb24nID8gb3B0cy5zb3J0IDogbnVsbCxcbiAgICAgICAgc3RyaWN0TnVsbEhhbmRsaW5nOiB0eXBlb2Ygb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgPT09ICdib29sZWFuJyA/IG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nIDogZGVmYXVsdHMuc3RyaWN0TnVsbEhhbmRsaW5nXG4gICAgfTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKG9iamVjdCwgb3B0cykge1xuICAgIHZhciBvYmogPSBvYmplY3Q7XG4gICAgdmFyIG9wdGlvbnMgPSBub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zKG9wdHMpO1xuXG4gICAgdmFyIG9iaktleXM7XG4gICAgdmFyIGZpbHRlcjtcblxuICAgIGlmICh0eXBlb2Ygb3B0aW9ucy5maWx0ZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZmlsdGVyID0gb3B0aW9ucy5maWx0ZXI7XG4gICAgICAgIG9iaiA9IGZpbHRlcignJywgb2JqKTtcbiAgICB9IGVsc2UgaWYgKGlzQXJyYXkob3B0aW9ucy5maWx0ZXIpKSB7XG4gICAgICAgIGZpbHRlciA9IG9wdGlvbnMuZmlsdGVyO1xuICAgICAgICBvYmpLZXlzID0gZmlsdGVyO1xuICAgIH1cblxuICAgIHZhciBrZXlzID0gW107XG5cbiAgICBpZiAodHlwZW9mIG9iaiAhPT0gJ29iamVjdCcgfHwgb2JqID09PSBudWxsKSB7XG4gICAgICAgIHJldHVybiAnJztcbiAgICB9XG5cbiAgICB2YXIgYXJyYXlGb3JtYXQ7XG4gICAgaWYgKG9wdHMgJiYgb3B0cy5hcnJheUZvcm1hdCBpbiBhcnJheVByZWZpeEdlbmVyYXRvcnMpIHtcbiAgICAgICAgYXJyYXlGb3JtYXQgPSBvcHRzLmFycmF5Rm9ybWF0O1xuICAgIH0gZWxzZSBpZiAob3B0cyAmJiAnaW5kaWNlcycgaW4gb3B0cykge1xuICAgICAgICBhcnJheUZvcm1hdCA9IG9wdHMuaW5kaWNlcyA/ICdpbmRpY2VzJyA6ICdyZXBlYXQnO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGFycmF5Rm9ybWF0ID0gJ2luZGljZXMnO1xuICAgIH1cblxuICAgIHZhciBnZW5lcmF0ZUFycmF5UHJlZml4ID0gYXJyYXlQcmVmaXhHZW5lcmF0b3JzW2FycmF5Rm9ybWF0XTtcbiAgICBpZiAob3B0cyAmJiAnY29tbWFSb3VuZFRyaXAnIGluIG9wdHMgJiYgdHlwZW9mIG9wdHMuY29tbWFSb3VuZFRyaXAgIT09ICdib29sZWFuJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdgY29tbWFSb3VuZFRyaXBgIG11c3QgYmUgYSBib29sZWFuLCBvciBhYnNlbnQnKTtcbiAgICB9XG4gICAgdmFyIGNvbW1hUm91bmRUcmlwID0gZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2NvbW1hJyAmJiBvcHRzICYmIG9wdHMuY29tbWFSb3VuZFRyaXA7XG5cbiAgICBpZiAoIW9iaktleXMpIHtcbiAgICAgICAgb2JqS2V5cyA9IE9iamVjdC5rZXlzKG9iaik7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuc29ydCkge1xuICAgICAgICBvYmpLZXlzLnNvcnQob3B0aW9ucy5zb3J0KTtcbiAgICB9XG5cbiAgICB2YXIgc2lkZUNoYW5uZWwgPSBnZXRTaWRlQ2hhbm5lbCgpO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgb2JqS2V5cy5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIga2V5ID0gb2JqS2V5c1tpXTtcblxuICAgICAgICBpZiAob3B0aW9ucy5za2lwTnVsbHMgJiYgb2JqW2tleV0gPT09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHB1c2hUb0FycmF5KGtleXMsIHN0cmluZ2lmeShcbiAgICAgICAgICAgIG9ialtrZXldLFxuICAgICAgICAgICAga2V5LFxuICAgICAgICAgICAgZ2VuZXJhdGVBcnJheVByZWZpeCxcbiAgICAgICAgICAgIGNvbW1hUm91bmRUcmlwLFxuICAgICAgICAgICAgb3B0aW9ucy5zdHJpY3ROdWxsSGFuZGxpbmcsXG4gICAgICAgICAgICBvcHRpb25zLnNraXBOdWxscyxcbiAgICAgICAgICAgIG9wdGlvbnMuZW5jb2RlID8gb3B0aW9ucy5lbmNvZGVyIDogbnVsbCxcbiAgICAgICAgICAgIG9wdGlvbnMuZmlsdGVyLFxuICAgICAgICAgICAgb3B0aW9ucy5zb3J0LFxuICAgICAgICAgICAgb3B0aW9ucy5hbGxvd0RvdHMsXG4gICAgICAgICAgICBvcHRpb25zLnNlcmlhbGl6ZURhdGUsXG4gICAgICAgICAgICBvcHRpb25zLmZvcm1hdCxcbiAgICAgICAgICAgIG9wdGlvbnMuZm9ybWF0dGVyLFxuICAgICAgICAgICAgb3B0aW9ucy5lbmNvZGVWYWx1ZXNPbmx5LFxuICAgICAgICAgICAgb3B0aW9ucy5jaGFyc2V0LFxuICAgICAgICAgICAgc2lkZUNoYW5uZWxcbiAgICAgICAgKSk7XG4gICAgfVxuXG4gICAgdmFyIGpvaW5lZCA9IGtleXMuam9pbihvcHRpb25zLmRlbGltaXRlcik7XG4gICAgdmFyIHByZWZpeCA9IG9wdGlvbnMuYWRkUXVlcnlQcmVmaXggPT09IHRydWUgPyAnPycgOiAnJztcblxuICAgIGlmIChvcHRpb25zLmNoYXJzZXRTZW50aW5lbCkge1xuICAgICAgICBpZiAob3B0aW9ucy5jaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgICAgIC8vIGVuY29kZVVSSUNvbXBvbmVudCgnJiMxMDAwMzsnKSwgdGhlIFwibnVtZXJpYyBlbnRpdHlcIiByZXByZXNlbnRhdGlvbiBvZiBhIGNoZWNrbWFya1xuICAgICAgICAgICAgcHJlZml4ICs9ICd1dGY4PSUyNiUyMzEwMDAzJTNCJic7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBlbmNvZGVVUklDb21wb25lbnQoJ1x1MjcxMycpXG4gICAgICAgICAgICBwcmVmaXggKz0gJ3V0Zjg9JUUyJTlDJTkzJic7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gam9pbmVkLmxlbmd0aCA+IDAgPyBwcmVmaXggKyBqb2luZWQgOiAnJztcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgdXRpbHMgPSByZXF1aXJlKCcuL3V0aWxzJyk7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIGlzQXJyYXkgPSBBcnJheS5pc0FycmF5O1xuXG52YXIgZGVmYXVsdHMgPSB7XG4gICAgYWxsb3dEb3RzOiBmYWxzZSxcbiAgICBhbGxvd1Byb3RvdHlwZXM6IGZhbHNlLFxuICAgIGFsbG93U3BhcnNlOiBmYWxzZSxcbiAgICBhcnJheUxpbWl0OiAyMCxcbiAgICBjaGFyc2V0OiAndXRmLTgnLFxuICAgIGNoYXJzZXRTZW50aW5lbDogZmFsc2UsXG4gICAgY29tbWE6IGZhbHNlLFxuICAgIGRlY29kZXI6IHV0aWxzLmRlY29kZSxcbiAgICBkZWxpbWl0ZXI6ICcmJyxcbiAgICBkZXB0aDogNSxcbiAgICBpZ25vcmVRdWVyeVByZWZpeDogZmFsc2UsXG4gICAgaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzOiBmYWxzZSxcbiAgICBwYXJhbWV0ZXJMaW1pdDogMTAwMCxcbiAgICBwYXJzZUFycmF5czogdHJ1ZSxcbiAgICBwbGFpbk9iamVjdHM6IGZhbHNlLFxuICAgIHN0cmljdE51bGxIYW5kbGluZzogZmFsc2Vcbn07XG5cbnZhciBpbnRlcnByZXROdW1lcmljRW50aXRpZXMgPSBmdW5jdGlvbiAoc3RyKSB7XG4gICAgcmV0dXJuIHN0ci5yZXBsYWNlKC8mIyhcXGQrKTsvZywgZnVuY3Rpb24gKCQwLCBudW1iZXJTdHIpIHtcbiAgICAgICAgcmV0dXJuIFN0cmluZy5mcm9tQ2hhckNvZGUocGFyc2VJbnQobnVtYmVyU3RyLCAxMCkpO1xuICAgIH0pO1xufTtcblxudmFyIHBhcnNlQXJyYXlWYWx1ZSA9IGZ1bmN0aW9uICh2YWwsIG9wdGlvbnMpIHtcbiAgICBpZiAodmFsICYmIHR5cGVvZiB2YWwgPT09ICdzdHJpbmcnICYmIG9wdGlvbnMuY29tbWEgJiYgdmFsLmluZGV4T2YoJywnKSA+IC0xKSB7XG4gICAgICAgIHJldHVybiB2YWwuc3BsaXQoJywnKTtcbiAgICB9XG5cbiAgICByZXR1cm4gdmFsO1xufTtcblxuLy8gVGhpcyBpcyB3aGF0IGJyb3dzZXJzIHdpbGwgc3VibWl0IHdoZW4gdGhlIFx1MjcxMyBjaGFyYWN0ZXIgb2NjdXJzIGluIGFuXG4vLyBhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQgYm9keSBhbmQgdGhlIGVuY29kaW5nIG9mIHRoZSBwYWdlIGNvbnRhaW5pbmdcbi8vIHRoZSBmb3JtIGlzIGlzby04ODU5LTEsIG9yIHdoZW4gdGhlIHN1Ym1pdHRlZCBmb3JtIGhhcyBhbiBhY2NlcHQtY2hhcnNldFxuLy8gYXR0cmlidXRlIG9mIGlzby04ODU5LTEuIFByZXN1bWFibHkgYWxzbyB3aXRoIG90aGVyIGNoYXJzZXRzIHRoYXQgZG8gbm90IGNvbnRhaW5cbi8vIHRoZSBcdTI3MTMgY2hhcmFjdGVyLCBzdWNoIGFzIHVzLWFzY2lpLlxudmFyIGlzb1NlbnRpbmVsID0gJ3V0Zjg9JTI2JTIzMTAwMDMlM0InOyAvLyBlbmNvZGVVUklDb21wb25lbnQoJyYjMTAwMDM7JylcblxuLy8gVGhlc2UgYXJlIHRoZSBwZXJjZW50LWVuY29kZWQgdXRmLTggb2N0ZXRzIHJlcHJlc2VudGluZyBhIGNoZWNrbWFyaywgaW5kaWNhdGluZyB0aGF0IHRoZSByZXF1ZXN0IGFjdHVhbGx5IGlzIHV0Zi04IGVuY29kZWQuXG52YXIgY2hhcnNldFNlbnRpbmVsID0gJ3V0Zjg9JUUyJTlDJTkzJzsgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCdcdTI3MTMnKVxuXG52YXIgcGFyc2VWYWx1ZXMgPSBmdW5jdGlvbiBwYXJzZVF1ZXJ5U3RyaW5nVmFsdWVzKHN0ciwgb3B0aW9ucykge1xuICAgIHZhciBvYmogPSB7IF9fcHJvdG9fXzogbnVsbCB9O1xuXG4gICAgdmFyIGNsZWFuU3RyID0gb3B0aW9ucy5pZ25vcmVRdWVyeVByZWZpeCA/IHN0ci5yZXBsYWNlKC9eXFw/LywgJycpIDogc3RyO1xuICAgIHZhciBsaW1pdCA9IG9wdGlvbnMucGFyYW1ldGVyTGltaXQgPT09IEluZmluaXR5ID8gdW5kZWZpbmVkIDogb3B0aW9ucy5wYXJhbWV0ZXJMaW1pdDtcbiAgICB2YXIgcGFydHMgPSBjbGVhblN0ci5zcGxpdChvcHRpb25zLmRlbGltaXRlciwgbGltaXQpO1xuICAgIHZhciBza2lwSW5kZXggPSAtMTsgLy8gS2VlcCB0cmFjayBvZiB3aGVyZSB0aGUgdXRmOCBzZW50aW5lbCB3YXMgZm91bmRcbiAgICB2YXIgaTtcblxuICAgIHZhciBjaGFyc2V0ID0gb3B0aW9ucy5jaGFyc2V0O1xuICAgIGlmIChvcHRpb25zLmNoYXJzZXRTZW50aW5lbCkge1xuICAgICAgICBmb3IgKGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgIGlmIChwYXJ0c1tpXS5pbmRleE9mKCd1dGY4PScpID09PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKHBhcnRzW2ldID09PSBjaGFyc2V0U2VudGluZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgY2hhcnNldCA9ICd1dGYtOCc7XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChwYXJ0c1tpXSA9PT0gaXNvU2VudGluZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgY2hhcnNldCA9ICdpc28tODg1OS0xJztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgc2tpcEluZGV4ID0gaTtcbiAgICAgICAgICAgICAgICBpID0gcGFydHMubGVuZ3RoOyAvLyBUaGUgZXNsaW50IHNldHRpbmdzIGRvIG5vdCBhbGxvdyBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoaSA9IDA7IGkgPCBwYXJ0cy5sZW5ndGg7ICsraSkge1xuICAgICAgICBpZiAoaSA9PT0gc2tpcEluZGV4KSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICB2YXIgcGFydCA9IHBhcnRzW2ldO1xuXG4gICAgICAgIHZhciBicmFja2V0RXF1YWxzUG9zID0gcGFydC5pbmRleE9mKCddPScpO1xuICAgICAgICB2YXIgcG9zID0gYnJhY2tldEVxdWFsc1BvcyA9PT0gLTEgPyBwYXJ0LmluZGV4T2YoJz0nKSA6IGJyYWNrZXRFcXVhbHNQb3MgKyAxO1xuXG4gICAgICAgIHZhciBrZXksIHZhbDtcbiAgICAgICAgaWYgKHBvcyA9PT0gLTEpIHtcbiAgICAgICAgICAgIGtleSA9IG9wdGlvbnMuZGVjb2RlcihwYXJ0LCBkZWZhdWx0cy5kZWNvZGVyLCBjaGFyc2V0LCAna2V5Jyk7XG4gICAgICAgICAgICB2YWwgPSBvcHRpb25zLnN0cmljdE51bGxIYW5kbGluZyA/IG51bGwgOiAnJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGtleSA9IG9wdGlvbnMuZGVjb2RlcihwYXJ0LnNsaWNlKDAsIHBvcyksIGRlZmF1bHRzLmRlY29kZXIsIGNoYXJzZXQsICdrZXknKTtcbiAgICAgICAgICAgIHZhbCA9IHV0aWxzLm1heWJlTWFwKFxuICAgICAgICAgICAgICAgIHBhcnNlQXJyYXlWYWx1ZShwYXJ0LnNsaWNlKHBvcyArIDEpLCBvcHRpb25zKSxcbiAgICAgICAgICAgICAgICBmdW5jdGlvbiAoZW5jb2RlZFZhbCkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gb3B0aW9ucy5kZWNvZGVyKGVuY29kZWRWYWwsIGRlZmF1bHRzLmRlY29kZXIsIGNoYXJzZXQsICd2YWx1ZScpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodmFsICYmIG9wdGlvbnMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzICYmIGNoYXJzZXQgPT09ICdpc28tODg1OS0xJykge1xuICAgICAgICAgICAgdmFsID0gaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzKHZhbCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocGFydC5pbmRleE9mKCdbXT0nKSA+IC0xKSB7XG4gICAgICAgICAgICB2YWwgPSBpc0FycmF5KHZhbCkgPyBbdmFsXSA6IHZhbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChoYXMuY2FsbChvYmosIGtleSkpIHtcbiAgICAgICAgICAgIG9ialtrZXldID0gdXRpbHMuY29tYmluZShvYmpba2V5XSwgdmFsKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG9ialtrZXldID0gdmFsO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIG9iajtcbn07XG5cbnZhciBwYXJzZU9iamVjdCA9IGZ1bmN0aW9uIChjaGFpbiwgdmFsLCBvcHRpb25zLCB2YWx1ZXNQYXJzZWQpIHtcbiAgICB2YXIgbGVhZiA9IHZhbHVlc1BhcnNlZCA/IHZhbCA6IHBhcnNlQXJyYXlWYWx1ZSh2YWwsIG9wdGlvbnMpO1xuXG4gICAgZm9yICh2YXIgaSA9IGNoYWluLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICAgIHZhciBvYmo7XG4gICAgICAgIHZhciByb290ID0gY2hhaW5baV07XG5cbiAgICAgICAgaWYgKHJvb3QgPT09ICdbXScgJiYgb3B0aW9ucy5wYXJzZUFycmF5cykge1xuICAgICAgICAgICAgb2JqID0gW10uY29uY2F0KGxlYWYpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgb2JqID0gb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG4gICAgICAgICAgICB2YXIgY2xlYW5Sb290ID0gcm9vdC5jaGFyQXQoMCkgPT09ICdbJyAmJiByb290LmNoYXJBdChyb290Lmxlbmd0aCAtIDEpID09PSAnXScgPyByb290LnNsaWNlKDEsIC0xKSA6IHJvb3Q7XG4gICAgICAgICAgICB2YXIgaW5kZXggPSBwYXJzZUludChjbGVhblJvb3QsIDEwKTtcbiAgICAgICAgICAgIGlmICghb3B0aW9ucy5wYXJzZUFycmF5cyAmJiBjbGVhblJvb3QgPT09ICcnKSB7XG4gICAgICAgICAgICAgICAgb2JqID0geyAwOiBsZWFmIH07XG4gICAgICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgICAgICFpc05hTihpbmRleClcbiAgICAgICAgICAgICAgICAmJiByb290ICE9PSBjbGVhblJvb3RcbiAgICAgICAgICAgICAgICAmJiBTdHJpbmcoaW5kZXgpID09PSBjbGVhblJvb3RcbiAgICAgICAgICAgICAgICAmJiBpbmRleCA+PSAwXG4gICAgICAgICAgICAgICAgJiYgKG9wdGlvbnMucGFyc2VBcnJheXMgJiYgaW5kZXggPD0gb3B0aW9ucy5hcnJheUxpbWl0KVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgb2JqID0gW107XG4gICAgICAgICAgICAgICAgb2JqW2luZGV4XSA9IGxlYWY7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGNsZWFuUm9vdCAhPT0gJ19fcHJvdG9fXycpIHtcbiAgICAgICAgICAgICAgICBvYmpbY2xlYW5Sb290XSA9IGxlYWY7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsZWFmID0gb2JqO1xuICAgIH1cblxuICAgIHJldHVybiBsZWFmO1xufTtcblxudmFyIHBhcnNlS2V5cyA9IGZ1bmN0aW9uIHBhcnNlUXVlcnlTdHJpbmdLZXlzKGdpdmVuS2V5LCB2YWwsIG9wdGlvbnMsIHZhbHVlc1BhcnNlZCkge1xuICAgIGlmICghZ2l2ZW5LZXkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRyYW5zZm9ybSBkb3Qgbm90YXRpb24gdG8gYnJhY2tldCBub3RhdGlvblxuICAgIHZhciBrZXkgPSBvcHRpb25zLmFsbG93RG90cyA/IGdpdmVuS2V5LnJlcGxhY2UoL1xcLihbXi5bXSspL2csICdbJDFdJykgOiBnaXZlbktleTtcblxuICAgIC8vIFRoZSByZWdleCBjaHVua3NcblxuICAgIHZhciBicmFja2V0cyA9IC8oXFxbW15bXFxdXSpdKS87XG4gICAgdmFyIGNoaWxkID0gLyhcXFtbXltcXF1dKl0pL2c7XG5cbiAgICAvLyBHZXQgdGhlIHBhcmVudFxuXG4gICAgdmFyIHNlZ21lbnQgPSBvcHRpb25zLmRlcHRoID4gMCAmJiBicmFja2V0cy5leGVjKGtleSk7XG4gICAgdmFyIHBhcmVudCA9IHNlZ21lbnQgPyBrZXkuc2xpY2UoMCwgc2VnbWVudC5pbmRleCkgOiBrZXk7XG5cbiAgICAvLyBTdGFzaCB0aGUgcGFyZW50IGlmIGl0IGV4aXN0c1xuXG4gICAgdmFyIGtleXMgPSBbXTtcbiAgICBpZiAocGFyZW50KSB7XG4gICAgICAgIC8vIElmIHdlIGFyZW4ndCB1c2luZyBwbGFpbiBvYmplY3RzLCBvcHRpb25hbGx5IHByZWZpeCBrZXlzIHRoYXQgd291bGQgb3ZlcndyaXRlIG9iamVjdCBwcm90b3R5cGUgcHJvcGVydGllc1xuICAgICAgICBpZiAoIW9wdGlvbnMucGxhaW5PYmplY3RzICYmIGhhcy5jYWxsKE9iamVjdC5wcm90b3R5cGUsIHBhcmVudCkpIHtcbiAgICAgICAgICAgIGlmICghb3B0aW9ucy5hbGxvd1Byb3RvdHlwZXMpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBrZXlzLnB1c2gocGFyZW50KTtcbiAgICB9XG5cbiAgICAvLyBMb29wIHRocm91Z2ggY2hpbGRyZW4gYXBwZW5kaW5nIHRvIHRoZSBhcnJheSB1bnRpbCB3ZSBoaXQgZGVwdGhcblxuICAgIHZhciBpID0gMDtcbiAgICB3aGlsZSAob3B0aW9ucy5kZXB0aCA+IDAgJiYgKHNlZ21lbnQgPSBjaGlsZC5leGVjKGtleSkpICE9PSBudWxsICYmIGkgPCBvcHRpb25zLmRlcHRoKSB7XG4gICAgICAgIGkgKz0gMTtcbiAgICAgICAgaWYgKCFvcHRpb25zLnBsYWluT2JqZWN0cyAmJiBoYXMuY2FsbChPYmplY3QucHJvdG90eXBlLCBzZWdtZW50WzFdLnNsaWNlKDEsIC0xKSkpIHtcbiAgICAgICAgICAgIGlmICghb3B0aW9ucy5hbGxvd1Byb3RvdHlwZXMpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAga2V5cy5wdXNoKHNlZ21lbnRbMV0pO1xuICAgIH1cblxuICAgIC8vIElmIHRoZXJlJ3MgYSByZW1haW5kZXIsIGp1c3QgYWRkIHdoYXRldmVyIGlzIGxlZnRcblxuICAgIGlmIChzZWdtZW50KSB7XG4gICAgICAgIGtleXMucHVzaCgnWycgKyBrZXkuc2xpY2Uoc2VnbWVudC5pbmRleCkgKyAnXScpO1xuICAgIH1cblxuICAgIHJldHVybiBwYXJzZU9iamVjdChrZXlzLCB2YWwsIG9wdGlvbnMsIHZhbHVlc1BhcnNlZCk7XG59O1xuXG52YXIgbm9ybWFsaXplUGFyc2VPcHRpb25zID0gZnVuY3Rpb24gbm9ybWFsaXplUGFyc2VPcHRpb25zKG9wdHMpIHtcbiAgICBpZiAoIW9wdHMpIHtcbiAgICAgICAgcmV0dXJuIGRlZmF1bHRzO1xuICAgIH1cblxuICAgIGlmIChvcHRzLmRlY29kZXIgIT09IG51bGwgJiYgb3B0cy5kZWNvZGVyICE9PSB1bmRlZmluZWQgJiYgdHlwZW9mIG9wdHMuZGVjb2RlciAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdEZWNvZGVyIGhhcyB0byBiZSBhIGZ1bmN0aW9uLicpO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygb3B0cy5jaGFyc2V0ICE9PSAndW5kZWZpbmVkJyAmJiBvcHRzLmNoYXJzZXQgIT09ICd1dGYtOCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGNoYXJzZXQgb3B0aW9uIG11c3QgYmUgZWl0aGVyIHV0Zi04LCBpc28tODg1OS0xLCBvciB1bmRlZmluZWQnKTtcbiAgICB9XG4gICAgdmFyIGNoYXJzZXQgPSB0eXBlb2Ygb3B0cy5jaGFyc2V0ID09PSAndW5kZWZpbmVkJyA/IGRlZmF1bHRzLmNoYXJzZXQgOiBvcHRzLmNoYXJzZXQ7XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBhbGxvd0RvdHM6IHR5cGVvZiBvcHRzLmFsbG93RG90cyA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5hbGxvd0RvdHMgOiAhIW9wdHMuYWxsb3dEb3RzLFxuICAgICAgICBhbGxvd1Byb3RvdHlwZXM6IHR5cGVvZiBvcHRzLmFsbG93UHJvdG90eXBlcyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5hbGxvd1Byb3RvdHlwZXMgOiBkZWZhdWx0cy5hbGxvd1Byb3RvdHlwZXMsXG4gICAgICAgIGFsbG93U3BhcnNlOiB0eXBlb2Ygb3B0cy5hbGxvd1NwYXJzZSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5hbGxvd1NwYXJzZSA6IGRlZmF1bHRzLmFsbG93U3BhcnNlLFxuICAgICAgICBhcnJheUxpbWl0OiB0eXBlb2Ygb3B0cy5hcnJheUxpbWl0ID09PSAnbnVtYmVyJyA/IG9wdHMuYXJyYXlMaW1pdCA6IGRlZmF1bHRzLmFycmF5TGltaXQsXG4gICAgICAgIGNoYXJzZXQ6IGNoYXJzZXQsXG4gICAgICAgIGNoYXJzZXRTZW50aW5lbDogdHlwZW9mIG9wdHMuY2hhcnNldFNlbnRpbmVsID09PSAnYm9vbGVhbicgPyBvcHRzLmNoYXJzZXRTZW50aW5lbCA6IGRlZmF1bHRzLmNoYXJzZXRTZW50aW5lbCxcbiAgICAgICAgY29tbWE6IHR5cGVvZiBvcHRzLmNvbW1hID09PSAnYm9vbGVhbicgPyBvcHRzLmNvbW1hIDogZGVmYXVsdHMuY29tbWEsXG4gICAgICAgIGRlY29kZXI6IHR5cGVvZiBvcHRzLmRlY29kZXIgPT09ICdmdW5jdGlvbicgPyBvcHRzLmRlY29kZXIgOiBkZWZhdWx0cy5kZWNvZGVyLFxuICAgICAgICBkZWxpbWl0ZXI6IHR5cGVvZiBvcHRzLmRlbGltaXRlciA9PT0gJ3N0cmluZycgfHwgdXRpbHMuaXNSZWdFeHAob3B0cy5kZWxpbWl0ZXIpID8gb3B0cy5kZWxpbWl0ZXIgOiBkZWZhdWx0cy5kZWxpbWl0ZXIsXG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1pbXBsaWNpdC1jb2VyY2lvbiwgbm8tZXh0cmEtcGFyZW5zXG4gICAgICAgIGRlcHRoOiAodHlwZW9mIG9wdHMuZGVwdGggPT09ICdudW1iZXInIHx8IG9wdHMuZGVwdGggPT09IGZhbHNlKSA/ICtvcHRzLmRlcHRoIDogZGVmYXVsdHMuZGVwdGgsXG4gICAgICAgIGlnbm9yZVF1ZXJ5UHJlZml4OiBvcHRzLmlnbm9yZVF1ZXJ5UHJlZml4ID09PSB0cnVlLFxuICAgICAgICBpbnRlcnByZXROdW1lcmljRW50aXRpZXM6IHR5cGVvZiBvcHRzLmludGVycHJldE51bWVyaWNFbnRpdGllcyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMgOiBkZWZhdWx0cy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMsXG4gICAgICAgIHBhcmFtZXRlckxpbWl0OiB0eXBlb2Ygb3B0cy5wYXJhbWV0ZXJMaW1pdCA9PT0gJ251bWJlcicgPyBvcHRzLnBhcmFtZXRlckxpbWl0IDogZGVmYXVsdHMucGFyYW1ldGVyTGltaXQsXG4gICAgICAgIHBhcnNlQXJyYXlzOiBvcHRzLnBhcnNlQXJyYXlzICE9PSBmYWxzZSxcbiAgICAgICAgcGxhaW5PYmplY3RzOiB0eXBlb2Ygb3B0cy5wbGFpbk9iamVjdHMgPT09ICdib29sZWFuJyA/IG9wdHMucGxhaW5PYmplY3RzIDogZGVmYXVsdHMucGxhaW5PYmplY3RzLFxuICAgICAgICBzdHJpY3ROdWxsSGFuZGxpbmc6IHR5cGVvZiBvcHRzLnN0cmljdE51bGxIYW5kbGluZyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgOiBkZWZhdWx0cy5zdHJpY3ROdWxsSGFuZGxpbmdcbiAgICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoc3RyLCBvcHRzKSB7XG4gICAgdmFyIG9wdGlvbnMgPSBub3JtYWxpemVQYXJzZU9wdGlvbnMob3B0cyk7XG5cbiAgICBpZiAoc3RyID09PSAnJyB8fCBzdHIgPT09IG51bGwgfHwgdHlwZW9mIHN0ciA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgcmV0dXJuIG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuICAgIH1cblxuICAgIHZhciB0ZW1wT2JqID0gdHlwZW9mIHN0ciA9PT0gJ3N0cmluZycgPyBwYXJzZVZhbHVlcyhzdHIsIG9wdGlvbnMpIDogc3RyO1xuICAgIHZhciBvYmogPSBvcHRpb25zLnBsYWluT2JqZWN0cyA/IE9iamVjdC5jcmVhdGUobnVsbCkgOiB7fTtcblxuICAgIC8vIEl0ZXJhdGUgb3ZlciB0aGUga2V5cyBhbmQgc2V0dXAgdGhlIG5ldyBvYmplY3RcblxuICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXModGVtcE9iaik7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBrZXlzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBrZXkgPSBrZXlzW2ldO1xuICAgICAgICB2YXIgbmV3T2JqID0gcGFyc2VLZXlzKGtleSwgdGVtcE9ialtrZXldLCBvcHRpb25zLCB0eXBlb2Ygc3RyID09PSAnc3RyaW5nJyk7XG4gICAgICAgIG9iaiA9IHV0aWxzLm1lcmdlKG9iaiwgbmV3T2JqLCBvcHRpb25zKTtcbiAgICB9XG5cbiAgICBpZiAob3B0aW9ucy5hbGxvd1NwYXJzZSA9PT0gdHJ1ZSkge1xuICAgICAgICByZXR1cm4gb2JqO1xuICAgIH1cblxuICAgIHJldHVybiB1dGlscy5jb21wYWN0KG9iaik7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHN0cmluZ2lmeSA9IHJlcXVpcmUoJy4vc3RyaW5naWZ5Jyk7XG52YXIgcGFyc2UgPSByZXF1aXJlKCcuL3BhcnNlJyk7XG52YXIgZm9ybWF0cyA9IHJlcXVpcmUoJy4vZm9ybWF0cycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICBmb3JtYXRzOiBmb3JtYXRzLFxuICAgIHBhcnNlOiBwYXJzZSxcbiAgICBzdHJpbmdpZnk6IHN0cmluZ2lmeVxufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKlxuICogQ2hlY2sgaWYgd2UncmUgcmVxdWlyZWQgdG8gYWRkIGEgcG9ydCBudW1iZXIuXG4gKlxuICogQHNlZSBodHRwczovL3VybC5zcGVjLndoYXR3Zy5vcmcvI2RlZmF1bHQtcG9ydFxuICogQHBhcmFtIHtOdW1iZXJ8U3RyaW5nfSBwb3J0IFBvcnQgbnVtYmVyIHdlIG5lZWQgdG8gY2hlY2tcbiAqIEBwYXJhbSB7U3RyaW5nfSBwcm90b2NvbCBQcm90b2NvbCB3ZSBuZWVkIHRvIGNoZWNrIGFnYWluc3QuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gSXMgaXQgYSBkZWZhdWx0IHBvcnQgZm9yIHRoZSBnaXZlbiBwcm90b2NvbFxuICogQGFwaSBwcml2YXRlXG4gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gcmVxdWlyZWQocG9ydCwgcHJvdG9jb2wpIHtcbiAgcHJvdG9jb2wgPSBwcm90b2NvbC5zcGxpdCgnOicpWzBdO1xuICBwb3J0ID0gK3BvcnQ7XG5cbiAgaWYgKCFwb3J0KSByZXR1cm4gZmFsc2U7XG5cbiAgc3dpdGNoIChwcm90b2NvbCkge1xuICAgIGNhc2UgJ2h0dHAnOlxuICAgIGNhc2UgJ3dzJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gODA7XG5cbiAgICBjYXNlICdodHRwcyc6XG4gICAgY2FzZSAnd3NzJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gNDQzO1xuXG4gICAgY2FzZSAnZnRwJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gMjE7XG5cbiAgICBjYXNlICdnb3BoZXInOlxuICAgIHJldHVybiBwb3J0ICE9PSA3MDtcblxuICAgIGNhc2UgJ2ZpbGUnOlxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHJldHVybiBwb3J0ICE9PSAwO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgdW5kZWY7XG5cbi8qKlxuICogRGVjb2RlIGEgVVJJIGVuY29kZWQgc3RyaW5nLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBpbnB1dCBUaGUgVVJJIGVuY29kZWQgc3RyaW5nLlxuICogQHJldHVybnMge1N0cmluZ3xOdWxsfSBUaGUgZGVjb2RlZCBzdHJpbmcuXG4gKiBAYXBpIHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gZGVjb2RlKGlucHV0KSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGRlY29kZVVSSUNvbXBvbmVudChpbnB1dC5yZXBsYWNlKC9cXCsvZywgJyAnKSk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG4vKipcbiAqIEF0dGVtcHRzIHRvIGVuY29kZSBhIGdpdmVuIGlucHV0LlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBpbnB1dCBUaGUgc3RyaW5nIHRoYXQgbmVlZHMgdG8gYmUgZW5jb2RlZC5cbiAqIEByZXR1cm5zIHtTdHJpbmd8TnVsbH0gVGhlIGVuY29kZWQgc3RyaW5nLlxuICogQGFwaSBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGVuY29kZShpbnB1dCkge1xuICB0cnkge1xuICAgIHJldHVybiBlbmNvZGVVUklDb21wb25lbnQoaW5wdXQpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuLyoqXG4gKiBTaW1wbGUgcXVlcnkgc3RyaW5nIHBhcnNlci5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gcXVlcnkgVGhlIHF1ZXJ5IHN0cmluZyB0aGF0IG5lZWRzIHRvIGJlIHBhcnNlZC5cbiAqIEByZXR1cm5zIHtPYmplY3R9XG4gKiBAYXBpIHB1YmxpY1xuICovXG5mdW5jdGlvbiBxdWVyeXN0cmluZyhxdWVyeSkge1xuICB2YXIgcGFyc2VyID0gLyhbXj0/IyZdKyk9PyhbXiZdKikvZ1xuICAgICwgcmVzdWx0ID0ge31cbiAgICAsIHBhcnQ7XG5cbiAgd2hpbGUgKHBhcnQgPSBwYXJzZXIuZXhlYyhxdWVyeSkpIHtcbiAgICB2YXIga2V5ID0gZGVjb2RlKHBhcnRbMV0pXG4gICAgICAsIHZhbHVlID0gZGVjb2RlKHBhcnRbMl0pO1xuXG4gICAgLy9cbiAgICAvLyBQcmV2ZW50IG92ZXJyaWRpbmcgb2YgZXhpc3RpbmcgcHJvcGVydGllcy4gVGhpcyBlbnN1cmVzIHRoYXQgYnVpbGQtaW5cbiAgICAvLyBtZXRob2RzIGxpa2UgYHRvU3RyaW5nYCBvciBfX3Byb3RvX18gYXJlIG5vdCBvdmVycmlkZW4gYnkgbWFsaWNpb3VzXG4gICAgLy8gcXVlcnlzdHJpbmdzLlxuICAgIC8vXG4gICAgLy8gSW4gdGhlIGNhc2UgaWYgZmFpbGVkIGRlY29kaW5nLCB3ZSB3YW50IHRvIG9taXQgdGhlIGtleS92YWx1ZSBwYWlyc1xuICAgIC8vIGZyb20gdGhlIHJlc3VsdC5cbiAgICAvL1xuICAgIGlmIChrZXkgPT09IG51bGwgfHwgdmFsdWUgPT09IG51bGwgfHwga2V5IGluIHJlc3VsdCkgY29udGludWU7XG4gICAgcmVzdWx0W2tleV0gPSB2YWx1ZTtcbiAgfVxuXG4gIHJldHVybiByZXN1bHQ7XG59XG5cbi8qKlxuICogVHJhbnNmb3JtIGEgcXVlcnkgc3RyaW5nIHRvIGFuIG9iamVjdC5cbiAqXG4gKiBAcGFyYW0ge09iamVjdH0gb2JqIE9iamVjdCB0aGF0IHNob3VsZCBiZSB0cmFuc2Zvcm1lZC5cbiAqIEBwYXJhbSB7U3RyaW5nfSBwcmVmaXggT3B0aW9uYWwgcHJlZml4LlxuICogQHJldHVybnMge1N0cmluZ31cbiAqIEBhcGkgcHVibGljXG4gKi9cbmZ1bmN0aW9uIHF1ZXJ5c3RyaW5naWZ5KG9iaiwgcHJlZml4KSB7XG4gIHByZWZpeCA9IHByZWZpeCB8fCAnJztcblxuICB2YXIgcGFpcnMgPSBbXVxuICAgICwgdmFsdWVcbiAgICAsIGtleTtcblxuICAvL1xuICAvLyBPcHRpb25hbGx5IHByZWZpeCB3aXRoIGEgJz8nIGlmIG5lZWRlZFxuICAvL1xuICBpZiAoJ3N0cmluZycgIT09IHR5cGVvZiBwcmVmaXgpIHByZWZpeCA9ICc/JztcblxuICBmb3IgKGtleSBpbiBvYmopIHtcbiAgICBpZiAoaGFzLmNhbGwob2JqLCBrZXkpKSB7XG4gICAgICB2YWx1ZSA9IG9ialtrZXldO1xuXG4gICAgICAvL1xuICAgICAgLy8gRWRnZSBjYXNlcyB3aGVyZSB3ZSBhY3R1YWxseSB3YW50IHRvIGVuY29kZSB0aGUgdmFsdWUgdG8gYW4gZW1wdHlcbiAgICAgIC8vIHN0cmluZyBpbnN0ZWFkIG9mIHRoZSBzdHJpbmdpZmllZCB2YWx1ZS5cbiAgICAgIC8vXG4gICAgICBpZiAoIXZhbHVlICYmICh2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWYgfHwgaXNOYU4odmFsdWUpKSkge1xuICAgICAgICB2YWx1ZSA9ICcnO1xuICAgICAgfVxuXG4gICAgICBrZXkgPSBlbmNvZGUoa2V5KTtcbiAgICAgIHZhbHVlID0gZW5jb2RlKHZhbHVlKTtcblxuICAgICAgLy9cbiAgICAgIC8vIElmIHdlIGZhaWxlZCB0byBlbmNvZGUgdGhlIHN0cmluZ3MsIHdlIHNob3VsZCBiYWlsIG91dCBhcyB3ZSBkb24ndFxuICAgICAgLy8gd2FudCB0byBhZGQgaW52YWxpZCBzdHJpbmdzIHRvIHRoZSBxdWVyeS5cbiAgICAgIC8vXG4gICAgICBpZiAoa2V5ID09PSBudWxsIHx8IHZhbHVlID09PSBudWxsKSBjb250aW51ZTtcbiAgICAgIHBhaXJzLnB1c2goa2V5ICsnPScrIHZhbHVlKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gcGFpcnMubGVuZ3RoID8gcHJlZml4ICsgcGFpcnMuam9pbignJicpIDogJyc7XG59XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5leHBvcnRzLnN0cmluZ2lmeSA9IHF1ZXJ5c3RyaW5naWZ5O1xuZXhwb3J0cy5wYXJzZSA9IHF1ZXJ5c3RyaW5nO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHJlcXVpcmVkID0gcmVxdWlyZSgncmVxdWlyZXMtcG9ydCcpXG4gICwgcXMgPSByZXF1aXJlKCdxdWVyeXN0cmluZ2lmeScpXG4gICwgY29udHJvbE9yV2hpdGVzcGFjZSA9IC9eW1xceDAwLVxceDIwXFx1MDBhMFxcdTE2ODBcXHUyMDAwLVxcdTIwMGFcXHUyMDI4XFx1MjAyOVxcdTIwMmZcXHUyMDVmXFx1MzAwMFxcdWZlZmZdKy9cbiAgLCBDUkhUTEYgPSAvW1xcblxcclxcdF0vZ1xuICAsIHNsYXNoZXMgPSAvXltBLVphLXpdW0EtWmEtejAtOSstLl0qOlxcL1xcLy9cbiAgLCBwb3J0ID0gLzpcXGQrJC9cbiAgLCBwcm90b2NvbHJlID0gL14oW2Etel1bYS16MC05ListXSo6KT8oXFwvXFwvKT8oW1xcXFwvXSspPyhbXFxTXFxzXSopL2lcbiAgLCB3aW5kb3dzRHJpdmVMZXR0ZXIgPSAvXlthLXpBLVpdOi87XG5cbi8qKlxuICogUmVtb3ZlIGNvbnRyb2wgY2hhcmFjdGVycyBhbmQgd2hpdGVzcGFjZSBmcm9tIHRoZSBiZWdpbm5pbmcgb2YgYSBzdHJpbmcuXG4gKlxuICogQHBhcmFtIHtPYmplY3R8U3RyaW5nfSBzdHIgU3RyaW5nIHRvIHRyaW0uXG4gKiBAcmV0dXJucyB7U3RyaW5nfSBBIG5ldyBzdHJpbmcgcmVwcmVzZW50aW5nIGBzdHJgIHN0cmlwcGVkIG9mIGNvbnRyb2xcbiAqICAgICBjaGFyYWN0ZXJzIGFuZCB3aGl0ZXNwYWNlIGZyb20gaXRzIGJlZ2lubmluZy5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gdHJpbUxlZnQoc3RyKSB7XG4gIHJldHVybiAoc3RyID8gc3RyIDogJycpLnRvU3RyaW5nKCkucmVwbGFjZShjb250cm9sT3JXaGl0ZXNwYWNlLCAnJyk7XG59XG5cbi8qKlxuICogVGhlc2UgYXJlIHRoZSBwYXJzZSBydWxlcyBmb3IgdGhlIFVSTCBwYXJzZXIsIGl0IGluZm9ybXMgdGhlIHBhcnNlclxuICogYWJvdXQ6XG4gKlxuICogMC4gVGhlIGNoYXIgaXQgTmVlZHMgdG8gcGFyc2UsIGlmIGl0J3MgYSBzdHJpbmcgaXQgc2hvdWxkIGJlIGRvbmUgdXNpbmdcbiAqICAgIGluZGV4T2YsIFJlZ0V4cCB1c2luZyBleGVjIGFuZCBOYU4gbWVhbnMgc2V0IGFzIGN1cnJlbnQgdmFsdWUuXG4gKiAxLiBUaGUgcHJvcGVydHkgd2Ugc2hvdWxkIHNldCB3aGVuIHBhcnNpbmcgdGhpcyB2YWx1ZS5cbiAqIDIuIEluZGljYXRpb24gaWYgaXQncyBiYWNrd2FyZHMgb3IgZm9yd2FyZCBwYXJzaW5nLCB3aGVuIHNldCBhcyBudW1iZXIgaXQnc1xuICogICAgdGhlIHZhbHVlIG9mIGV4dHJhIGNoYXJzIHRoYXQgc2hvdWxkIGJlIHNwbGl0IG9mZi5cbiAqIDMuIEluaGVyaXQgZnJvbSBsb2NhdGlvbiBpZiBub24gZXhpc3RpbmcgaW4gdGhlIHBhcnNlci5cbiAqIDQuIGB0b0xvd2VyQ2FzZWAgdGhlIHJlc3VsdGluZyB2YWx1ZS5cbiAqL1xudmFyIHJ1bGVzID0gW1xuICBbJyMnLCAnaGFzaCddLCAgICAgICAgICAgICAgICAgICAgICAgIC8vIEV4dHJhY3QgZnJvbSB0aGUgYmFjay5cbiAgWyc/JywgJ3F1ZXJ5J10sICAgICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGJhY2suXG4gIGZ1bmN0aW9uIHNhbml0aXplKGFkZHJlc3MsIHVybCkgeyAgICAgLy8gU2FuaXRpemUgd2hhdCBpcyBsZWZ0IG9mIHRoZSBhZGRyZXNzXG4gICAgcmV0dXJuIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpID8gYWRkcmVzcy5yZXBsYWNlKC9cXFxcL2csICcvJykgOiBhZGRyZXNzO1xuICB9LFxuICBbJy8nLCAncGF0aG5hbWUnXSwgICAgICAgICAgICAgICAgICAgIC8vIEV4dHJhY3QgZnJvbSB0aGUgYmFjay5cbiAgWydAJywgJ2F1dGgnLCAxXSwgICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGZyb250LlxuICBbTmFOLCAnaG9zdCcsIHVuZGVmaW5lZCwgMSwgMV0sICAgICAgIC8vIFNldCBsZWZ0IG92ZXIgdmFsdWUuXG4gIFsvOihcXGQqKSQvLCAncG9ydCcsIHVuZGVmaW5lZCwgMV0sICAgIC8vIFJlZ0V4cCB0aGUgYmFjay5cbiAgW05hTiwgJ2hvc3RuYW1lJywgdW5kZWZpbmVkLCAxLCAxXSAgICAvLyBTZXQgbGVmdCBvdmVyLlxuXTtcblxuLyoqXG4gKiBUaGVzZSBwcm9wZXJ0aWVzIHNob3VsZCBub3QgYmUgY29waWVkIG9yIGluaGVyaXRlZCBmcm9tLiBUaGlzIGlzIG9ubHkgbmVlZGVkXG4gKiBmb3IgYWxsIG5vbiBibG9iIFVSTCdzIGFzIGEgYmxvYiBVUkwgZG9lcyBub3QgaW5jbHVkZSBhIGhhc2gsIG9ubHkgdGhlXG4gKiBvcmlnaW4uXG4gKlxuICogQHR5cGUge09iamVjdH1cbiAqIEBwcml2YXRlXG4gKi9cbnZhciBpZ25vcmUgPSB7IGhhc2g6IDEsIHF1ZXJ5OiAxIH07XG5cbi8qKlxuICogVGhlIGxvY2F0aW9uIG9iamVjdCBkaWZmZXJzIHdoZW4geW91ciBjb2RlIGlzIGxvYWRlZCB0aHJvdWdoIGEgbm9ybWFsIHBhZ2UsXG4gKiBXb3JrZXIgb3IgdGhyb3VnaCBhIHdvcmtlciB1c2luZyBhIGJsb2IuIEFuZCB3aXRoIHRoZSBibG9iYmxlIGJlZ2lucyB0aGVcbiAqIHRyb3VibGUgYXMgdGhlIGxvY2F0aW9uIG9iamVjdCB3aWxsIGNvbnRhaW4gdGhlIFVSTCBvZiB0aGUgYmxvYiwgbm90IHRoZVxuICogbG9jYXRpb24gb2YgdGhlIHBhZ2Ugd2hlcmUgb3VyIGNvZGUgaXMgbG9hZGVkIGluLiBUaGUgYWN0dWFsIG9yaWdpbiBpc1xuICogZW5jb2RlZCBpbiB0aGUgYHBhdGhuYW1lYCBzbyB3ZSBjYW4gdGhhbmtmdWxseSBnZW5lcmF0ZSBhIGdvb2QgXCJkZWZhdWx0XCJcbiAqIGxvY2F0aW9uIGZyb20gaXQgc28gd2UgY2FuIGdlbmVyYXRlIHByb3BlciByZWxhdGl2ZSBVUkwncyBhZ2Fpbi5cbiAqXG4gKiBAcGFyYW0ge09iamVjdHxTdHJpbmd9IGxvYyBPcHRpb25hbCBkZWZhdWx0IGxvY2F0aW9uIG9iamVjdC5cbiAqIEByZXR1cm5zIHtPYmplY3R9IGxvbGNhdGlvbiBvYmplY3QuXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIGxvbGNhdGlvbihsb2MpIHtcbiAgdmFyIGdsb2JhbFZhcjtcblxuICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIGdsb2JhbFZhciA9IHdpbmRvdztcbiAgZWxzZSBpZiAodHlwZW9mIGdsb2JhbCAhPT0gJ3VuZGVmaW5lZCcpIGdsb2JhbFZhciA9IGdsb2JhbDtcbiAgZWxzZSBpZiAodHlwZW9mIHNlbGYgIT09ICd1bmRlZmluZWQnKSBnbG9iYWxWYXIgPSBzZWxmO1xuICBlbHNlIGdsb2JhbFZhciA9IHt9O1xuXG4gIHZhciBsb2NhdGlvbiA9IGdsb2JhbFZhci5sb2NhdGlvbiB8fCB7fTtcbiAgbG9jID0gbG9jIHx8IGxvY2F0aW9uO1xuXG4gIHZhciBmaW5hbGRlc3RpbmF0aW9uID0ge31cbiAgICAsIHR5cGUgPSB0eXBlb2YgbG9jXG4gICAgLCBrZXk7XG5cbiAgaWYgKCdibG9iOicgPT09IGxvYy5wcm90b2NvbCkge1xuICAgIGZpbmFsZGVzdGluYXRpb24gPSBuZXcgVXJsKHVuZXNjYXBlKGxvYy5wYXRobmFtZSksIHt9KTtcbiAgfSBlbHNlIGlmICgnc3RyaW5nJyA9PT0gdHlwZSkge1xuICAgIGZpbmFsZGVzdGluYXRpb24gPSBuZXcgVXJsKGxvYywge30pO1xuICAgIGZvciAoa2V5IGluIGlnbm9yZSkgZGVsZXRlIGZpbmFsZGVzdGluYXRpb25ba2V5XTtcbiAgfSBlbHNlIGlmICgnb2JqZWN0JyA9PT0gdHlwZSkge1xuICAgIGZvciAoa2V5IGluIGxvYykge1xuICAgICAgaWYgKGtleSBpbiBpZ25vcmUpIGNvbnRpbnVlO1xuICAgICAgZmluYWxkZXN0aW5hdGlvbltrZXldID0gbG9jW2tleV07XG4gICAgfVxuXG4gICAgaWYgKGZpbmFsZGVzdGluYXRpb24uc2xhc2hlcyA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBmaW5hbGRlc3RpbmF0aW9uLnNsYXNoZXMgPSBzbGFzaGVzLnRlc3QobG9jLmhyZWYpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmaW5hbGRlc3RpbmF0aW9uO1xufVxuXG4vKipcbiAqIENoZWNrIHdoZXRoZXIgYSBwcm90b2NvbCBzY2hlbWUgaXMgc3BlY2lhbC5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gVGhlIHByb3RvY29sIHNjaGVtZSBvZiB0aGUgVVJMXG4gKiBAcmV0dXJuIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIHByb3RvY29sIHNjaGVtZSBpcyBzcGVjaWFsLCBlbHNlIGBmYWxzZWBcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGlzU3BlY2lhbChzY2hlbWUpIHtcbiAgcmV0dXJuIChcbiAgICBzY2hlbWUgPT09ICdmaWxlOicgfHxcbiAgICBzY2hlbWUgPT09ICdmdHA6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ2h0dHA6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ2h0dHBzOicgfHxcbiAgICBzY2hlbWUgPT09ICd3czonIHx8XG4gICAgc2NoZW1lID09PSAnd3NzOidcbiAgKTtcbn1cblxuLyoqXG4gKiBAdHlwZWRlZiBQcm90b2NvbEV4dHJhY3RcbiAqIEB0eXBlIE9iamVjdFxuICogQHByb3BlcnR5IHtTdHJpbmd9IHByb3RvY29sIFByb3RvY29sIG1hdGNoZWQgaW4gdGhlIFVSTCwgaW4gbG93ZXJjYXNlLlxuICogQHByb3BlcnR5IHtCb29sZWFufSBzbGFzaGVzIGB0cnVlYCBpZiBwcm90b2NvbCBpcyBmb2xsb3dlZCBieSBcIi8vXCIsIGVsc2UgYGZhbHNlYC5cbiAqIEBwcm9wZXJ0eSB7U3RyaW5nfSByZXN0IFJlc3Qgb2YgdGhlIFVSTCB0aGF0IGlzIG5vdCBwYXJ0IG9mIHRoZSBwcm90b2NvbC5cbiAqL1xuXG4vKipcbiAqIEV4dHJhY3QgcHJvdG9jb2wgaW5mb3JtYXRpb24gZnJvbSBhIFVSTCB3aXRoL3dpdGhvdXQgZG91YmxlIHNsYXNoIChcIi8vXCIpLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBhZGRyZXNzIFVSTCB3ZSB3YW50IHRvIGV4dHJhY3QgZnJvbS5cbiAqIEBwYXJhbSB7T2JqZWN0fSBsb2NhdGlvblxuICogQHJldHVybiB7UHJvdG9jb2xFeHRyYWN0fSBFeHRyYWN0ZWQgaW5mb3JtYXRpb24uXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBleHRyYWN0UHJvdG9jb2woYWRkcmVzcywgbG9jYXRpb24pIHtcbiAgYWRkcmVzcyA9IHRyaW1MZWZ0KGFkZHJlc3MpO1xuICBhZGRyZXNzID0gYWRkcmVzcy5yZXBsYWNlKENSSFRMRiwgJycpO1xuICBsb2NhdGlvbiA9IGxvY2F0aW9uIHx8IHt9O1xuXG4gIHZhciBtYXRjaCA9IHByb3RvY29scmUuZXhlYyhhZGRyZXNzKTtcbiAgdmFyIHByb3RvY29sID0gbWF0Y2hbMV0gPyBtYXRjaFsxXS50b0xvd2VyQ2FzZSgpIDogJyc7XG4gIHZhciBmb3J3YXJkU2xhc2hlcyA9ICEhbWF0Y2hbMl07XG4gIHZhciBvdGhlclNsYXNoZXMgPSAhIW1hdGNoWzNdO1xuICB2YXIgc2xhc2hlc0NvdW50ID0gMDtcbiAgdmFyIHJlc3Q7XG5cbiAgaWYgKGZvcndhcmRTbGFzaGVzKSB7XG4gICAgaWYgKG90aGVyU2xhc2hlcykge1xuICAgICAgcmVzdCA9IG1hdGNoWzJdICsgbWF0Y2hbM10gKyBtYXRjaFs0XTtcbiAgICAgIHNsYXNoZXNDb3VudCA9IG1hdGNoWzJdLmxlbmd0aCArIG1hdGNoWzNdLmxlbmd0aDtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzdCA9IG1hdGNoWzJdICsgbWF0Y2hbNF07XG4gICAgICBzbGFzaGVzQ291bnQgPSBtYXRjaFsyXS5sZW5ndGg7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGlmIChvdGhlclNsYXNoZXMpIHtcbiAgICAgIHJlc3QgPSBtYXRjaFszXSArIG1hdGNoWzRdO1xuICAgICAgc2xhc2hlc0NvdW50ID0gbWF0Y2hbM10ubGVuZ3RoO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXN0ID0gbWF0Y2hbNF1cbiAgICB9XG4gIH1cblxuICBpZiAocHJvdG9jb2wgPT09ICdmaWxlOicpIHtcbiAgICBpZiAoc2xhc2hlc0NvdW50ID49IDIpIHtcbiAgICAgIHJlc3QgPSByZXN0LnNsaWNlKDIpO1xuICAgIH1cbiAgfSBlbHNlIGlmIChpc1NwZWNpYWwocHJvdG9jb2wpKSB7XG4gICAgcmVzdCA9IG1hdGNoWzRdO1xuICB9IGVsc2UgaWYgKHByb3RvY29sKSB7XG4gICAgaWYgKGZvcndhcmRTbGFzaGVzKSB7XG4gICAgICByZXN0ID0gcmVzdC5zbGljZSgyKTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoc2xhc2hlc0NvdW50ID49IDIgJiYgaXNTcGVjaWFsKGxvY2F0aW9uLnByb3RvY29sKSkge1xuICAgIHJlc3QgPSBtYXRjaFs0XTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcHJvdG9jb2w6IHByb3RvY29sLFxuICAgIHNsYXNoZXM6IGZvcndhcmRTbGFzaGVzIHx8IGlzU3BlY2lhbChwcm90b2NvbCksXG4gICAgc2xhc2hlc0NvdW50OiBzbGFzaGVzQ291bnQsXG4gICAgcmVzdDogcmVzdFxuICB9O1xufVxuXG4vKipcbiAqIFJlc29sdmUgYSByZWxhdGl2ZSBVUkwgcGF0aG5hbWUgYWdhaW5zdCBhIGJhc2UgVVJMIHBhdGhuYW1lLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSByZWxhdGl2ZSBQYXRobmFtZSBvZiB0aGUgcmVsYXRpdmUgVVJMLlxuICogQHBhcmFtIHtTdHJpbmd9IGJhc2UgUGF0aG5hbWUgb2YgdGhlIGJhc2UgVVJMLlxuICogQHJldHVybiB7U3RyaW5nfSBSZXNvbHZlZCBwYXRobmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIHJlc29sdmUocmVsYXRpdmUsIGJhc2UpIHtcbiAgaWYgKHJlbGF0aXZlID09PSAnJykgcmV0dXJuIGJhc2U7XG5cbiAgdmFyIHBhdGggPSAoYmFzZSB8fCAnLycpLnNwbGl0KCcvJykuc2xpY2UoMCwgLTEpLmNvbmNhdChyZWxhdGl2ZS5zcGxpdCgnLycpKVxuICAgICwgaSA9IHBhdGgubGVuZ3RoXG4gICAgLCBsYXN0ID0gcGF0aFtpIC0gMV1cbiAgICAsIHVuc2hpZnQgPSBmYWxzZVxuICAgICwgdXAgPSAwO1xuXG4gIHdoaWxlIChpLS0pIHtcbiAgICBpZiAocGF0aFtpXSA9PT0gJy4nKSB7XG4gICAgICBwYXRoLnNwbGljZShpLCAxKTtcbiAgICB9IGVsc2UgaWYgKHBhdGhbaV0gPT09ICcuLicpIHtcbiAgICAgIHBhdGguc3BsaWNlKGksIDEpO1xuICAgICAgdXArKztcbiAgICB9IGVsc2UgaWYgKHVwKSB7XG4gICAgICBpZiAoaSA9PT0gMCkgdW5zaGlmdCA9IHRydWU7XG4gICAgICBwYXRoLnNwbGljZShpLCAxKTtcbiAgICAgIHVwLS07XG4gICAgfVxuICB9XG5cbiAgaWYgKHVuc2hpZnQpIHBhdGgudW5zaGlmdCgnJyk7XG4gIGlmIChsYXN0ID09PSAnLicgfHwgbGFzdCA9PT0gJy4uJykgcGF0aC5wdXNoKCcnKTtcblxuICByZXR1cm4gcGF0aC5qb2luKCcvJyk7XG59XG5cbi8qKlxuICogVGhlIGFjdHVhbCBVUkwgaW5zdGFuY2UuIEluc3RlYWQgb2YgcmV0dXJuaW5nIGFuIG9iamVjdCB3ZSd2ZSBvcHRlZC1pbiB0b1xuICogY3JlYXRlIGFuIGFjdHVhbCBjb25zdHJ1Y3RvciBhcyBpdCdzIG11Y2ggbW9yZSBtZW1vcnkgZWZmaWNpZW50IGFuZFxuICogZmFzdGVyIGFuZCBpdCBwbGVhc2VzIG15IE9DRC5cbiAqXG4gKiBJdCBpcyB3b3J0aCBub3RpbmcgdGhhdCB3ZSBzaG91bGQgbm90IHVzZSBgVVJMYCBhcyBjbGFzcyBuYW1lIHRvIHByZXZlbnRcbiAqIGNsYXNoZXMgd2l0aCB0aGUgZ2xvYmFsIFVSTCBpbnN0YW5jZSB0aGF0IGdvdCBpbnRyb2R1Y2VkIGluIGJyb3dzZXJzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHBhcmFtIHtTdHJpbmd9IGFkZHJlc3MgVVJMIHdlIHdhbnQgdG8gcGFyc2UuXG4gKiBAcGFyYW0ge09iamVjdHxTdHJpbmd9IFtsb2NhdGlvbl0gTG9jYXRpb24gZGVmYXVsdHMgZm9yIHJlbGF0aXZlIHBhdGhzLlxuICogQHBhcmFtIHtCb29sZWFufEZ1bmN0aW9ufSBbcGFyc2VyXSBQYXJzZXIgZm9yIHRoZSBxdWVyeSBzdHJpbmcuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBVcmwoYWRkcmVzcywgbG9jYXRpb24sIHBhcnNlcikge1xuICBhZGRyZXNzID0gdHJpbUxlZnQoYWRkcmVzcyk7XG4gIGFkZHJlc3MgPSBhZGRyZXNzLnJlcGxhY2UoQ1JIVExGLCAnJyk7XG5cbiAgaWYgKCEodGhpcyBpbnN0YW5jZW9mIFVybCkpIHtcbiAgICByZXR1cm4gbmV3IFVybChhZGRyZXNzLCBsb2NhdGlvbiwgcGFyc2VyKTtcbiAgfVxuXG4gIHZhciByZWxhdGl2ZSwgZXh0cmFjdGVkLCBwYXJzZSwgaW5zdHJ1Y3Rpb24sIGluZGV4LCBrZXlcbiAgICAsIGluc3RydWN0aW9ucyA9IHJ1bGVzLnNsaWNlKClcbiAgICAsIHR5cGUgPSB0eXBlb2YgbG9jYXRpb25cbiAgICAsIHVybCA9IHRoaXNcbiAgICAsIGkgPSAwO1xuXG4gIC8vXG4gIC8vIFRoZSBmb2xsb3dpbmcgaWYgc3RhdGVtZW50cyBhbGxvd3MgdGhpcyBtb2R1bGUgdHdvIGhhdmUgY29tcGF0aWJpbGl0eSB3aXRoXG4gIC8vIDIgZGlmZmVyZW50IEFQSTpcbiAgLy9cbiAgLy8gMS4gTm9kZS5qcydzIGB1cmwucGFyc2VgIGFwaSB3aGljaCBhY2NlcHRzIGEgVVJMLCBib29sZWFuIGFzIGFyZ3VtZW50c1xuICAvLyAgICB3aGVyZSB0aGUgYm9vbGVhbiBpbmRpY2F0ZXMgdGhhdCB0aGUgcXVlcnkgc3RyaW5nIHNob3VsZCBhbHNvIGJlIHBhcnNlZC5cbiAgLy9cbiAgLy8gMi4gVGhlIGBVUkxgIGludGVyZmFjZSBvZiB0aGUgYnJvd3NlciB3aGljaCBhY2NlcHRzIGEgVVJMLCBvYmplY3QgYXNcbiAgLy8gICAgYXJndW1lbnRzLiBUaGUgc3VwcGxpZWQgb2JqZWN0IHdpbGwgYmUgdXNlZCBhcyBkZWZhdWx0IHZhbHVlcyAvIGZhbGwtYmFja1xuICAvLyAgICBmb3IgcmVsYXRpdmUgcGF0aHMuXG4gIC8vXG4gIGlmICgnb2JqZWN0JyAhPT0gdHlwZSAmJiAnc3RyaW5nJyAhPT0gdHlwZSkge1xuICAgIHBhcnNlciA9IGxvY2F0aW9uO1xuICAgIGxvY2F0aW9uID0gbnVsbDtcbiAgfVxuXG4gIGlmIChwYXJzZXIgJiYgJ2Z1bmN0aW9uJyAhPT0gdHlwZW9mIHBhcnNlcikgcGFyc2VyID0gcXMucGFyc2U7XG5cbiAgbG9jYXRpb24gPSBsb2xjYXRpb24obG9jYXRpb24pO1xuXG4gIC8vXG4gIC8vIEV4dHJhY3QgcHJvdG9jb2wgaW5mb3JtYXRpb24gYmVmb3JlIHJ1bm5pbmcgdGhlIGluc3RydWN0aW9ucy5cbiAgLy9cbiAgZXh0cmFjdGVkID0gZXh0cmFjdFByb3RvY29sKGFkZHJlc3MgfHwgJycsIGxvY2F0aW9uKTtcbiAgcmVsYXRpdmUgPSAhZXh0cmFjdGVkLnByb3RvY29sICYmICFleHRyYWN0ZWQuc2xhc2hlcztcbiAgdXJsLnNsYXNoZXMgPSBleHRyYWN0ZWQuc2xhc2hlcyB8fCByZWxhdGl2ZSAmJiBsb2NhdGlvbi5zbGFzaGVzO1xuICB1cmwucHJvdG9jb2wgPSBleHRyYWN0ZWQucHJvdG9jb2wgfHwgbG9jYXRpb24ucHJvdG9jb2wgfHwgJyc7XG4gIGFkZHJlc3MgPSBleHRyYWN0ZWQucmVzdDtcblxuICAvL1xuICAvLyBXaGVuIHRoZSBhdXRob3JpdHkgY29tcG9uZW50IGlzIGFic2VudCB0aGUgVVJMIHN0YXJ0cyB3aXRoIGEgcGF0aFxuICAvLyBjb21wb25lbnQuXG4gIC8vXG4gIGlmIChcbiAgICBleHRyYWN0ZWQucHJvdG9jb2wgPT09ICdmaWxlOicgJiYgKFxuICAgICAgZXh0cmFjdGVkLnNsYXNoZXNDb3VudCAhPT0gMiB8fCB3aW5kb3dzRHJpdmVMZXR0ZXIudGVzdChhZGRyZXNzKSkgfHxcbiAgICAoIWV4dHJhY3RlZC5zbGFzaGVzICYmXG4gICAgICAoZXh0cmFjdGVkLnByb3RvY29sIHx8XG4gICAgICAgIGV4dHJhY3RlZC5zbGFzaGVzQ291bnQgPCAyIHx8XG4gICAgICAgICFpc1NwZWNpYWwodXJsLnByb3RvY29sKSkpXG4gICkge1xuICAgIGluc3RydWN0aW9uc1szXSA9IFsvKC4qKS8sICdwYXRobmFtZSddO1xuICB9XG5cbiAgZm9yICg7IGkgPCBpbnN0cnVjdGlvbnMubGVuZ3RoOyBpKyspIHtcbiAgICBpbnN0cnVjdGlvbiA9IGluc3RydWN0aW9uc1tpXTtcblxuICAgIGlmICh0eXBlb2YgaW5zdHJ1Y3Rpb24gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGFkZHJlc3MgPSBpbnN0cnVjdGlvbihhZGRyZXNzLCB1cmwpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgcGFyc2UgPSBpbnN0cnVjdGlvblswXTtcbiAgICBrZXkgPSBpbnN0cnVjdGlvblsxXTtcblxuICAgIGlmIChwYXJzZSAhPT0gcGFyc2UpIHtcbiAgICAgIHVybFtrZXldID0gYWRkcmVzcztcbiAgICB9IGVsc2UgaWYgKCdzdHJpbmcnID09PSB0eXBlb2YgcGFyc2UpIHtcbiAgICAgIGluZGV4ID0gcGFyc2UgPT09ICdAJ1xuICAgICAgICA/IGFkZHJlc3MubGFzdEluZGV4T2YocGFyc2UpXG4gICAgICAgIDogYWRkcmVzcy5pbmRleE9mKHBhcnNlKTtcblxuICAgICAgaWYgKH5pbmRleCkge1xuICAgICAgICBpZiAoJ251bWJlcicgPT09IHR5cGVvZiBpbnN0cnVjdGlvblsyXSkge1xuICAgICAgICAgIHVybFtrZXldID0gYWRkcmVzcy5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgICAgYWRkcmVzcyA9IGFkZHJlc3Muc2xpY2UoaW5kZXggKyBpbnN0cnVjdGlvblsyXSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdXJsW2tleV0gPSBhZGRyZXNzLnNsaWNlKGluZGV4KTtcbiAgICAgICAgICBhZGRyZXNzID0gYWRkcmVzcy5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKChpbmRleCA9IHBhcnNlLmV4ZWMoYWRkcmVzcykpKSB7XG4gICAgICB1cmxba2V5XSA9IGluZGV4WzFdO1xuICAgICAgYWRkcmVzcyA9IGFkZHJlc3Muc2xpY2UoMCwgaW5kZXguaW5kZXgpO1xuICAgIH1cblxuICAgIHVybFtrZXldID0gdXJsW2tleV0gfHwgKFxuICAgICAgcmVsYXRpdmUgJiYgaW5zdHJ1Y3Rpb25bM10gPyBsb2NhdGlvbltrZXldIHx8ICcnIDogJydcbiAgICApO1xuXG4gICAgLy9cbiAgICAvLyBIb3N0bmFtZSwgaG9zdCBhbmQgcHJvdG9jb2wgc2hvdWxkIGJlIGxvd2VyY2FzZWQgc28gdGhleSBjYW4gYmUgdXNlZCB0b1xuICAgIC8vIGNyZWF0ZSBhIHByb3BlciBgb3JpZ2luYC5cbiAgICAvL1xuICAgIGlmIChpbnN0cnVjdGlvbls0XSkgdXJsW2tleV0gPSB1cmxba2V5XS50b0xvd2VyQ2FzZSgpO1xuICB9XG5cbiAgLy9cbiAgLy8gQWxzbyBwYXJzZSB0aGUgc3VwcGxpZWQgcXVlcnkgc3RyaW5nIGluIHRvIGFuIG9iamVjdC4gSWYgd2UncmUgc3VwcGxpZWRcbiAgLy8gd2l0aCBhIGN1c3RvbSBwYXJzZXIgYXMgZnVuY3Rpb24gdXNlIHRoYXQgaW5zdGVhZCBvZiB0aGUgZGVmYXVsdCBidWlsZC1pblxuICAvLyBwYXJzZXIuXG4gIC8vXG4gIGlmIChwYXJzZXIpIHVybC5xdWVyeSA9IHBhcnNlcih1cmwucXVlcnkpO1xuXG4gIC8vXG4gIC8vIElmIHRoZSBVUkwgaXMgcmVsYXRpdmUsIHJlc29sdmUgdGhlIHBhdGhuYW1lIGFnYWluc3QgdGhlIGJhc2UgVVJMLlxuICAvL1xuICBpZiAoXG4gICAgICByZWxhdGl2ZVxuICAgICYmIGxvY2F0aW9uLnNsYXNoZXNcbiAgICAmJiB1cmwucGF0aG5hbWUuY2hhckF0KDApICE9PSAnLydcbiAgICAmJiAodXJsLnBhdGhuYW1lICE9PSAnJyB8fCBsb2NhdGlvbi5wYXRobmFtZSAhPT0gJycpXG4gICkge1xuICAgIHVybC5wYXRobmFtZSA9IHJlc29sdmUodXJsLnBhdGhuYW1lLCBsb2NhdGlvbi5wYXRobmFtZSk7XG4gIH1cblxuICAvL1xuICAvLyBEZWZhdWx0IHRvIGEgLyBmb3IgcGF0aG5hbWUgaWYgbm9uZSBleGlzdHMuIFRoaXMgbm9ybWFsaXplcyB0aGUgVVJMXG4gIC8vIHRvIGFsd2F5cyBoYXZlIGEgL1xuICAvL1xuICBpZiAodXJsLnBhdGhuYW1lLmNoYXJBdCgwKSAhPT0gJy8nICYmIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpKSB7XG4gICAgdXJsLnBhdGhuYW1lID0gJy8nICsgdXJsLnBhdGhuYW1lO1xuICB9XG5cbiAgLy9cbiAgLy8gV2Ugc2hvdWxkIG5vdCBhZGQgcG9ydCBudW1iZXJzIGlmIHRoZXkgYXJlIGFscmVhZHkgdGhlIGRlZmF1bHQgcG9ydCBudW1iZXJcbiAgLy8gZm9yIGEgZ2l2ZW4gcHJvdG9jb2wuIEFzIHRoZSBob3N0IGFsc28gY29udGFpbnMgdGhlIHBvcnQgbnVtYmVyIHdlJ3JlIGdvaW5nXG4gIC8vIG92ZXJyaWRlIGl0IHdpdGggdGhlIGhvc3RuYW1lIHdoaWNoIGNvbnRhaW5zIG5vIHBvcnQgbnVtYmVyLlxuICAvL1xuICBpZiAoIXJlcXVpcmVkKHVybC5wb3J0LCB1cmwucHJvdG9jb2wpKSB7XG4gICAgdXJsLmhvc3QgPSB1cmwuaG9zdG5hbWU7XG4gICAgdXJsLnBvcnQgPSAnJztcbiAgfVxuXG4gIC8vXG4gIC8vIFBhcnNlIGRvd24gdGhlIGBhdXRoYCBmb3IgdGhlIHVzZXJuYW1lIGFuZCBwYXNzd29yZC5cbiAgLy9cbiAgdXJsLnVzZXJuYW1lID0gdXJsLnBhc3N3b3JkID0gJyc7XG5cbiAgaWYgKHVybC5hdXRoKSB7XG4gICAgaW5kZXggPSB1cmwuYXV0aC5pbmRleE9mKCc6Jyk7XG5cbiAgICBpZiAofmluZGV4KSB7XG4gICAgICB1cmwudXNlcm5hbWUgPSB1cmwuYXV0aC5zbGljZSgwLCBpbmRleCk7XG4gICAgICB1cmwudXNlcm5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC51c2VybmFtZSkpO1xuXG4gICAgICB1cmwucGFzc3dvcmQgPSB1cmwuYXV0aC5zbGljZShpbmRleCArIDEpO1xuICAgICAgdXJsLnBhc3N3b3JkID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwucGFzc3dvcmQpKVxuICAgIH0gZWxzZSB7XG4gICAgICB1cmwudXNlcm5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC5hdXRoKSk7XG4gICAgfVxuXG4gICAgdXJsLmF1dGggPSB1cmwucGFzc3dvcmQgPyB1cmwudXNlcm5hbWUgKyc6JysgdXJsLnBhc3N3b3JkIDogdXJsLnVzZXJuYW1lO1xuICB9XG5cbiAgdXJsLm9yaWdpbiA9IHVybC5wcm90b2NvbCAhPT0gJ2ZpbGU6JyAmJiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSAmJiB1cmwuaG9zdFxuICAgID8gdXJsLnByb3RvY29sICsnLy8nKyB1cmwuaG9zdFxuICAgIDogJ251bGwnO1xuXG4gIC8vXG4gIC8vIFRoZSBocmVmIGlzIGp1c3QgdGhlIGNvbXBpbGVkIHJlc3VsdC5cbiAgLy9cbiAgdXJsLmhyZWYgPSB1cmwudG9TdHJpbmcoKTtcbn1cblxuLyoqXG4gKiBUaGlzIGlzIGNvbnZlbmllbmNlIG1ldGhvZCBmb3IgY2hhbmdpbmcgcHJvcGVydGllcyBpbiB0aGUgVVJMIGluc3RhbmNlIHRvXG4gKiBpbnN1cmUgdGhhdCB0aGV5IGFsbCBwcm9wYWdhdGUgY29ycmVjdGx5LlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBwYXJ0ICAgICAgICAgIFByb3BlcnR5IHdlIG5lZWQgdG8gYWRqdXN0LlxuICogQHBhcmFtIHtNaXhlZH0gdmFsdWUgICAgICAgICAgVGhlIG5ld2x5IGFzc2lnbmVkIHZhbHVlLlxuICogQHBhcmFtIHtCb29sZWFufEZ1bmN0aW9ufSBmbiAgV2hlbiBzZXR0aW5nIHRoZSBxdWVyeSwgaXQgd2lsbCBiZSB0aGUgZnVuY3Rpb25cbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZWQgdG8gcGFyc2UgdGhlIHF1ZXJ5LlxuICogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgV2hlbiBzZXR0aW5nIHRoZSBwcm90b2NvbCwgZG91YmxlIHNsYXNoIHdpbGwgYmVcbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlbW92ZWQgZnJvbSB0aGUgZmluYWwgdXJsIGlmIGl0IGlzIHRydWUuXG4gKiBAcmV0dXJucyB7VVJMfSBVUkwgaW5zdGFuY2UgZm9yIGNoYWluaW5nLlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBzZXQocGFydCwgdmFsdWUsIGZuKSB7XG4gIHZhciB1cmwgPSB0aGlzO1xuXG4gIHN3aXRjaCAocGFydCkge1xuICAgIGNhc2UgJ3F1ZXJ5JzpcbiAgICAgIGlmICgnc3RyaW5nJyA9PT0gdHlwZW9mIHZhbHVlICYmIHZhbHVlLmxlbmd0aCkge1xuICAgICAgICB2YWx1ZSA9IChmbiB8fCBxcy5wYXJzZSkodmFsdWUpO1xuICAgICAgfVxuXG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAncG9ydCc6XG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcblxuICAgICAgaWYgKCFyZXF1aXJlZCh2YWx1ZSwgdXJsLnByb3RvY29sKSkge1xuICAgICAgICB1cmwuaG9zdCA9IHVybC5ob3N0bmFtZTtcbiAgICAgICAgdXJsW3BhcnRdID0gJyc7XG4gICAgICB9IGVsc2UgaWYgKHZhbHVlKSB7XG4gICAgICAgIHVybC5ob3N0ID0gdXJsLmhvc3RuYW1lICsnOicrIHZhbHVlO1xuICAgICAgfVxuXG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2hvc3RuYW1lJzpcbiAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuXG4gICAgICBpZiAodXJsLnBvcnQpIHZhbHVlICs9ICc6JysgdXJsLnBvcnQ7XG4gICAgICB1cmwuaG9zdCA9IHZhbHVlO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdob3N0JzpcbiAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuXG4gICAgICBpZiAocG9ydC50ZXN0KHZhbHVlKSkge1xuICAgICAgICB2YWx1ZSA9IHZhbHVlLnNwbGl0KCc6Jyk7XG4gICAgICAgIHVybC5wb3J0ID0gdmFsdWUucG9wKCk7XG4gICAgICAgIHVybC5ob3N0bmFtZSA9IHZhbHVlLmpvaW4oJzonKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVybC5ob3N0bmFtZSA9IHZhbHVlO1xuICAgICAgICB1cmwucG9ydCA9ICcnO1xuICAgICAgfVxuXG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3Byb3RvY29sJzpcbiAgICAgIHVybC5wcm90b2NvbCA9IHZhbHVlLnRvTG93ZXJDYXNlKCk7XG4gICAgICB1cmwuc2xhc2hlcyA9ICFmbjtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAncGF0aG5hbWUnOlxuICAgIGNhc2UgJ2hhc2gnOlxuICAgICAgaWYgKHZhbHVlKSB7XG4gICAgICAgIHZhciBjaGFyID0gcGFydCA9PT0gJ3BhdGhuYW1lJyA/ICcvJyA6ICcjJztcbiAgICAgICAgdXJsW3BhcnRdID0gdmFsdWUuY2hhckF0KDApICE9PSBjaGFyID8gY2hhciArIHZhbHVlIDogdmFsdWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAndXNlcm5hbWUnOlxuICAgIGNhc2UgJ3Bhc3N3b3JkJzpcbiAgICAgIHVybFtwYXJ0XSA9IGVuY29kZVVSSUNvbXBvbmVudCh2YWx1ZSk7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2F1dGgnOlxuICAgICAgdmFyIGluZGV4ID0gdmFsdWUuaW5kZXhPZignOicpO1xuXG4gICAgICBpZiAofmluZGV4KSB7XG4gICAgICAgIHVybC51c2VybmFtZSA9IHZhbHVlLnNsaWNlKDAsIGluZGV4KTtcbiAgICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwudXNlcm5hbWUpKTtcblxuICAgICAgICB1cmwucGFzc3dvcmQgPSB2YWx1ZS5zbGljZShpbmRleCArIDEpO1xuICAgICAgICB1cmwucGFzc3dvcmQgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC5wYXNzd29yZCkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh2YWx1ZSkpO1xuICAgICAgfVxuICB9XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBydWxlcy5sZW5ndGg7IGkrKykge1xuICAgIHZhciBpbnMgPSBydWxlc1tpXTtcblxuICAgIGlmIChpbnNbNF0pIHVybFtpbnNbMV1dID0gdXJsW2luc1sxXV0udG9Mb3dlckNhc2UoKTtcbiAgfVxuXG4gIHVybC5hdXRoID0gdXJsLnBhc3N3b3JkID8gdXJsLnVzZXJuYW1lICsnOicrIHVybC5wYXNzd29yZCA6IHVybC51c2VybmFtZTtcblxuICB1cmwub3JpZ2luID0gdXJsLnByb3RvY29sICE9PSAnZmlsZTonICYmIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpICYmIHVybC5ob3N0XG4gICAgPyB1cmwucHJvdG9jb2wgKycvLycrIHVybC5ob3N0XG4gICAgOiAnbnVsbCc7XG5cbiAgdXJsLmhyZWYgPSB1cmwudG9TdHJpbmcoKTtcblxuICByZXR1cm4gdXJsO1xufVxuXG4vKipcbiAqIFRyYW5zZm9ybSB0aGUgcHJvcGVydGllcyBiYWNrIGluIHRvIGEgdmFsaWQgYW5kIGZ1bGwgVVJMIHN0cmluZy5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBzdHJpbmdpZnkgT3B0aW9uYWwgcXVlcnkgc3RyaW5naWZ5IGZ1bmN0aW9uLlxuICogQHJldHVybnMge1N0cmluZ30gQ29tcGlsZWQgdmVyc2lvbiBvZiB0aGUgVVJMLlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiB0b1N0cmluZyhzdHJpbmdpZnkpIHtcbiAgaWYgKCFzdHJpbmdpZnkgfHwgJ2Z1bmN0aW9uJyAhPT0gdHlwZW9mIHN0cmluZ2lmeSkgc3RyaW5naWZ5ID0gcXMuc3RyaW5naWZ5O1xuXG4gIHZhciBxdWVyeVxuICAgICwgdXJsID0gdGhpc1xuICAgICwgaG9zdCA9IHVybC5ob3N0XG4gICAgLCBwcm90b2NvbCA9IHVybC5wcm90b2NvbDtcblxuICBpZiAocHJvdG9jb2wgJiYgcHJvdG9jb2wuY2hhckF0KHByb3RvY29sLmxlbmd0aCAtIDEpICE9PSAnOicpIHByb3RvY29sICs9ICc6JztcblxuICB2YXIgcmVzdWx0ID1cbiAgICBwcm90b2NvbCArXG4gICAgKCh1cmwucHJvdG9jb2wgJiYgdXJsLnNsYXNoZXMpIHx8IGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpID8gJy8vJyA6ICcnKTtcblxuICBpZiAodXJsLnVzZXJuYW1lKSB7XG4gICAgcmVzdWx0ICs9IHVybC51c2VybmFtZTtcbiAgICBpZiAodXJsLnBhc3N3b3JkKSByZXN1bHQgKz0gJzonKyB1cmwucGFzc3dvcmQ7XG4gICAgcmVzdWx0ICs9ICdAJztcbiAgfSBlbHNlIGlmICh1cmwucGFzc3dvcmQpIHtcbiAgICByZXN1bHQgKz0gJzonKyB1cmwucGFzc3dvcmQ7XG4gICAgcmVzdWx0ICs9ICdAJztcbiAgfSBlbHNlIGlmIChcbiAgICB1cmwucHJvdG9jb2wgIT09ICdmaWxlOicgJiZcbiAgICBpc1NwZWNpYWwodXJsLnByb3RvY29sKSAmJlxuICAgICFob3N0ICYmXG4gICAgdXJsLnBhdGhuYW1lICE9PSAnLydcbiAgKSB7XG4gICAgLy9cbiAgICAvLyBBZGQgYmFjayB0aGUgZW1wdHkgdXNlcmluZm8sIG90aGVyd2lzZSB0aGUgb3JpZ2luYWwgaW52YWxpZCBVUkxcbiAgICAvLyBtaWdodCBiZSB0cmFuc2Zvcm1lZCBpbnRvIGEgdmFsaWQgb25lIHdpdGggYHVybC5wYXRobmFtZWAgYXMgaG9zdC5cbiAgICAvL1xuICAgIHJlc3VsdCArPSAnQCc7XG4gIH1cblxuICAvL1xuICAvLyBUcmFpbGluZyBjb2xvbiBpcyByZW1vdmVkIGZyb20gYHVybC5ob3N0YCB3aGVuIGl0IGlzIHBhcnNlZC4gSWYgaXQgc3RpbGxcbiAgLy8gZW5kcyB3aXRoIGEgY29sb24sIHRoZW4gYWRkIGJhY2sgdGhlIHRyYWlsaW5nIGNvbG9uIHRoYXQgd2FzIHJlbW92ZWQuIFRoaXNcbiAgLy8gcHJldmVudHMgYW4gaW52YWxpZCBVUkwgZnJvbSBiZWluZyB0cmFuc2Zvcm1lZCBpbnRvIGEgdmFsaWQgb25lLlxuICAvL1xuICBpZiAoaG9zdFtob3N0Lmxlbmd0aCAtIDFdID09PSAnOicgfHwgKHBvcnQudGVzdCh1cmwuaG9zdG5hbWUpICYmICF1cmwucG9ydCkpIHtcbiAgICBob3N0ICs9ICc6JztcbiAgfVxuXG4gIHJlc3VsdCArPSBob3N0ICsgdXJsLnBhdGhuYW1lO1xuXG4gIHF1ZXJ5ID0gJ29iamVjdCcgPT09IHR5cGVvZiB1cmwucXVlcnkgPyBzdHJpbmdpZnkodXJsLnF1ZXJ5KSA6IHVybC5xdWVyeTtcbiAgaWYgKHF1ZXJ5KSByZXN1bHQgKz0gJz8nICE9PSBxdWVyeS5jaGFyQXQoMCkgPyAnPycrIHF1ZXJ5IDogcXVlcnk7XG5cbiAgaWYgKHVybC5oYXNoKSByZXN1bHQgKz0gdXJsLmhhc2g7XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuVXJsLnByb3RvdHlwZSA9IHsgc2V0OiBzZXQsIHRvU3RyaW5nOiB0b1N0cmluZyB9O1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBVUkwgcGFyc2VyIGFuZCBzb21lIGFkZGl0aW9uYWwgcHJvcGVydGllcyB0aGF0IG1pZ2h0IGJlIHVzZWZ1bCBmb3Jcbi8vIG90aGVycyBvciB0ZXN0aW5nLlxuLy9cblVybC5leHRyYWN0UHJvdG9jb2wgPSBleHRyYWN0UHJvdG9jb2w7XG5VcmwubG9jYXRpb24gPSBsb2xjYXRpb247XG5VcmwudHJpbUxlZnQgPSB0cmltTGVmdDtcblVybC5xcyA9IHFzO1xuXG5tb2R1bGUuZXhwb3J0cyA9IFVybDtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuam9pbiA9IGV4cG9ydHMuZ2V0UXVlcnlQYXJhbXMgPSBleHBvcnRzLndpdGhRdWVyeVBhcmFtcyA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vZW5zdXJlXCIpO1xuY29uc3QgcXNfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwicXNcIikpO1xuY29uc3QgdXJsX3BhcnNlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInVybC1wYXJzZVwiKSk7XG4vKipcbiAqIEhlbHBlciB0byBjcmVhdGUgYSBuZXcgVVJMIGJ5IGFwcGVuZGluZyBwYXJhbWV0ZXJzIHRvIGEgYmFzZSBVUkwuXG4gKlxuICogVGhlIGlucHV0IFVSTCBtYXkgb3IgbWF5IG5vdCBoYXZpbmcgZXhpc3RpbmcgcGFyYW1ldGVycy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiAvLyBSZXR1cm5zIGBcIi9zb21lQXBpL3NvbWVFbmRwb2ludD90b2tlbj1hc2RmJmxpbWl0PTVcImBcbiAqIGxldCB1cmwgPSB3aXRoUXVlcnlQYXJhbXMoXCIvc29tZUFwaS9zb21lRW5kcG9pbnRcIiwge3Rva2VuOiBcImFzZGZcIiwgbGltaXQ6IDV9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiB3aXRoUXVlcnlQYXJhbXModXJsLCBwYXJhbXMpIHtcbiAgICBpZiAoIXBhcmFtcykge1xuICAgICAgICByZXR1cm4gdXJsO1xuICAgIH1cbiAgICBjb25zdCBwYXJzZWRVcmwgPSAoMCwgdXJsX3BhcnNlXzEuZGVmYXVsdCkodXJsKTtcbiAgICAvLyBNZXJnZSB0aGUgcGFyYW1zIHRvZ2V0aGVyXG4gICAgY29uc3QgdXBkYXRlZFBhcmFtcyA9IE9iamVjdC5hc3NpZ24oe30sIHFzXzEuZGVmYXVsdC5wYXJzZShwYXJzZWRVcmwucXVlcnksIHsgaWdub3JlUXVlcnlQcmVmaXg6IHRydWUgfSksIHBhcmFtcyk7XG4gICAgcGFyc2VkVXJsLnNldCgncXVlcnknLCBxc18xLmRlZmF1bHQuc3RyaW5naWZ5KEpTT04ucGFyc2UoSlNPTi5zdHJpbmdpZnkodXBkYXRlZFBhcmFtcykpLCB7IGFkZFF1ZXJ5UHJlZml4OiB0cnVlIH0pKTtcbiAgICByZXR1cm4gcGFyc2VkVXJsLnRvU3RyaW5nKCk7XG59XG5leHBvcnRzLndpdGhRdWVyeVBhcmFtcyA9IHdpdGhRdWVyeVBhcmFtcztcbi8qKlxuICogSGVscGVyIHRvIHRha2UgYSBVUkwgc3RyaW5nIGFuZCByZXR1cm4gdGhlIHBhcmFtZXRlcnMgKGlmIGFueSkgYXMgYSBKYXZhU2NyaXB0IG9iamVjdC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiAvLyBSZXR1cm5zIGB7dG9rZW46IFwiYXNkZlwiLCBsaW1pdDogXCI1XCJ9YFxuICogbGV0IHBhcmFtcyA9IGdldFF1ZXJ5UGFyYW1zKFwiL3NvbWVBcGkvc29tZUVuZHBvaW50P3Rva2VuPWFzZGYmbGltaXQ9NVwiKTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBnZXRRdWVyeVBhcmFtcyh1cmwpIHtcbiAgICBjb25zdCBwYXJzZWRVcmwgPSAoMCwgdXJsX3BhcnNlXzEuZGVmYXVsdCkodXJsKTtcbiAgICAvLyBNZXJnZSB0aGUgcGFyYW1zIHRvZ2V0aGVyXG4gICAgcmV0dXJuIHFzXzEuZGVmYXVsdC5wYXJzZShwYXJzZWRVcmwucXVlcnksIHsgaWdub3JlUXVlcnlQcmVmaXg6IHRydWUgfSk7XG59XG5leHBvcnRzLmdldFF1ZXJ5UGFyYW1zID0gZ2V0UXVlcnlQYXJhbXM7XG4vKipcbiAqIEpvaW5zIGFsbCB0aGUgdG9rZW5zIGludG8gYSBzaW5nbGUgVVJMIHN0cmluZyBzZXBhcmF0ZWQgYnkgJy8nLiBaZXJvIGxlbmd0aCB0b2tlbnMgY2F1c2UgZXJyb3JzLlxuICogQHBhcmFtIHRva2VucyBaZXJvIG9yIG1vcmUgdG9rZW5zIHRvIGJlIGNvbWJpbmVkLiBJZiB0b2tlbiBkb2Vzbid0IGVuZCB3aXRoICcvJywgb25lIHdpbGwgYmUgYWRkZWQgYXMgdGhlIHNlcGFyYXRvclxuICovXG5mdW5jdGlvbiBqb2luKC4uLnRva2Vucykge1xuICAgIGlmICghdG9rZW5zIHx8ICF0b2tlbnMubGVuZ3RoKSB7XG4gICAgICAgIHJldHVybiAnJztcbiAgICB9XG4gICAgY29uc3QgY29tYmluZWRUb2tlbnMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHRva2VuIG9mIHRva2Vucykge1xuICAgICAgICAoMCwgZW5zdXJlXzEuZW5zdXJlTm9uRW1wdHlTdHJpbmcpKHRva2VuKTtcbiAgICAgICAgaWYgKGNvbWJpbmVkVG9rZW5zLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgY29tYmluZWRUb2tlbnMucHVzaCh0b2tlbik7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAvLyBFbnN1cmUgdG9rZW5zIChvdGhlciB0aGFuIHRoZSBmaXJzdCkgZG9uJ3QgaGF2ZSBsZWFkaW5nIHNsYXNoZXNcbiAgICAgICAgICAgIGNvbWJpbmVkVG9rZW5zLnB1c2godG9rZW4ucmVwbGFjZSgvXlxcLysvLCAnJykpO1xuICAgICAgICB9XG4gICAgICAgIGlmICghdG9rZW4uZW5kc1dpdGgoJy8nKSkge1xuICAgICAgICAgICAgY29tYmluZWRUb2tlbnMucHVzaCgnLycpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGNvbWJpbmVkID0gY29tYmluZWRUb2tlbnMuam9pbignJyk7XG4gICAgaWYgKCF0b2tlbnNbdG9rZW5zLmxlbmd0aCAtIDFdLmVuZHNXaXRoKCcvJykpIHtcbiAgICAgICAgLy8gVXNlciBkaWRuJ3QgcHJvdmlkZSB0b2tlbiB3aXRoIC8sIHN0cmlwIG91dCB0aGUgbGFzdCBvbmVcbiAgICAgICAgcmV0dXJuIGNvbWJpbmVkLnNsaWNlKDAsIGNvbWJpbmVkLmxlbmd0aCAtIDEpO1xuICAgIH1cbiAgICByZXR1cm4gY29tYmluZWQ7XG59XG5leHBvcnRzLmpvaW4gPSBqb2luO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5nZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlciA9IGV4cG9ydHMudW50cmFuc2Zvcm1LZXlzID0gZXhwb3J0cy51bnRyYW5zZm9ybUJvZHkgPSBleHBvcnRzLnRyYW5zZm9ybUJvZHkgPSBleHBvcnRzLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIgPSB2b2lkIDA7XG5jb25zdCBjbG9uZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJjbG9uZVwiKSk7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IHNjaGVtYV8xID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzIgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCB1cmxfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuZnVuY3Rpb24gZ2VuZXJhdGVQYXJhbU1hcChrZXlzLCBuYW1lVG9WYWx1ZU1hcCwgb3B0aW9uYWxOYW1lcykge1xuICAgIGNvbnN0IG1hcCA9IHt9O1xuICAgIGtleXMuZm9yRWFjaChrZXkgPT4ge1xuICAgICAgICBsZXQgdmFsID0gbmFtZVRvVmFsdWVNYXBba2V5XTtcbiAgICAgICAgaWYgKHR5cGVvZiB2YWwgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBpZiAob3B0aW9uYWxOYW1lcyAmJiBvcHRpb25hbE5hbWVzLmhhcyhrZXkpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gTmV2ZXIgcGFzcyB1bmRlZmluZWQ7XG4gICAgICAgICAgICB2YWwgPSAnJztcbiAgICAgICAgfVxuICAgICAgICBtYXBba2V5XSA9IHZhbDtcbiAgICB9KTtcbiAgICByZXR1cm4gbWFwO1xufVxuZnVuY3Rpb24gZ2VuZXJhdGVRdWVyeVBhcmFtTWFwKGtleXMsIG5hbWVUb1ZhbHVlTWFwLCBvcHRpb25hbE5hbWVzKSB7XG4gICAgY29uc3QgbWFwID0ge307XG4gICAga2V5cy5mb3JFYWNoKGtleSA9PiB7XG4gICAgICAgIGxldCB2YWwgPSBuYW1lVG9WYWx1ZU1hcFtrZXldO1xuICAgICAgICBpZiAodHlwZW9mIHZhbCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIGlmIChvcHRpb25hbE5hbWVzICYmIG9wdGlvbmFsTmFtZXMuaGFzKGtleSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBOZXZlciBwYXNzIHVuZGVmaW5lZDtcbiAgICAgICAgICAgIHZhbCA9ICcnO1xuICAgICAgICB9XG4gICAgICAgIG1hcFtrZXldID0gZW5jb2RlVVJJQ29tcG9uZW50KFN0cmluZyh2YWwpKTtcbiAgICB9KTtcbiAgICByZXR1cm4gbWFwO1xufVxuLy8gQSBxdWljayBpbXBsZW1lbmF0aW9uIG9mIHN0cmluZy10ZW1wbGF0ZS4gTmVlZCB0byByZW1vdmUgdGhlIHBhY2thZ2UgYmVjYXVzZSBpdCB1c2VzIHRoZVxuLy8gYG5ldyBGdW5jdGlvbig8Y29kZT4pYCBzeW50YXguXG5mdW5jdGlvbiBmb3JtYXRTdHJpbmcodGVtcGxhdGUsIHBhcmFtcykge1xuICAgIGxldCByZXN1bHQgPSB0ZW1wbGF0ZTtcbiAgICBmb3IgKGNvbnN0IFtrZXksIHZhbHVlXSBvZiBPYmplY3QuZW50cmllcyhwYXJhbXMpKSB7XG4gICAgICAgIHJlc3VsdCA9IHJlc3VsdC5yZXBsYWNlKGB7JHtrZXl9fWAsIHZhbHVlKTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbn1cbmZ1bmN0aW9uIGdlbmVyYXRlUmVxdWVzdEhhbmRsZXIocmVxdWVzdCwgcGFyYW1ldGVycykge1xuICAgIGNvbnN0IHsgdXJsLCBxdWVyeVBhcmFtcywgbmFtZU1hcHBpbmc6IHBhcmFtTmFtZU1hcHBpbmcsIGJvZHlUZW1wbGF0ZSwgYm9keVBhcmFtcywgbWV0aG9kLCBoZWFkZXJzLCB0cmFuc2Zvcm1zLCB9ID0gcmVxdWVzdDtcbiAgICAvLyBHZW5lcmF0ZSBhIG1hcCBmcm9tIGluZGV4IHRvIG5hbWUgdGhhdCB3ZSB3aWxsIHVzZSB0byBiaW5kIGFyZ3MgdG8gdGhlIGFwcHJvcHJpYXRlIHNwb3RzLlxuICAgIGNvbnN0IGluZGV4VG9OYW1lTWFwID0gbmV3IE1hcCgpO1xuICAgIGNvbnN0IG5hbWVzID0gbmV3IFNldCgpO1xuICAgIGNvbnN0IG9wdGlvbmFsTmFtZXMgPSBuZXcgU2V0KCk7XG4gICAgLy8gVE9ETzogUmVtb3ZlIHRoaXMgY2FzdCBvbmNlIFRTIHVuZGVyc3RhbmRzIGFuIGFycmF5IG9mIHNpemUgMCBpbiB0aGUgdHlwZWRlZi5cbiAgICBwYXJhbWV0ZXJzLmZvckVhY2goKGFyZywgaW5kZXgpID0+IHtcbiAgICAgICAgLy8gQ29udmVydCBwYXJhbWV0ZXIgbmFtZSB0byBpbnRlcm5hbCBuYW1lLCBpZiBuZWNlc3NhcnkuXG4gICAgICAgIGNvbnN0IG5hbWUgPSAocGFyYW1OYW1lTWFwcGluZyAmJiBwYXJhbU5hbWVNYXBwaW5nW2FyZy5uYW1lXSkgfHwgYXJnLm5hbWU7XG4gICAgICAgIGlmIChuYW1lcy5oYXMobmFtZSkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgRHVwbGljYXRlIG5hbWUgJHtuYW1lfSBkZXRlY3RlZGApO1xuICAgICAgICB9XG4gICAgICAgIG5hbWVzLmFkZChuYW1lKTtcbiAgICAgICAgaWYgKGFyZy5vcHRpb25hbCkge1xuICAgICAgICAgICAgb3B0aW9uYWxOYW1lcy5hZGQobmFtZSk7XG4gICAgICAgIH1cbiAgICAgICAgaW5kZXhUb05hbWVNYXAuc2V0KGluZGV4LCBuYW1lKTtcbiAgICB9KTtcbiAgICBjb25zdCBoYXNRdWVyeVBhcmFtcyA9IEJvb2xlYW4ocXVlcnlQYXJhbXMgJiYgcXVlcnlQYXJhbXMubGVuZ3RoKTtcbiAgICBjb25zdCBoYXNCb2R5UGFyYW1zID0gQm9vbGVhbihib2R5UGFyYW1zICYmIGJvZHlQYXJhbXMubGVuZ3RoKTtcbiAgICByZXR1cm4gZnVuY3Rpb24gcmVxdWVzdEhhbmRsZXIocGFyYW1zKSB7XG4gICAgICAgIGNvbnN0IG5hbWVNYXBwaW5nID0ge307XG4gICAgICAgIHBhcmFtcy5mb3JFYWNoKChwYXJhbSwgaW5kZXgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHBhcmFtTmFtZSA9ICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKGluZGV4VG9OYW1lTWFwLmdldChpbmRleCkpO1xuICAgICAgICAgICAgY29uc3QgcGFyYW1UcmFuc2Zvcm0gPSB0cmFuc2Zvcm1zID8gdHJhbnNmb3Jtc1twYXJhbU5hbWVdIDogdW5kZWZpbmVkO1xuICAgICAgICAgICAgaWYgKHBhcmFtVHJhbnNmb3JtKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdHJhbnNmb3JtUmVzdWx0ID0gcGFyYW1UcmFuc2Zvcm0ocGFyYW0pO1xuICAgICAgICAgICAgICAgIGlmICh0cmFuc2Zvcm1SZXN1bHQgJiYgdHlwZW9mIHRyYW5zZm9ybVJlc3VsdCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gTWVyZ2UgdGhlc2UgcmVzdWx0cyBpbnRvIHRoZSBuYW1lIG1hcHBpbmcgc2luY2Ugd2UgYXJlIHNwbGF5aW5nIG91dCByZXN1bHRzLlxuICAgICAgICAgICAgICAgICAgICBPYmplY3QuYXNzaWduKG5hbWVNYXBwaW5nLCB0cmFuc2Zvcm1SZXN1bHQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgbmFtZU1hcHBpbmdbcGFyYW1OYW1lXSA9IHRyYW5zZm9ybVJlc3VsdDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBuYW1lTWFwcGluZ1twYXJhbU5hbWVdID0gcGFyYW07XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICAvLyBXZSBkb24ndCBrbm93IGEgcHJpb3JpIHdoaWNoIHBhcmFtcyBhcmUgdXNlZCB3aXRoaW4gdGhlIFVSTCwgc28gZ2VuZXJhdGUgYSBtYXAgZm9yIGFsbCBvZiB0aGVtLlxuICAgICAgICBjb25zdCBiYXNlVXJsID0gZm9ybWF0U3RyaW5nKHVybCwgZ2VuZXJhdGVRdWVyeVBhcmFtTWFwKE9iamVjdC5rZXlzKG5hbWVNYXBwaW5nKSwgbmFtZU1hcHBpbmcpKTtcbiAgICAgICAgY29uc3QgZnVsbFVybCA9IGhhc1F1ZXJ5UGFyYW1zXG4gICAgICAgICAgICA/ICgwLCB1cmxfMS53aXRoUXVlcnlQYXJhbXMpKGJhc2VVcmwsIGdlbmVyYXRlUXVlcnlQYXJhbU1hcCgoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShxdWVyeVBhcmFtcyksIG5hbWVNYXBwaW5nLCBvcHRpb25hbE5hbWVzKSlcbiAgICAgICAgICAgIDogYmFzZVVybDtcbiAgICAgICAgbGV0IGJvZHk7XG4gICAgICAgIGlmIChib2R5VGVtcGxhdGUpIHtcbiAgICAgICAgICAgIGJvZHkgPSAoMCwgY2xvbmVfMS5kZWZhdWx0KShib2R5VGVtcGxhdGUpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChoYXNCb2R5UGFyYW1zKSB7XG4gICAgICAgICAgICBjb25zdCBjdXJyZW50Qm9keVBhcmFtcyA9IGdlbmVyYXRlUGFyYW1NYXAoKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoYm9keVBhcmFtcyksIG5hbWVNYXBwaW5nLCBvcHRpb25hbE5hbWVzKTtcbiAgICAgICAgICAgIC8vIE1lcmdlIHRoZSBwYXJhbSBpZiBuZWVkZWQuXG4gICAgICAgICAgICBib2R5ID0gYm9keSA/IHsgLi4uYm9keSwgLi4uY3VycmVudEJvZHlQYXJhbXMgfSA6IGN1cnJlbnRCb2R5UGFyYW1zO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICB1cmw6IGZ1bGxVcmwsXG4gICAgICAgICAgICBtZXRob2QsXG4gICAgICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgICAgICAgQWNjZXB0OiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgICAgICAgICAuLi5oZWFkZXJzLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGJvZHk6IGJvZHkgPyBKU09OLnN0cmluZ2lmeShib2R5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgfTtcbiAgICB9O1xufVxuZXhwb3J0cy5nZW5lcmF0ZVJlcXVlc3RIYW5kbGVyID0gZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcjtcbmZ1bmN0aW9uIG1hcEtleXMob2JqLCBzY2hlbWEpIHtcbiAgICBpZiAoIShzY2hlbWEgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSkge1xuICAgICAgICByZXR1cm4gb2JqO1xuICAgIH1cbiAgICBjb25zdCB7IHByb3BlcnRpZXMgfSA9IHNjaGVtYTtcbiAgICAvLyBMb29rIGF0IHRoZSBwcm9wZXJ0aWVzIG9mIHRoZSBzY2hlbWEgYW5kIGludmVydCBhbnkga2V5cyBpZiBwcmVzZW50LlxuICAgIGNvbnN0IHJlbWFwcGVkS2V5cyA9IG5ldyBNYXAoKTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBwcm9wZXJ0aWVzKSB7XG4gICAgICAgIGlmIChwcm9wZXJ0aWVzLmhhc093blByb3BlcnR5KGtleSkgJiYgcHJvcGVydGllc1trZXldLmZyb21LZXkpIHtcbiAgICAgICAgICAgIGNvbnN0IGZyb21LZXkgPSAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShwcm9wZXJ0aWVzW2tleV0uZnJvbUtleSk7XG4gICAgICAgICAgICByZW1hcHBlZEtleXMuc2V0KGZyb21LZXksIFsuLi4ocmVtYXBwZWRLZXlzLmdldChmcm9tS2V5KSB8fCBbXSksIGtleV0pO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHJlbWFwcGVkT2JqZWN0ID0ge307XG4gICAgZm9yIChjb25zdCBrZXkgaW4gb2JqKSB7XG4gICAgICAgIGlmICghb2JqLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG1hcHBlZEtleXMgPSByZW1hcHBlZEtleXMuZ2V0KGtleSkgfHwgW2tleV07XG4gICAgICAgIGZvciAoY29uc3QgbmV3S2V5IG9mIG1hcHBlZEtleXMpIHtcbiAgICAgICAgICAgIGlmICghc2NoZW1hLnByb3BlcnRpZXNbbmV3S2V5XSAmJiAhc2NoZW1hLmluY2x1ZGVVbmtub3duUHJvcGVydGllcykge1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IG1hcHBlZEtleXMubGVuZ3RoID4gMSA/ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkob2JqW2tleV0pIDogb2JqW2tleV07XG4gICAgICAgICAgICBjb25zdCBrZXlTY2hlbWEgPSBzY2hlbWEucHJvcGVydGllc1tuZXdLZXldO1xuICAgICAgICAgICAgY29uc3QgY3VycmVudFZhbHVlID0gcmVtYXBwZWRPYmplY3RbbmV3S2V5XTtcbiAgICAgICAgICAgIGlmIChBcnJheS5pc0FycmF5KGN1cnJlbnRWYWx1ZSkgJiYgKDAsIHNjaGVtYV8xLmlzQXJyYXkpKGtleVNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IGN1cnJlbnRWYWx1ZS5tYXAodmFsID0+IG1hcEtleXModmFsLCBrZXlTY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2UgaWYgKHR5cGVvZiBjdXJyZW50VmFsdWUgPT09ICdvYmplY3QnICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hKSkge1xuICAgICAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBtYXBLZXlzKGN1cnJlbnRWYWx1ZSwga2V5U2NoZW1hKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVtYXBwZWRPYmplY3Q7XG59XG5mdW5jdGlvbiB0cmFuc2Zvcm1Cb2R5KGJvZHksIHNjaGVtYSkge1xuICAgIGlmICgoMCwgc2NoZW1hXzEuaXNBcnJheSkoc2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYS5pdGVtcykpIHtcbiAgICAgICAgY29uc3Qgb2JqZWN0cyA9IGJvZHk7XG4gICAgICAgIGNvbnN0IG1hcHBlZE9ianMgPSBvYmplY3RzLm1hcChvYmogPT4gbWFwS2V5cyhvYmosIHNjaGVtYS5pdGVtcykpO1xuICAgICAgICByZXR1cm4gbWFwcGVkT2JqcztcbiAgICB9XG4gICAgaWYgKCgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkge1xuICAgICAgICByZXR1cm4gbWFwS2V5cyhib2R5LCBzY2hlbWEpO1xuICAgIH1cbiAgICByZXR1cm4gYm9keTtcbn1cbmV4cG9ydHMudHJhbnNmb3JtQm9keSA9IHRyYW5zZm9ybUJvZHk7XG5mdW5jdGlvbiBnZXRVbm1hcEtleUxvb2t1cChzY2hlbWEpIHtcbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBuZXcgTWFwKCk7XG4gICAgaWYgKCEoc2NoZW1hICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkpIHtcbiAgICAgICAgcmV0dXJuIHJlbWFwcGVkS2V5cztcbiAgICB9XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzIH0gPSBzY2hlbWE7XG4gICAgZm9yIChjb25zdCBrZXkgaW4gcHJvcGVydGllcykge1xuICAgICAgICBpZiAocHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShrZXkpICYmIHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KSB7XG4gICAgICAgICAgICBjb25zdCBmcm9tS2V5ID0gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1trZXldLmZyb21LZXkpO1xuICAgICAgICAgICAgcmVtYXBwZWRLZXlzLnNldChrZXksIGZyb21LZXkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiByZW1hcHBlZEtleXM7XG59XG5mdW5jdGlvbiB1bm1hcEtleXMob2JqLCBzY2hlbWEpIHtcbiAgICBpZiAoIShzY2hlbWEgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSkge1xuICAgICAgICByZXR1cm4gb2JqO1xuICAgIH1cbiAgICAvLyBMb29rIGF0IHRoZSBwcm9wZXJ0aWVzIG9mIHRoZSBzY2hlbWEgYW5kIGludmVydCBhbnkga2V5cyBpZiBwcmVzZW50LlxuICAgIGNvbnN0IHJlbWFwcGVkS2V5cyA9IGdldFVubWFwS2V5TG9va3VwKHNjaGVtYSk7XG4gICAgY29uc3QgcmVtYXBwZWRPYmplY3QgPSB7fTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBvYmopIHtcbiAgICAgICAgaWYgKCFvYmouaGFzT3duUHJvcGVydHkoa2V5KSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbmV3S2V5ID0gcmVtYXBwZWRLZXlzLmdldChrZXkpIHx8IGtleTtcbiAgICAgICAgaWYgKCFzY2hlbWEucHJvcGVydGllc1trZXldICYmICFzY2hlbWEuaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShvYmpba2V5XSk7XG4gICAgICAgIGNvbnN0IGtleVNjaGVtYSA9IHNjaGVtYS5wcm9wZXJ0aWVzW2tleV07XG4gICAgICAgIGNvbnN0IGN1cnJlbnRWYWx1ZSA9IHJlbWFwcGVkT2JqZWN0W25ld0tleV07XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGN1cnJlbnRWYWx1ZSkgJiYgKDAsIHNjaGVtYV8xLmlzQXJyYXkpKGtleVNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gY3VycmVudFZhbHVlLm1hcCh2YWwgPT4gdW5tYXBLZXlzKHZhbCwga2V5U2NoZW1hLml0ZW1zKSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodHlwZW9mIGN1cnJlbnRWYWx1ZSA9PT0gJ29iamVjdCcgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEpKSB7XG4gICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gdW5tYXBLZXlzKGN1cnJlbnRWYWx1ZSwga2V5U2NoZW1hKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVtYXBwZWRPYmplY3Q7XG59XG5mdW5jdGlvbiB1bnRyYW5zZm9ybUJvZHkoYm9keSwgc2NoZW1hKSB7XG4gICAgaWYgKCgwLCBzY2hlbWFfMS5pc0FycmF5KShzY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hLml0ZW1zKSkge1xuICAgICAgICBjb25zdCBvYmplY3RzID0gYm9keTtcbiAgICAgICAgY29uc3QgbWFwcGVkT2JqcyA9IG9iamVjdHMubWFwKG9iaiA9PiB1bm1hcEtleXMob2JqLCBzY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgcmV0dXJuIG1hcHBlZE9ianM7XG4gICAgfVxuICAgIGlmICgoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpIHtcbiAgICAgICAgcmV0dXJuIHVubWFwS2V5cyhib2R5LCBzY2hlbWEpO1xuICAgIH1cbiAgICByZXR1cm4gYm9keTtcbn1cbmV4cG9ydHMudW50cmFuc2Zvcm1Cb2R5ID0gdW50cmFuc2Zvcm1Cb2R5O1xuLyoqXG4gKiBSZXZlcnNlcyB0aGUgdHJhbnNmb3JtYXRpb24gb2Ygc2NoZW1hIG9iamVjdCBrZXlzIHRvIHRoZSB2YWx1ZXMgZXhwZWN0ZWQgYnkgdGhlIHBhY2suXG4gKiBVc2VmdWwgd2hlbiBwYXNzaW5nIGluIGEgbGlzdCBvZiBrZXlzIGZyb20gQ29kYSAtPiBQYWNrLCBzdWNoIGFzIHdoZW4gc2VuZGluZyB0aGUgYWdncmVnYXRlZFxuICogc3luYyB0YWJsZSB1cGRhdGUgcGF5bG9hZC5cbiAqL1xuZnVuY3Rpb24gdW50cmFuc2Zvcm1LZXlzKGtleXMsIHNjaGVtYSkge1xuICAgIGNvbnN0IHNjaGVtYU9iamVjdCA9ICgwLCBzY2hlbWFfMS5pc0FycmF5KShzY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hLml0ZW1zKSA/IHNjaGVtYS5pdGVtcyA6IHNjaGVtYTtcbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBnZXRVbm1hcEtleUxvb2t1cChzY2hlbWFPYmplY3QpO1xuICAgIHJldHVybiBrZXlzLm1hcChrZXkgPT4gcmVtYXBwZWRLZXlzLmdldChrZXkpIHx8IGtleSk7XG59XG5leHBvcnRzLnVudHJhbnNmb3JtS2V5cyA9IHVudHJhbnNmb3JtS2V5cztcbmZ1bmN0aW9uIGdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKHJlc3BvbnNlKSB7XG4gICAgY29uc3QgeyBwcm9qZWN0S2V5IH0gPSByZXNwb25zZTtcbiAgICByZXR1cm4gZnVuY3Rpb24gb2JqZWN0UmVzcG9uc2VIYW5kbGVyKHJlc3ApIHtcbiAgICAgICAgY29uc3QgeyBib2R5IH0gPSByZXNwO1xuICAgICAgICBpZiAodHlwZW9mIGJvZHkgIT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAvLyBUaGlzIGlzIGFuIGVycm9yLCB3ZSdsbCBmbGFnIGl0IGR1cmluZyB2YWxpZGF0aW9uLlxuICAgICAgICAgICAgcmV0dXJuIGJvZHk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgcHJvamVjdGVkQm9keSA9IHByb2plY3RLZXkgPyBib2R5W3Byb2plY3RLZXldIDogYm9keTtcbiAgICAgICAgcmV0dXJuIHByb2plY3RlZEJvZHk7XG4gICAgfTtcbn1cbmV4cG9ydHMuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIgPSBnZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEgPSBleHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucyA9IGV4cG9ydHMubWFrZUVtcHR5Rm9ybXVsYSA9IGV4cG9ydHMubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEgPSBleHBvcnRzLm1ha2VEeW5hbWljU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlU3luY1RhYmxlTGVnYWN5ID0gZXhwb3J0cy5tYWtlU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlT2JqZWN0Rm9ybXVsYSA9IGV4cG9ydHMubWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyA9IGV4cG9ydHMuc2ltcGxlQXV0b2NvbXBsZXRlID0gZXhwb3J0cy5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSA9IGV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cyA9IGV4cG9ydHMubWFrZUZvcm11bGEgPSBleHBvcnRzLm1ha2VTdHJpbmdGb3JtdWxhID0gZXhwb3J0cy5tYWtlTnVtZXJpY0Zvcm11bGEgPSBleHBvcnRzLlVwZGF0ZU91dGNvbWUgPSBleHBvcnRzLmlzU3luY1BhY2tGb3JtdWxhID0gZXhwb3J0cy5pc1N0cmluZ1BhY2tGb3JtdWxhID0gZXhwb3J0cy5pc09iamVjdFBhY2tGb3JtdWxhID0gZXhwb3J0cy5jaGVjayA9IGV4cG9ydHMubWFrZVVzZXJWaXNpYmxlRXJyb3IgPSBleHBvcnRzLm1ha2VGaWxlQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VGaWxlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSW1hZ2VBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUltYWdlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSHRtbEFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSHRtbFBhcmFtZXRlciA9IGV4cG9ydHMubWFrZURhdGVBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZURhdGVQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VCb29sZWFuQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VCb29sZWFuUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlTnVtZXJpY1BhcmFtZXRlciA9IGV4cG9ydHMubWFrZVN0cmluZ0FycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlU3RyaW5nUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlUGFyYW1ldGVyID0gZXhwb3J0cy53cmFwR2V0U2NoZW1hID0gZXhwb3J0cy53cmFwTWV0YWRhdGFGdW5jdGlvbiA9IGV4cG9ydHMuaXNEeW5hbWljU3luY1RhYmxlID0gZXhwb3J0cy5pc1VzZXJWaXNpYmxlRXJyb3IgPSBleHBvcnRzLlJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IgPSBleHBvcnRzLk1pc3NpbmdTY29wZXNFcnJvciA9IGV4cG9ydHMuU3RhdHVzQ29kZUVycm9yID0gZXhwb3J0cy5Vc2VyVmlzaWJsZUVycm9yID0gdm9pZCAwO1xuY29uc3QgYXBpX3R5cGVzXzEgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18zID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzQgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfNSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc182ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgc2NoZW1hXzEgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfMiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBhcGlfdHlwZXNfNyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc184ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgb2JqZWN0X3V0aWxzXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL29iamVjdF91dGlsc1wiKTtcbmNvbnN0IGVuc3VyZV8yID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBhcGlfdHlwZXNfOSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGhhbmRsZXJfdGVtcGxhdGVzXzEgPSByZXF1aXJlKFwiLi9oYW5kbGVyX3RlbXBsYXRlc1wiKTtcbmNvbnN0IGhhbmRsZXJfdGVtcGxhdGVzXzIgPSByZXF1aXJlKFwiLi9oYW5kbGVyX3RlbXBsYXRlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18xMCA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18xMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IG9iamVjdF91dGlsc18yID0gcmVxdWlyZShcIi4vaGVscGVycy9vYmplY3RfdXRpbHNcIik7XG5jb25zdCBzY2hlbWFfMyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV80ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzUgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfNiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IGFwaV90eXBlc18xMiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBhcGlfdHlwZXNfMTMgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBzY2hlbWFfNyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbi8qKlxuICogQW4gZXJyb3Igd2hvc2UgbWVzc2FnZSB3aWxsIGJlIHNob3duIHRvIHRoZSBlbmQgdXNlciBpbiB0aGUgVUkgd2hlbiBpdCBvY2N1cnMuXG4gKiBJZiBhbiBlcnJvciBpcyBlbmNvdW50ZXJlZCBpbiBhIGZvcm11bGEgYW5kIHlvdSB3YW50IHRvIGRlc2NyaWJlIHRoZSBlcnJvclxuICogdG8gdGhlIGVuZCB1c2VyLCB0aHJvdyBhIFVzZXJWaXNpYmxlRXJyb3Igd2l0aCBhIHVzZXItZnJpZW5kbHkgbWVzc2FnZVxuICogYW5kIHRoZSBDb2RhIFVJIHdpbGwgZGlzcGxheSB0aGUgbWVzc2FnZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBpZiAoIXVybC5zdGFydHNXaXRoKFwiaHR0cHM6Ly9cIikpIHtcbiAqICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcIlBsZWFzZSBwcm92aWRlIGEgdmFsaWQgdXJsLlwiKTtcbiAqIH1cbiAqIGBgYFxuICpcbiAqIEBzZWVcbiAqIC0gW0hhbmRsaW5nIGVycm9ycyAtIFVzZXItdmlzaWJsZSBlcnJvcnNdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2FkdmFuY2VkL2Vycm9ycy8jdXNlci12aXNpYmxlLWVycm9ycylcbiAqL1xuY2xhc3MgVXNlclZpc2libGVFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKipcbiAgICAgKiBVc2UgdG8gY29uc3RydWN0IGEgdXNlci12aXNpYmxlIGVycm9yLlxuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UsIGludGVybmFsRXJyb3IpIHtcbiAgICAgICAgc3VwZXIobWVzc2FnZSk7XG4gICAgICAgIC8qKiBAaGlkZGVuICovXG4gICAgICAgIHRoaXMuaXNVc2VyVmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMuaW50ZXJuYWxFcnJvciA9IGludGVybmFsRXJyb3I7XG4gICAgfVxufVxuZXhwb3J0cy5Vc2VyVmlzaWJsZUVycm9yID0gVXNlclZpc2libGVFcnJvcjtcbi8vIFN0YXR1c0NvZGVFcnJvciBpcyBhIHNpbXBsZSB2ZXJzaW9uIG9mIFN0YXR1c0NvZGVFcnJvciBpbiByZXF1ZXN0LXByb21pc2UgdG8ga2VlcCBiYWNrd2FyZHMgY29tcGF0aWJpbGl0eS5cbi8vIFRoaXMgdHJpZXMgdG8gcmVwbGljYXRlIGl0cyBleGFjdCBzdHJ1Y3R1cmUsIG1hc3NhZ2luZyBhcyBuZWNlc3NhcnkgdG8gaGFuZGxlIHRoZSB2YXJpb3VzIHRyYW5zZm9ybXNcbi8vIGluIG91ciBzdGFjay5cbi8vXG4vLyBodHRwczovL2dpdGh1Yi5jb20vcmVxdWVzdC9wcm9taXNlLWNvcmUvYmxvYi9tYXN0ZXIvbGliL2Vycm9ycy5qcyNMMjJcbi8qKlxuICogQW4gZXJyb3IgdGhhdCB3aWxsIGJlIHRocm93biBieSB7QGxpbmsgRmV0Y2hlci5mZXRjaH0gd2hlbiB0aGUgZmV0Y2hlciByZXNwb25zZSBoYXMgYW5cbiAqIEhUVFAgc3RhdHVzIGNvZGUgb2YgNDAwIG9yIGdyZWF0ZXIuXG4gKlxuICogVGhpcyBjbGFzcyBsYXJnZWx5IG1vZGVscyB0aGUgYFN0YXR1c0NvZGVFcnJvcmAgZnJvbSB0aGUgKG5vdyBkZXByZWNhdGVkKSBgcmVxdWVzdC1wcm9taXNlYCBsaWJyYXJ5LFxuICogd2hpY2ggaGFzIGEgcXVpcmt5IHN0cnVjdHVyZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgdHNcbiAqIGxldCByZXNwb25zZTtcbiAqIHRyeSB7XG4gKiAgIHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAqICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gKiAgICAgLy8gT3BlbiB0aGlzIFVSTCBpbiB5b3VyIGJyb3dzZXIgdG8gc2VlIHdoYXQgdGhlIGRhdGEgbG9va3MgbGlrZS5cbiAqICAgICB1cmw6IFwiaHR0cHM6Ly9hcGkuYXJ0aWMuZWR1L2FwaS92MS9hcnR3b3Jrcy8xMjNcIixcbiAqICAgfSk7XG4gKiB9IGNhdGNoIChlcnJvcikge1xuICogICAvLyBJZiB0aGUgcmVxdWVzdCBmYWlsZWQgYmVjYXVzZSB0aGUgc2VydmVyIHJldHVybmVkIGEgMzAwKyBzdGF0dXMgY29kZS5cbiAqICAgaWYgKGNvZGEuU3RhdHVzQ29kZUVycm9yLmlzU3RhdHVzQ29kZUVycm9yKGVycm9yKSkge1xuICogICAgIC8vIENhc3QgdGhlIGVycm9yIGFzIGEgU3RhdHVzQ29kZUVycm9yLCBmb3IgYmV0dGVyIGludGVsbGlzZW5zZS5cbiAqICAgICBsZXQgc3RhdHVzRXJyb3IgPSBlcnJvciBhcyBjb2RhLlN0YXR1c0NvZGVFcnJvcjtcbiAqICAgICAvLyBJZiB0aGUgQVBJIHJldHVybmVkIGFuIGVycm9yIG1lc3NhZ2UgaW4gdGhlIGJvZHksIHNob3cgaXQgdG8gdGhlIHVzZXIuXG4gKiAgICAgbGV0IG1lc3NhZ2UgPSBzdGF0dXNFcnJvci5ib2R5Py5kZXRhaWw7XG4gKiAgICAgaWYgKG1lc3NhZ2UpIHtcbiAqICAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IobWVzc2FnZSk7XG4gKiAgICAgfVxuICogICB9XG4gKiAgIC8vIFRoZSByZXF1ZXN0IGZhaWxlZCBmb3Igc29tZSBvdGhlciByZWFzb24uIFJlLXRocm93IHRoZSBlcnJvciBzbyB0aGF0IGl0XG4gKiAgIC8vIGJ1YmJsZXMgdXAuXG4gKiAgIHRocm93IGVycm9yO1xuICogfVxuICogYGBgXG4gKlxuICogQHNlZSBbRmV0Y2hpbmcgcmVtb3RlIGRhdGEgLSBFcnJvcnNdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2Jhc2ljcy9mZXRjaGVyLyNlcnJvcnMpXG4gKi9cbmNsYXNzIFN0YXR1c0NvZGVFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKiogQGhpZGRlbiAqL1xuICAgIGNvbnN0cnVjdG9yKHN0YXR1c0NvZGUsIGJvZHksIG9wdGlvbnMsIHJlc3BvbnNlKSB7XG4gICAgICAgIHN1cGVyKGAke3N0YXR1c0NvZGV9IC0gJHtKU09OLnN0cmluZ2lmeShib2R5KX1gKTtcbiAgICAgICAgLyoqXG4gICAgICAgICAqIFRoZSBuYW1lIG9mIHRoZSBlcnJvciwgZm9yIGlkZW50aWZpY2F0aW9uIHB1cnBvc2VzLlxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5uYW1lID0gJ1N0YXR1c0NvZGVFcnJvcic7XG4gICAgICAgIHRoaXMuc3RhdHVzQ29kZSA9IHN0YXR1c0NvZGU7XG4gICAgICAgIHRoaXMuYm9keSA9IGJvZHk7XG4gICAgICAgIHRoaXMuZXJyb3IgPSBib2R5O1xuICAgICAgICB0aGlzLm9wdGlvbnMgPSBvcHRpb25zO1xuICAgICAgICBsZXQgcmVzcG9uc2VCb2R5ID0gcmVzcG9uc2UgPT09IG51bGwgfHwgcmVzcG9uc2UgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHJlc3BvbnNlLmJvZHk7XG4gICAgICAgIGlmICh0eXBlb2YgcmVzcG9uc2VCb2R5ID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgLy8gXCJyZXF1ZXN0LXByb21pc2VcIidzIGVycm9yLnJlc3BvbnNlLmJvZHkgaXMgYWx3YXlzIHRoZSBvcmlnaW5hbCwgdW5wYXJzZWQgcmVzcG9uc2UgYm9keSxcbiAgICAgICAgICAgIC8vIHdoaWxlIG91ciBmZXRjaGVyIHNlcnZpY2UgbWF5IGF0dGVtcHQgYSBKU09OLnBhcnNlIGZvciBhbnkgcmVzcG9uc2UgYm9keSBhbmQgYWx0ZXIgdGhlIGJlaGF2aW9yLlxuICAgICAgICAgICAgLy8gSGVyZSB3ZSBhdHRlbXB0IHRvIHJlc3RvcmUgdGhlIG9yaWdpbmFsIHJlc3BvbnNlIGJvZHkgZm9yIGEgZmV3IHYxIHBhY2tzIGNvbXBhdGliaWxpdHkuXG4gICAgICAgICAgICByZXNwb25zZUJvZHkgPSBKU09OLnN0cmluZ2lmeShyZXNwb25zZUJvZHkpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVzcG9uc2UgPSB7IC4uLnJlc3BvbnNlLCBib2R5OiByZXNwb25zZUJvZHkgfTtcbiAgICB9XG4gICAgLyoqIFJldHVybnMgaWYgdGhlIGVycm9yIGlzIGFuIGluc3RhbmNlIG9mIFN0YXR1c0NvZGVFcnJvci4gTm90ZSB0aGF0IGBpbnN0YW5jZW9mYCBtYXkgbm90IHdvcmsuICovXG4gICAgc3RhdGljIGlzU3RhdHVzQ29kZUVycm9yKGVycikge1xuICAgICAgICByZXR1cm4gJ25hbWUnIGluIGVyciAmJiBlcnIubmFtZSA9PT0gU3RhdHVzQ29kZUVycm9yLm5hbWU7XG4gICAgfVxufVxuZXhwb3J0cy5TdGF0dXNDb2RlRXJyb3IgPSBTdGF0dXNDb2RlRXJyb3I7XG4vKipcbiAqIFRocm93IHRoaXMgZXJyb3IgaWYgdGhlIHVzZXIgbmVlZHMgdG8gcmUtYXV0aGVudGljYXRlIHRvIGdhaW4gT0F1dGggc2NvcGVzIHRoYXQgaGF2ZSBiZWVuIGFkZGVkXG4gKiB0byB0aGUgcGFjayBzaW5jZSB0aGVpciBjb25uZWN0aW9uIHdhcyBjcmVhdGVkLCBvciBzY29wZXMgdGhhdCBhcmUgc3BlY2lmaWMgdG8gYSBjZXJ0YWluIGZvcm11bGEuXG4gKiBUaGlzIGlzIHVzZWZ1bCBiZWNhdXNlIENvZGEgd2lsbCBhbHdheXMgYXR0ZW1wdCB0byBleGVjdXRlIGEgZm9ybXVsYSBldmVuIGlmIGEgdXNlciBoYXMgbm90IHlldFxuICogcmUtYXV0aGVudGljYXRlZCB3aXRoIGFsbCByZWxldmFudCBzY29wZXMuXG4gKlxuICogWW91IGRvbid0ICphbHdheXMqIG5lZWQgdG8gdGhyb3cgdGhpcyBzcGVjaWZpYyBlcnJvciwgYXMgQ29kYSB3aWxsIGludGVycHJldCBhIDQwMyAoRm9yYmlkZGVuKVxuICogc3RhdHVzIGNvZGUgZXJyb3IgYXMgYSBNaXNzaW5nU2NvcGVzRXJyb3Igd2hlbiB0aGUgdXNlcidzIGNvbm5lY3Rpb24gd2FzIG1hZGUgd2l0aG91dCBhbGxcbiAqIGN1cnJlbnRseSByZWxldmFudCBzY29wZXMuIFRoaXMgZXJyb3IgZXhpc3RzIGJlY2F1c2UgdGhhdCBkZWZhdWx0IGJlaGF2aW9yIGlzIGluc3VmZmljaWVudCBpZlxuICogdGhlIE9BdXRoIHNlcnZpY2UgZG9lcyBub3Qgc2V0IGEgNDAzIHN0YXR1cyBjb2RlICh0aGUgT0F1dGggc3BlYyBkb2Vzbid0IHNwZWNpZmljYWxseSByZXF1aXJlXG4gKiB0aGVtIHRvLCBhZnRlciBhbGwpLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGB0c1xuICogdHJ5IHtcbiAqICAgbGV0IHJlc3BvbnNlID0gY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAqICAgICAvLyAuLi5cbiAqICAgfSk7XG4gKiB9IGNhdGNoIChlcnJvcikge1xuICogICAvLyBEZXRlcm1pbmUgaWYgdGhlIGVycm9yIGlzIGR1ZSB0byBtaXNzaW5nIHNjb3Blcy5cbiAqICAgaWYgKGVycm9yLnN0YXR1c0NvZGUgPT0gNDAwICYmIGVycm9yLmJvZHk/Lm1lc3NhZ2UuaW5jbHVkZXMoXCJwZXJtaXNzaW9uXCIpKSB7XG4gKiAgICAgdGhyb3cgbmV3IGNvZGEuTWlzc2luZ1Njb3Blc0Vycm9yKCk7XG4gKiAgIH1cbiAqICAgLy8gRWxzZSBoYW5kbGUgb3IgdGhyb3cgdGhlIGVycm9yIGFzIG5vcm1hbC5cbiAqIH1cbiAqIGBgYFxuICpcbiAqIEBzZWVcbiAqIC0gW0d1aWRlOiBBdXRoZW50aWNhdGluZyB1c2luZyBPQXV0aF0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYmFzaWNzL2F1dGhlbnRpY2F0aW9uL29hdXRoMi8jdHJpZ2dlcmluZy1hLXByb21wdClcbiAqL1xuY2xhc3MgTWlzc2luZ1Njb3Blc0Vycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgY29uc3RydWN0b3IobWVzc2FnZSkge1xuICAgICAgICBzdXBlcihtZXNzYWdlIHx8ICdBZGRpdGlvbmFsIHBlcm1pc3Npb25zIGFyZSByZXF1aXJlZCcpO1xuICAgICAgICAvKipcbiAgICAgICAgICogVGhlIG5hbWUgb2YgdGhlIGVycm9yLCBmb3IgaWRlbnRpZmljYXRpb24gcHVycG9zZXMuXG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLm5hbWUgPSAnTWlzc2luZ1Njb3Blc0Vycm9yJztcbiAgICB9XG4gICAgLyoqIFJldHVybnMgaWYgdGhlIGVycm9yIGlzIGFuIGluc3RhbmNlIG9mIE1pc3NpbmdTY29wZXNFcnJvci4gTm90ZSB0aGF0IGBpbnN0YW5jZW9mYCBtYXkgbm90IHdvcmsuICovXG4gICAgc3RhdGljIGlzTWlzc2luZ1Njb3Blc0Vycm9yKGVycikge1xuICAgICAgICByZXR1cm4gJ25hbWUnIGluIGVyciAmJiBlcnIubmFtZSA9PT0gTWlzc2luZ1Njb3Blc0Vycm9yLm5hbWU7XG4gICAgfVxufVxuZXhwb3J0cy5NaXNzaW5nU2NvcGVzRXJyb3IgPSBNaXNzaW5nU2NvcGVzRXJyb3I7XG4vKipcbiAqIEFuIGVycm9yIHRoYXQgd2lsbCBiZSB0aHJvd24gYnkge0BsaW5rIEZldGNoZXIuZmV0Y2h9IHdoZW4gdGhlIHJlc3BvbnNlIGJvZHkgZnJvbSB0aGUgZXh0ZXJuYWwgc3lzdGVtXG4gKiBleGNlZWRzIHBhY2tzIHBsYXRmb3JtIGxpbWl0c1xuICpcbiAqIFRoaXMgZXJyb3IgY2FuIGJlIGNhdWdodCBhbmQgcmV0cmllZCBieSByZXF1ZXN0aW5nIGxlc3MgZGF0YSBmcm9tIHRoZSBleHRlcm5hbCBzeXN0ZW0gdGhyb3VnaFxuICogYSBzbWFsbGVyIHBhZ2Ugc2l6ZSBvciBvbWl0dGluZyBsYXJnZSBmaWVsZHMuXG4gKlxuICogQGhpZGRlblxuICovXG5jbGFzcyBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgY29uc3RydWN0b3IobWVzc2FnZSkge1xuICAgICAgICBzdXBlcihtZXNzYWdlIHx8ICdSZXNwb25zZSBzaXplIHRvbyBsYXJnZScpO1xuICAgICAgICAvKipcbiAgICAgICAgICogVGhlIG5hbWUgb2YgdGhlIGVycm9yLCBmb3IgaWRlbnRpZmljYXRpb24gcHVycG9zZXMuXG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLm5hbWUgPSAnUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvcic7XG4gICAgfVxuICAgIC8qKiBSZXR1cm5zIGlmIHRoZSBlcnJvciBpcyBhbiBpbnN0YW5jZSBvZiBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yLiBOb3RlIHRoYXQgYGluc3RhbmNlb2ZgIG1heSBub3Qgd29yay4gKi9cbiAgICBzdGF0aWMgaXNSZXNwb25zZVNpemVUb29MYXJnZUVycm9yKGVycikge1xuICAgICAgICByZXR1cm4gJ25hbWUnIGluIGVyciAmJiBlcnIubmFtZSA9PT0gUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvci5uYW1lO1xuICAgIH1cbn1cbmV4cG9ydHMuUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvciA9IFJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3I7XG4vKipcbiAqIEhlbHBlciB0byBkZXRlcm1pbmUgaWYgYW4gZXJyb3IgaXMgY29uc2lkZXJlZCB1c2VyLXZpc2libGUgYW5kIGNhbiBiZSBzaG93biBpbiB0aGUgVUkuXG4gKiBTZWUge0BsaW5rIFVzZXJWaXNpYmxlRXJyb3J9LlxuICogQHBhcmFtIGVycm9yIEFueSBlcnJvciBvYmplY3QuXG4gKi9cbmZ1bmN0aW9uIGlzVXNlclZpc2libGVFcnJvcihlcnJvcikge1xuICAgIHJldHVybiAnaXNVc2VyVmlzaWJsZScgaW4gZXJyb3IgJiYgZXJyb3IuaXNVc2VyVmlzaWJsZTtcbn1cbmV4cG9ydHMuaXNVc2VyVmlzaWJsZUVycm9yID0gaXNVc2VyVmlzaWJsZUVycm9yO1xuZnVuY3Rpb24gaXNEeW5hbWljU3luY1RhYmxlKHN5bmNUYWJsZSkge1xuICAgIHJldHVybiAnaXNEeW5hbWljJyBpbiBzeW5jVGFibGU7XG59XG5leHBvcnRzLmlzRHluYW1pY1N5bmNUYWJsZSA9IGlzRHluYW1pY1N5bmNUYWJsZTtcbmZ1bmN0aW9uIHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGZuT3JGb3JtdWxhKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBmbk9yRm9ybXVsYSA9PT0gJ2Z1bmN0aW9uJyA/IG1ha2VNZXRhZGF0YUZvcm11bGEoZm5PckZvcm11bGEpIDogZm5PckZvcm11bGE7XG59XG5leHBvcnRzLndyYXBNZXRhZGF0YUZ1bmN0aW9uID0gd3JhcE1ldGFkYXRhRnVuY3Rpb247XG5mdW5jdGlvbiB0cmFuc2Zvcm1Ub0FycmF5U2NoZW1hKHNjaGVtYSkge1xuICAgIGlmICgoc2NoZW1hID09PSBudWxsIHx8IHNjaGVtYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogc2NoZW1hLnR5cGUpID09PSBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXkpIHtcbiAgICAgICAgcmV0dXJuIHNjaGVtYTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgICBpdGVtczogc2NoZW1hLFxuICAgICAgICB9O1xuICAgIH1cbn1cbmZ1bmN0aW9uIHdyYXBHZXRTY2hlbWEoZ2V0U2NoZW1hKSB7XG4gICAgaWYgKCFnZXRTY2hlbWEpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICAuLi5nZXRTY2hlbWEsXG4gICAgICAgIGV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBjb25zdCBzY2hlbWEgPSBnZXRTY2hlbWEuZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpO1xuICAgICAgICAgICAgaWYgKCgwLCBvYmplY3RfdXRpbHNfMi5pc1Byb21pc2UpKHNjaGVtYSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2NoZW1hLnRoZW4odmFsdWUgPT4gdHJhbnNmb3JtVG9BcnJheVNjaGVtYSh2YWx1ZSkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRyYW5zZm9ybVRvQXJyYXlTY2hlbWEoc2NoZW1hKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICB9O1xufVxuZXhwb3J0cy53cmFwR2V0U2NoZW1hID0gd3JhcEdldFNjaGVtYTtcbi8qKlxuICogQ3JlYXRlIGEgZGVmaW5pdGlvbiBmb3IgYSBwYXJhbWV0ZXIgZm9yIGEgZm9ybXVsYSBvciBzeW5jLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VQYXJhbWV0ZXIoe3R5cGU6IFBhcmFtZXRlclR5cGUuU3RyaW5nLCBuYW1lOiAnbXlQYXJhbScsIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24nfSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlUGFyYW1ldGVyKHt0eXBlOiBQYXJhbWV0ZXJUeXBlLlN0cmluZ0FycmF5LCBuYW1lOiAnbXlBcnJheVBhcmFtJywgZGVzY3JpcHRpb246ICdNeSBkZXNjcmlwdGlvbid9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlUGFyYW1ldGVyKHBhcmFtRGVmaW5pdGlvbikge1xuICAgIGNvbnN0IHsgdHlwZSwgYXV0b2NvbXBsZXRlOiBhdXRvY29tcGxldGVEZWZPckl0ZW1zLCBjcmF3bFN0cmF0ZWd5OiBjcmF3bFN0cmF0ZWd5RGVmLCBhbGxvd01hbnVhbElucHV0OiBhbGxvd01hbnVhbElucHV0RGVmLCAuLi5yZXN0IH0gPSBwYXJhbURlZmluaXRpb247XG4gICAgY29uc3QgYWN0dWFsVHlwZSA9IGFwaV90eXBlc180LlBhcmFtZXRlclR5cGVJbnB1dE1hcFt0eXBlXTtcbiAgICBsZXQgYXV0b2NvbXBsZXRlO1xuICAgIGlmIChBcnJheS5pc0FycmF5KGF1dG9jb21wbGV0ZURlZk9ySXRlbXMpKSB7XG4gICAgICAgIGNvbnN0IGF1dG9jb21wbGV0ZURlZiA9IG1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEoYXV0b2NvbXBsZXRlRGVmT3JJdGVtcyk7XG4gICAgICAgIGF1dG9jb21wbGV0ZSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGF1dG9jb21wbGV0ZURlZik7XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICBhdXRvY29tcGxldGUgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihhdXRvY29tcGxldGVEZWZPckl0ZW1zKTtcbiAgICB9XG4gICAgbGV0IGNyYXdsU3RyYXRlZ3k7XG4gICAgaWYgKGNyYXdsU3RyYXRlZ3lEZWYpIHtcbiAgICAgICAgaWYgKGNyYXdsU3RyYXRlZ3lEZWYucGFyZW50VGFibGUpIHtcbiAgICAgICAgICAgIGNvbnN0IHsgdGFibGVOYW1lLCBwcm9wZXJ0eUtleSwgaW5oZXJpdFBlcm1pc3Npb25zIH0gPSBjcmF3bFN0cmF0ZWd5RGVmLnBhcmVudFRhYmxlO1xuICAgICAgICAgICAgY3Jhd2xTdHJhdGVneSA9IHtcbiAgICAgICAgICAgICAgICBwYXJlbnRUYWJsZToge1xuICAgICAgICAgICAgICAgICAgICB0YWJsZU5hbWUsXG4gICAgICAgICAgICAgICAgICAgIHByb3BlcnR5S2V5OiAoMCwgc2NoZW1hXzYubm9ybWFsaXplU2NoZW1hS2V5KShwcm9wZXJ0eUtleSksXG4gICAgICAgICAgICAgICAgICAgIGluaGVyaXRQZXJtaXNzaW9ucyxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIGNyYXdsU3RyYXRlZ3kgPSBjcmF3bFN0cmF0ZWd5RGVmO1xuICAgICAgICB9XG4gICAgfVxuICAgIC8vIERlZmF1bHQgdG8gdHJ1ZSBpZiBub3Qgc3BlY2lmaWVkLlxuICAgIGNvbnN0IGFsbG93TWFudWFsSW5wdXQgPSAhKGFsbG93TWFudWFsSW5wdXREZWYgPT09IGZhbHNlKTtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7XG4gICAgICAgIC4uLnJlc3QsXG4gICAgICAgIGFsbG93TWFudWFsSW5wdXQsXG4gICAgICAgIGF1dG9jb21wbGV0ZSxcbiAgICAgICAgdHlwZTogYWN0dWFsVHlwZSxcbiAgICAgICAgY3Jhd2xTdHJhdGVneSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZVBhcmFtZXRlciA9IG1ha2VQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VTdHJpbmdQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nIH0pO1xufVxuZXhwb3J0cy5tYWtlU3RyaW5nUGFyYW1ldGVyID0gbWFrZVN0cmluZ1BhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZVN0cmluZ0FycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfMTMuc3RyaW5nQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VTdHJpbmdBcnJheVBhcmFtZXRlciA9IG1ha2VTdHJpbmdBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUubnVtYmVyIH0pO1xufVxuZXhwb3J0cy5tYWtlTnVtZXJpY1BhcmFtZXRlciA9IG1ha2VOdW1lcmljUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfMTIubnVtYmVyQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VOdW1lcmljQXJyYXlQYXJhbWV0ZXIgPSBtYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlQm9vbGVhblBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5ib29sZWFuIH0pO1xufVxuZXhwb3J0cy5tYWtlQm9vbGVhblBhcmFtZXRlciA9IG1ha2VCb29sZWFuUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNy5ib29sZWFuQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VCb29sZWFuQXJyYXlQYXJhbWV0ZXIgPSBtYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlRGF0ZVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5kYXRlIH0pO1xufVxuZXhwb3J0cy5tYWtlRGF0ZVBhcmFtZXRlciA9IG1ha2VEYXRlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlRGF0ZUFycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfOC5kYXRlQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VEYXRlQXJyYXlQYXJhbWV0ZXIgPSBtYWtlRGF0ZUFycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlSHRtbFBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5odG1sIH0pO1xufVxuZXhwb3J0cy5tYWtlSHRtbFBhcmFtZXRlciA9IG1ha2VIdG1sUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlSHRtbEFycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfMTAuaHRtbEFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlSHRtbEFycmF5UGFyYW1ldGVyID0gbWFrZUh0bWxBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUltYWdlUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmltYWdlIH0pO1xufVxuZXhwb3J0cy5tYWtlSW1hZ2VQYXJhbWV0ZXIgPSBtYWtlSW1hZ2VQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VJbWFnZUFycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfMTEuaW1hZ2VBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUltYWdlQXJyYXlQYXJhbWV0ZXIgPSBtYWtlSW1hZ2VBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUZpbGVQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuZmlsZSB9KTtcbn1cbmV4cG9ydHMubWFrZUZpbGVQYXJhbWV0ZXIgPSBtYWtlRmlsZVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUZpbGVBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzkuZmlsZUFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlRmlsZUFycmF5UGFyYW1ldGVyID0gbWFrZUZpbGVBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZVVzZXJWaXNpYmxlRXJyb3IobXNnKSB7XG4gICAgcmV0dXJuIG5ldyBVc2VyVmlzaWJsZUVycm9yKG1zZyk7XG59XG5leHBvcnRzLm1ha2VVc2VyVmlzaWJsZUVycm9yID0gbWFrZVVzZXJWaXNpYmxlRXJyb3I7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIGNoZWNrKGNvbmRpdGlvbiwgbXNnKSB7XG4gICAgaWYgKCFjb25kaXRpb24pIHtcbiAgICAgICAgdGhyb3cgbWFrZVVzZXJWaXNpYmxlRXJyb3IobXNnKTtcbiAgICB9XG59XG5leHBvcnRzLmNoZWNrID0gY2hlY2s7XG5mdW5jdGlvbiBpc09iamVjdFBhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIGZuLnJlc3VsdFR5cGUgPT09IGFwaV90eXBlc182LlR5cGUub2JqZWN0O1xufVxuZXhwb3J0cy5pc09iamVjdFBhY2tGb3JtdWxhID0gaXNPYmplY3RQYWNrRm9ybXVsYTtcbmZ1bmN0aW9uIGlzU3RyaW5nUGFja0Zvcm11bGEoZm4pIHtcbiAgICByZXR1cm4gZm4ucmVzdWx0VHlwZSA9PT0gYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmc7XG59XG5leHBvcnRzLmlzU3RyaW5nUGFja0Zvcm11bGEgPSBpc1N0cmluZ1BhY2tGb3JtdWxhO1xuZnVuY3Rpb24gaXNTeW5jUGFja0Zvcm11bGEoZm4pIHtcbiAgICByZXR1cm4gQm9vbGVhbihmbi5pc1N5bmNGb3JtdWxhKTtcbn1cbmV4cG9ydHMuaXNTeW5jUGFja0Zvcm11bGEgPSBpc1N5bmNQYWNrRm9ybXVsYTtcbi8qKlxuICogUG9zc2libGUgb3V0Y29tZXMgZm9yIGEgc2luZ2xlIHN5bmMgdXBkYXRlLlxuICogQGhpZGRlblxuICovXG52YXIgVXBkYXRlT3V0Y29tZTtcbihmdW5jdGlvbiAoVXBkYXRlT3V0Y29tZSkge1xuICAgIFVwZGF0ZU91dGNvbWVbXCJTdWNjZXNzXCJdID0gXCJzdWNjZXNzXCI7XG4gICAgVXBkYXRlT3V0Y29tZVtcIkVycm9yXCJdID0gXCJlcnJvclwiO1xufSkoVXBkYXRlT3V0Y29tZSB8fCAoZXhwb3J0cy5VcGRhdGVPdXRjb21lID0gVXBkYXRlT3V0Y29tZSA9IHt9KSk7XG4vKipcbiAqIEBkZXByZWNhdGVkXG4gKlxuICogSGVscGVyIGZvciByZXR1cm5pbmcgdGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIG51bWJlci4gQWRkcyByZXN1bHQgdHlwZSBpbmZvcm1hdGlvblxuICogdG8gYSBnZW5lcmljIGZvcm11bGEgZGVmaW5pdGlvbi5cbiAqXG4gKiBAcGFyYW0gZGVmaW5pdGlvbiBUaGUgZGVmaW5pdGlvbiBvZiBhIGZvcm11bGEgdGhhdCByZXR1cm5zIGEgbnVtYmVyLlxuICovXG5mdW5jdGlvbiBtYWtlTnVtZXJpY0Zvcm11bGEoZGVmaW5pdGlvbikge1xuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCBkZWZpbml0aW9uLCB7IHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUubnVtYmVyIH0pO1xufVxuZXhwb3J0cy5tYWtlTnVtZXJpY0Zvcm11bGEgPSBtYWtlTnVtZXJpY0Zvcm11bGE7XG4vKipcbiAqIEBkZXByZWNhdGVkXG4gKlxuICogSGVscGVyIGZvciByZXR1cm5pbmcgdGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIHN0cmluZy4gQWRkcyByZXN1bHQgdHlwZSBpbmZvcm1hdGlvblxuICogdG8gYSBnZW5lcmljIGZvcm11bGEgZGVmaW5pdGlvbi5cbiAqXG4gKiBAcGFyYW0gZGVmaW5pdGlvbiBUaGUgZGVmaW5pdGlvbiBvZiBhIGZvcm11bGEgdGhhdCByZXR1cm5zIGEgc3RyaW5nLlxuICovXG5mdW5jdGlvbiBtYWtlU3RyaW5nRm9ybXVsYShkZWZpbml0aW9uKSB7XG4gICAgY29uc3QgeyByZXNwb25zZSB9ID0gZGVmaW5pdGlvbjtcbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwge1xuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZyxcbiAgICAgICAgLi4uKHJlc3BvbnNlICYmIHsgc2NoZW1hOiByZXNwb25zZS5zY2hlbWEgfSksXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VTdHJpbmdGb3JtdWxhID0gbWFrZVN0cmluZ0Zvcm11bGE7XG4vKipcbiAqIENyZWF0ZXMgYSBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogWW91IG11c3QgaW5kaWNhdGUgdGhlIGtpbmQgb2YgdmFsdWUgdGhhdCB0aGlzIGZvcm11bGEgcmV0dXJucyAoc3RyaW5nLCBudW1iZXIsIGJvb2xlYW4sIGFycmF5LCBvciBvYmplY3QpXG4gKiB1c2luZyB0aGUgYHJlc3VsdFR5cGVgIGZpZWxkLlxuICpcbiAqIEZvcm11bGFzIGFsd2F5cyByZXR1cm4gYmFzaWMgdHlwZXMsIGJ1dCB5b3UgbWF5IG9wdGlvbmFsbHkgZ2l2ZSBhIHR5cGUgaGludCB1c2luZ1xuICogYGNvZGFUeXBlYCB0byB0ZWxsIENvZGEgaG93IHRvIGludGVycHJldCBhIGdpdmVuIHZhbHVlLiBGb3IgZXhhbXBsZSwgeW91IGNhbiByZXR1cm5cbiAqIGEgc3RyaW5nIHRoYXQgcmVwcmVzZW50cyBhIGRhdGUsIGJ1dCB1c2UgYGNvZGFUeXBlOiBWYWx1ZVR5cGUuRGF0ZWAgdG8gdGVsbCBDb2RhXG4gKiB0byBpbnRlcnByZXQgYXMgYSBkYXRlIGluIGEgZG9jdW1lbnQuXG4gKlxuICogSWYgeW91ciBmb3JtdWxhIHJldHVybnMgYW4gb2JqZWN0LCB5b3UgbXVzdCBwcm92aWRlIGEgYHNjaGVtYWAgcHJvcGVydHkgdGhhdCBkZXNjcmliZXNcbiAqIHRoZSBzdHJ1Y3R1cmUgb2YgdGhlIG9iamVjdC4gU2VlIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfSBmb3IgaG93IHRvIGNvbnN0cnVjdCBhbiBvYmplY3Qgc2NoZW1hLlxuICpcbiAqIElmIHlvdXIgZm9ybXVsYSByZXR1cm5zIGEgbGlzdCAoYXJyYXkpLCB5b3UgbXVzdCBwcm92aWRlIGFuIGBpdGVtc2AgcHJvcGVydHkgdGhhdCBkZXNjcmliZXNcbiAqIHdoYXQgdGhlIGVsZW1lbnRzIG9mIHRoZSBhcnJheSBhcmUuIFRoaXMgY291bGQgYmUgYSBzaW1wbGUgc2NoZW1hIGxpa2UgYHt0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nfWBcbiAqIGluZGljYXRpbmcgdGhhdCB0aGUgYXJyYXkgZWxlbWVudHMgYXJlIGFsbCBqdXN0IHN0cmluZ3MsIG9yIGl0IGNvdWxkIGJlIGFuIG9iamVjdCBzY2hlbWFcbiAqIGNyZWF0ZWQgdXNpbmcge0BsaW5rIG1ha2VPYmplY3RTY2hlbWF9IGlmIHRoZSBlbGVtZW50cyBhcmUgb2JqZWN0cy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZywgbmFtZTogJ0hlbGxvJywgLi4ufSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZywgY29kYVR5cGU6IFZhbHVlVHlwZS5IdG1sLCBuYW1lOiAnSGVsbG9IdG1sJywgLi4ufSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLkFycmF5LCBpdGVtczoge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmd9LCBuYW1lOiAnSGVsbG9TdHJpbmdBcnJheScsIC4uLn0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe1xuICogICByZXN1bHRUeXBlOiBWYWx1ZVR5cGUuT2JqZWN0LFxuICogICBzY2hlbWE6IG1ha2VPYmplY3RTY2hlbWEoe3R5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXM6IHsuLi59fSksXG4gKiAgIG5hbWU6ICdIZWxsb09iamVjdCcsXG4gKiAgIC4uLlxuICogfSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7XG4gKiAgIHJlc3VsdFR5cGU6IFZhbHVlVHlwZS5BcnJheSxcbiAqICAgaXRlbXM6IG1ha2VPYmplY3RTY2hlbWEoe3R5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXM6IHsuLi59fSksXG4gKiAgIG5hbWU6ICdIZWxsb09iamVjdEFycmF5JyxcbiAqICAgLi4uXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRm9ybXVsYShmdWxsRGVmaW5pdGlvbikge1xuICAgIGxldCBmb3JtdWxhO1xuICAgIHN3aXRjaCAoZnVsbERlZmluaXRpb24ucmVzdWx0VHlwZSkge1xuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5TdHJpbmc6IHtcbiAgICAgICAgICAgIC8vIHZlcnkgc3RyYW5nZSB0cyBrbm93cyB0aGF0IGZ1bGxEZWZpbml0aW9uLmNvZGFUeXBlIGlzIFN0cmluZ0hpbnRUeXBlcyBidXQgZG9lc24ndCBrbm93IGlmXG4gICAgICAgICAgICAvLyBmdWxsRGVmaW5pdGlvbiBpcyBTdHJpbmdGb3JtdWxhRGVmVjIuXG4gICAgICAgICAgICBjb25zdCBkZWYgPSB7XG4gICAgICAgICAgICAgICAgLi4uZnVsbERlZmluaXRpb24sXG4gICAgICAgICAgICAgICAgY29kYVR5cGU6ICdjb2RhVHlwZScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmb3JtdWxhU2NoZW1hOiAnc2NoZW1hJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLnNjaGVtYSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjb25zdCB7IG9uRXJyb3I6IF8sIHJlc3VsdFR5cGU6IHVudXNlZCwgY29kYVR5cGUsIGZvcm11bGFTY2hlbWEsIC4uLnJlc3QgfSA9IGRlZjtcbiAgICAgICAgICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKGNvZGFUeXBlICE9PSBzY2hlbWFfMS5WYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsICdWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QgaXMgbm90IHN1cHBvcnRlZCBmb3IgZm9ybXVsYSByZXN1bHQgdHlwZXMuJyk7XG4gICAgICAgICAgICBjb25zdCBzdHJpbmdGb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmcsXG4gICAgICAgICAgICAgICAgc2NoZW1hOiBmb3JtdWxhU2NoZW1hIHx8IChjb2RhVHlwZSA/IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLlN0cmluZywgY29kYVR5cGUgfSA6IHVuZGVmaW5lZCksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IHN0cmluZ0Zvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5OdW1iZXI6IHtcbiAgICAgICAgICAgIGNvbnN0IGRlZiA9IHtcbiAgICAgICAgICAgICAgICAuLi5mdWxsRGVmaW5pdGlvbixcbiAgICAgICAgICAgICAgICBjb2RhVHlwZTogJ2NvZGFUeXBlJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLmNvZGFUeXBlIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIGZvcm11bGFTY2hlbWE6ICdzY2hlbWEnIGluIGZ1bGxEZWZpbml0aW9uID8gZnVsbERlZmluaXRpb24uc2NoZW1hIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCBjb2RhVHlwZSwgZm9ybXVsYVNjaGVtYSwgLi4ucmVzdCB9ID0gZGVmO1xuICAgICAgICAgICAgY29uc3QgbnVtZXJpY0Zvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlcixcbiAgICAgICAgICAgICAgICBzY2hlbWE6IGZvcm11bGFTY2hlbWEgfHwgKGNvZGFUeXBlID8geyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuTnVtYmVyLCBjb2RhVHlwZSB9IDogdW5kZWZpbmVkKSxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBmb3JtdWxhID0gbnVtZXJpY0Zvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5Cb29sZWFuOiB7XG4gICAgICAgICAgICBjb25zdCB7IG9uRXJyb3I6IF8sIHJlc3VsdFR5cGU6IHVudXNlZCwgLi4ucmVzdCB9ID0gZnVsbERlZmluaXRpb247XG4gICAgICAgICAgICBjb25zdCBib29sZWFuRm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuYm9vbGVhbixcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBmb3JtdWxhID0gYm9vbGVhbkZvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheToge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGl0ZW1zLCAuLi5yZXN0IH0gPSBmdWxsRGVmaW5pdGlvbjtcbiAgICAgICAgICAgIGNvbnN0IGFycmF5Rm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIC8vIFR5cGVPZjxTY2hlbWFUeXBlPEFycmF5U2NoZW1hPFNjaGVtYVQ+Pj4gaXMgYWx3YXlzIFR5cGUub2JqZWN0IGJ1dCBUUyBjYW4ndCBpbmZlciB0aGlzLlxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgICAgIC8vIFRoZSBkZWVwQ29weSgpIGlzIGhlcmUgdG8gZHJvcCBwcm9wZXJ0eSBvcHRpb24gZnVuY3Rpb25zLCB3aGljaCBoYXZlIG5vIGVmZmVjdCBvbiBub24tc3luYyBmb3JtdWxhcy5cbiAgICAgICAgICAgICAgICBzY2hlbWE6ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoeyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksIGl0ZW1zIH0pKSxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBmb3JtdWxhID0gYXJyYXlGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuT2JqZWN0OiB7XG4gICAgICAgICAgICBjb25zdCB7IG9uRXJyb3I6IF8sIHJlc3VsdFR5cGU6IHVudXNlZCwgc2NoZW1hLCAuLi5yZXN0IH0gPSBmdWxsRGVmaW5pdGlvbjtcbiAgICAgICAgICAgIC8vIG5lZWQgYSBmb3JjZSBjYXN0IHNpbmNlIGV4ZWN1dGUgaGFzIGEgZGlmZmVyZW50IHJldHVybiB2YWx1ZSBkdWUgdG8ga2V5IG5vcm1hbGl6YXRpb24uXG4gICAgICAgICAgICBjb25zdCBvYmplY3RGb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5vYmplY3QsXG4gICAgICAgICAgICAgICAgLy8gVGhlIGRlZXBDb3B5KCkgaXMgaGVyZSB0byBkcm9wIHByb3BlcnR5IG9wdGlvbiBmdW5jdGlvbnMsIHdoaWNoIGhhdmUgbm8gZWZmZWN0IG9uIG5vbi1zeW5jIGZvcm11bGFzLlxuICAgICAgICAgICAgICAgIHNjaGVtYTogKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KSgoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKShzY2hlbWEpKSxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBmb3JtdWxhID0gb2JqZWN0Rm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8yLmVuc3VyZVVucmVhY2hhYmxlKShmdWxsRGVmaW5pdGlvbik7XG4gICAgfVxuICAgIGNvbnN0IG9uRXJyb3IgPSBmdWxsRGVmaW5pdGlvbi5vbkVycm9yO1xuICAgIGlmIChvbkVycm9yKSB7XG4gICAgICAgIGNvbnN0IHdyYXBwZWRFeGVjdXRlID0gZm9ybXVsYS5leGVjdXRlO1xuICAgICAgICBmb3JtdWxhLmV4ZWN1dGUgPSBhc3luYyBmdW5jdGlvbiAocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHJldHVybiBhd2FpdCB3cmFwcGVkRXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgIHJldHVybiBvbkVycm9yKGVycik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShmb3JtdWxhLCBmdWxsRGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xufVxuZXhwb3J0cy5tYWtlRm9ybXVsYSA9IG1ha2VGb3JtdWxhO1xuZnVuY3Rpb24gbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0c0FycmF5KHJlc3VsdHMpIHtcbiAgICByZXR1cm4gcmVzdWx0cy5tYXAociA9PiB7XG4gICAgICAgIGlmICh0eXBlb2YgciA9PT0gJ29iamVjdCcgJiYgT2JqZWN0LmtleXMocikubGVuZ3RoID09PSAyICYmICdkaXNwbGF5JyBpbiByICYmICd2YWx1ZScgaW4gcikge1xuICAgICAgICAgICAgcmV0dXJuIHsgZGlzcGxheTogci5kaXNwbGF5LCB2YWx1ZTogci52YWx1ZSB9O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IGRpc3BsYXk6IHVuZGVmaW5lZCwgdmFsdWU6IHIgfTtcbiAgICB9KTtcbn1cbmZ1bmN0aW9uIG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHMocmVzdWx0cykge1xuICAgIGlmIChBcnJheS5pc0FycmF5KHJlc3VsdHMpKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICByZXN1bHRzOiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzQXJyYXkocmVzdWx0cyksXG4gICAgICAgIH07XG4gICAgfVxuICAgIGNvbnN0IHsgcmVzdWx0OiByZXN1bHRzQXJyYXksIC4uLm90aGVyUHJvcHMgfSA9IHJlc3VsdHM7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgcmVzdWx0czogbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0c0FycmF5KHJlc3VsdHNBcnJheSksXG4gICAgICAgIC4uLm90aGVyUHJvcHMsXG4gICAgfTtcbn1cbmV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cyA9IG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHM7XG4vKipcbiAqIEEgd3JhcHBlciB0aGF0IGdlbmVyYXRlcyBhIGZvcm11bGEgZGVmaW5pdGlvbiBmcm9tIHRoZSBmdW5jdGlvbiB0aGF0IGltcGxlbWVudHMgYSBtZXRhZGF0YSBmb3JtdWxhLlxuICogSXQgaXMgdW5jb21tb24gdG8gZXZlciBuZWVkIHRvIGNhbGwgdGhpcyBkaXJlY3RseSwgbm9ybWFsbHkgeW91IHdvdWxkIGp1c3QgZGVmaW5lIHRoZSBKYXZhU2NyaXB0XG4gKiBmdW5jdGlvbiBpbXBsZW1lbnRhdGlvbiwgYW5kIENvZGEgd2lsbCB3cmFwIGl0IHdpdGggdGhpcyB0byBnZW5lcmF0ZSBhIGZ1bGwgbWV0YWRhdGEgZm9ybXVsYVxuICogZGVmaW5pdGlvbi5cbiAqXG4gKiBBbGwgZnVuY3Rpb24tbGlrZSBiZWhhdmlvciBpbiBhIHBhY2sgaXMgdWx0aW1hdGVseSBpbXBsZW1lbnRlZCB1c2luZyBmb3JtdWxhcywgbGlrZSB5b3Ugd291bGRcbiAqIGRlZmluZSB1c2luZyB7QGxpbmsgbWFrZUZvcm11bGF9LiBUaGF0IGlzLCBhIGZvcm11bGEgd2l0aCBhIG5hbWUsIGRlc2NyaXB0aW9uLCBwYXJhbWV0ZXIgbGlzdCxcbiAqIGFuZCBhbiBgZXhlY3V0ZWAgZnVuY3Rpb24gYm9keS4gVGhpcyBpbmNsdWRlcyBzdXBwb3J0aW5nIHV0aWxpdGllcyBsaWtlIHBhcmFtZXRlciBhdXRvY29tcGxldGUgZnVuY3Rpb25zLlxuICogVGhpcyB3cmFwcGVyIHNpbXBseSBhZGRzIHRoZSBzdXJyb3VuZGluZyBib2lsZXJwbGF0ZSBmb3IgYSBnaXZlbiBKYXZhU2NyaXB0IGZ1bmN0aW9uIHNvIHRoYXRcbiAqIGl0IGlzIHNoYXBlZCBsaWtlIGEgQ29kYSBmb3JtdWxhIHRvIGJlIHVzZWQgYXQgcnVudGltZS5cbiAqL1xuZnVuY3Rpb24gbWFrZU1ldGFkYXRhRm9ybXVsYShleGVjdXRlLCBvcHRpb25zKSB7XG4gICAgcmV0dXJuIG1ha2VPYmplY3RGb3JtdWxhKHtcbiAgICAgICAgbmFtZTogJ2dldE1ldGFkYXRhJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdHZXRzIG1ldGFkYXRhJyxcbiAgICAgICAgLy8gRm9ybXVsYSBjb250ZXh0IGlzIHNlcmlhbGl6ZWQgaGVyZSBiZWNhdXNlIHdlIGRvIG5vdCB3YW50IHRvIHBhc3Mgb2JqZWN0cyBpbnRvXG4gICAgICAgIC8vIHJlZ3VsYXIgcGFjayBmdW5jdGlvbnMgKHdoaWNoIHRoaXMgaXMpXG4gICAgICAgIGV4ZWN1dGUoW3NlYXJjaCwgc2VyaWFsaXplZEZvcm11bGFDb250ZXh0XSwgY29udGV4dCkge1xuICAgICAgICAgICAgbGV0IGZvcm11bGFDb250ZXh0ID0ge307XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGZvcm11bGFDb250ZXh0ID0gSlNPTi5wYXJzZShzZXJpYWxpemVkRm9ybXVsYUNvbnRleHQgfHwgJycpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgIC8vICBJZ25vcmUuXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBUT0RPKG9sZWcpOiBvbmNlIE1ldGFkYXRhRnVuY3Rpb24gdHlwZXMgYXJlIGZpeGVkLCByZW1vdmUgbm9uLW51bGwgYXNzZXJ0aW9uLlxuICAgICAgICAgICAgcmV0dXJuIGV4ZWN1dGUoY29udGV4dCwgc2VhcmNoLCBmb3JtdWxhQ29udGV4dCk7XG4gICAgICAgIH0sXG4gICAgICAgIHBhcmFtZXRlcnM6IFtcbiAgICAgICAgICAgIG1ha2VQYXJhbWV0ZXIoe1xuICAgICAgICAgICAgICAgIHR5cGU6IGFwaV90eXBlc18zLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgICAgICAgICAgIG5hbWU6ICdzZWFyY2gnLFxuICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnTWV0YWRhdGEgdG8gc2VhcmNoIGZvci4nLFxuICAgICAgICAgICAgICAgIG9wdGlvbmFsOiB0cnVlLFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBtYWtlUGFyYW1ldGVyKHtcbiAgICAgICAgICAgICAgICB0eXBlOiBhcGlfdHlwZXNfMy5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgICAgICAgICAgICBuYW1lOiAnZm9ybXVsYUNvbnRleHQnLFxuICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU2VyaWFsaXplZCBKU09OIGZvciBtZXRhZGF0YS4nLFxuICAgICAgICAgICAgICAgIG9wdGlvbmFsOiB0cnVlLFxuICAgICAgICAgICAgfSksXG4gICAgICAgIF0sXG4gICAgICAgIGV4YW1wbGVzOiBbXSxcbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiAob3B0aW9ucyA9PT0gbnVsbCB8fCBvcHRpb25zID09PSB2b2lkIDAgPyB2b2lkIDAgOiBvcHRpb25zLmNvbm5lY3Rpb25SZXF1aXJlbWVudCkgfHwgYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50Lk9wdGlvbmFsLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlTWV0YWRhdGFGb3JtdWxhID0gbWFrZU1ldGFkYXRhRm9ybXVsYTtcbi8qKlxuICogQnVpbGRzIGEgZm9ybXVsYSB0byBzdG9yZSBpbiB7QGxpbmsgU3luY1RhYmxlUHJvcGVydHlPcHRpb25zfS5cbiAqIEBoaWRkZW5cbiAqL1xuZnVuY3Rpb24gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEoeyBleGVjdXRlLCBzY2hlbWEsIG5hbWUsIH0pIHtcbiAgICBpZiAoIShleGVjdXRlIGluc3RhbmNlb2YgRnVuY3Rpb24pKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgVmFsdWUgZm9yIGV4ZWN1dGUgbXVzdCBiZSBhIGZ1bmN0aW9uYCk7XG4gICAgfVxuICAgIC8vIFRoaXMgY2FzdCBpcyBuZWNlc3NhcnkgZm9yIHR3byByZWFzb25zOlxuICAgIC8vIDEpIFRoZSB0eXBlIFNjaGVtYVR5cGU8QXJyYXlTY2hlbWE8VD4+IGlzIGVxdWl2YWxlbnQgdG8gQXJyYXk8U2NoZW1hVHlwZTxUPj4sIGJ1dCB0eXBlc2NyaXB0IGRvZXNuJ3Qga25vdyB0aGF0LlxuICAgIC8vIDIpIFRoaXMgbWV0YWRhdGEgZnVuY3Rpb24gaXRzZWxmIGhhcyBhIGZsZXhpYmxlIHJldHVybiB0eXBlIG9mIGVpdGhlciBBcnJheTxSZXN1bHRUeXBlPiBvclxuICAgIC8vICAgIHtyZXN1bHRzOiBBcnJheTxSZXN1bHRUeXBlPiwgY2FjaGVUdGxTZWNzOiBudW1iZXJ9LCB3aGljaCBpcyBub3Qgc29tZXRoaW5nIGEgcGFjayBzY2hlbWEgY2FuIG5hdGl2ZWx5IHJlcHJlc2VudC5cbiAgICBjb25zdCBleGVjdXRlUmV0eXBlZCA9IGV4ZWN1dGU7XG4gICAgLy8gQmVuZCB0aGUgdHlwZSB0byBzYXRpc2Z5IFBhY2tGb3JtdWxhRGVmJ3MgZGVjbGFyYXRpb24uXG4gICAgY29uc3QgaW5uZXJFeGVjdXRlID0gYXN5bmMgKFtdLCBjb250ZXh0KSA9PiBleGVjdXRlUmV0eXBlZChjb250ZXh0KTtcbiAgICBjb25zdCBmb3JtdWxhRGVmbiA9IHtcbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuT3B0aW9uYWwsXG4gICAgICAgIGV4ZWN1dGU6IGlubmVyRXhlY3V0ZSxcbiAgICAgICAgbmFtZSxcbiAgICAgICAgZGVzY3JpcHRpb246IGBBIHByb3BlcnR5IG9wdGlvbnMgZnVuY3Rpb24gZm9yICR7bmFtZX1gLFxuICAgICAgICBwYXJhbWV0ZXJzOiBbXSxcbiAgICAgICAgcmVzdWx0VHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICBpdGVtczogc2NoZW1hLFxuICAgIH07XG4gICAgY29uc3QgZm9ybXVsYSA9IG1ha2VGb3JtdWxhKGZvcm11bGFEZWZuKTtcbiAgICByZXR1cm4gZm9ybXVsYTtcbn1cbmV4cG9ydHMubWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEgPSBtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYTtcbi8qKlxuICogVXRpbGl0eSB0byBzZWFyY2ggb3ZlciBhbiBhcnJheSBvZiBhdXRvY29tcGxldGUgcmVzdWx0cyBhbmQgcmV0dXJuIG9ubHkgdGhvc2UgdGhhdFxuICogbWF0Y2ggdGhlIGdpdmVuIHNlYXJjaCBzdHJpbmcuXG4gKlxuICogWW91IGNhbiBkbyB0aGlzIHlvdXJzZWxmIGJ1dCB0aGlzIGZ1bmN0aW9uIGhlbHBzIHNpbXBsaWZ5IG1hbnkgY29tbW9uIHNjZW5hcmlvcy5cbiAqIE5vdGUgdGhhdCBpZiB5b3UgaGF2ZSBhIGhhcmRjb2RlZCBsaXN0IG9mIGF1dG9jb21wbGV0ZSBvcHRpb25zLCB5b3UgY2FuIHNpbXBseSBzcGVjaWZ5XG4gKiB0aGVtIGRpcmVjdGx5IGFzIGEgbGlzdCwgeW91IG5lZWQgbm90IGFjdHVhbGx5IGltcGxlbWVudCBhbiBhdXRvY29tcGxldGUgZnVuY3Rpb24uXG4gKlxuICogVGhlIHByaW1hcnkgdXNlIGNhc2UgaGVyZSBpcyBmZXRjaGluZyBhIGxpc3Qgb2YgYWxsIHBvc3NpYmxlIHJlc3VsdHMgZnJvbSBhbiBBUElcbiAqIGFuZCB0aGVuIHJlZmluaW5nIHRoZW0gdXNpbmcgdGhlIHVzZXIncyBjdXJyZW50IHNlYXJjaCBzdHJpbmcuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogYXV0b2NvbXBsZXRlOiBhc3luYyBmdW5jdGlvbihjb250ZXh0LCBzZWFyY2gpIHtcbiAqICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe21ldGhvZDogXCJHRVRcIiwgdXJsOiBcIi9hcGkvZW50aXRpZXNcIn0pO1xuICogICBjb25zdCBhbGxPcHRpb25zID0gcmVzcG9uc2UuYm9keS5lbnRpdGllcy5tYXAoZW50aXR5ID0+IGVudGl0eS5uYW1lKTtcbiAqICAgcmV0dXJuIGNvZGEuc2ltcGxlQXV0b2NvbXBsZXRlKHNlYXJjaCwgYWxsT3B0aW9ucyk7XG4gKiB9XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gc2ltcGxlQXV0b2NvbXBsZXRlKHNlYXJjaCwgb3B0aW9ucykge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRTZWFyY2ggPSAoc2VhcmNoIHx8ICcnKS50b0xvd2VyQ2FzZSgpO1xuICAgIGNvbnN0IGZpbHRlcmVkID0gb3B0aW9ucy5maWx0ZXIob3B0aW9uID0+IHtcbiAgICAgICAgY29uc3QgZGlzcGxheSA9IHR5cGVvZiBvcHRpb24gPT09ICdzdHJpbmcnIHx8IHR5cGVvZiBvcHRpb24gPT09ICdudW1iZXInID8gb3B0aW9uIDogb3B0aW9uLmRpc3BsYXk7XG4gICAgICAgIHJldHVybiBkaXNwbGF5LnRvU3RyaW5nKCkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhub3JtYWxpemVkU2VhcmNoKTtcbiAgICB9KTtcbiAgICBjb25zdCBtZXRhZGF0YVJlc3VsdHMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IG9wdGlvbiBvZiBmaWx0ZXJlZCkge1xuICAgICAgICBpZiAodHlwZW9mIG9wdGlvbiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICAgIG1ldGFkYXRhUmVzdWx0cy5wdXNoKHtcbiAgICAgICAgICAgICAgICB2YWx1ZTogb3B0aW9uLFxuICAgICAgICAgICAgICAgIGRpc3BsYXk6IG9wdGlvbixcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHR5cGVvZiBvcHRpb24gPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgdmFsdWU6IG9wdGlvbixcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBvcHRpb24udG9TdHJpbmcoKSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgbWV0YWRhdGFSZXN1bHRzLnB1c2gob3B0aW9uKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKG1ldGFkYXRhUmVzdWx0cyk7XG59XG5leHBvcnRzLnNpbXBsZUF1dG9jb21wbGV0ZSA9IHNpbXBsZUF1dG9jb21wbGV0ZTtcbi8qKlxuICogQSBoZWxwZXIgdG8gc2VhcmNoIG92ZXIgYSBsaXN0IG9mIG9iamVjdHMgcmVwcmVzZW50aW5nIGNhbmRpZGF0ZSBzZWFyY2ggcmVzdWx0cyxcbiAqIGZpbHRlcmluZyB0byBvbmx5IHRob3NlIHRoYXQgbWF0Y2ggYSBzZWFyY2ggc3RyaW5nLCBhbmQgY29udmVydGluZyB0aGUgbWF0Y2hpbmdcbiAqIG9iamVjdHMgaW50byB0aGUgZm9ybWF0IG5lZWRlZCBmb3IgYXV0b2NvbXBsZXRlIHJlc3VsdHMuXG4gKlxuICogQSBjYXNlLWluc2Vuc2l0aXZlIHNlYXJjaCBpcyBwZXJmb3JtZWQgb3ZlciBlYWNoIG9iamVjdCdzIGBkaXNwbGF5S2V5YCBwcm9wZXJ0eS5cbiAqXG4gKiBBIGNvbW1vbiBwYXR0ZXJuIGZvciBpbXBsZW1lbnRpbmcgYXV0b2NvbXBsZXRlIGZvciBhIGZvcm11bGEgcGF0dGVybiBpcyB0b1xuICogbWFrZSBhIHJlcXVlc3QgdG8gYW4gQVBJIGVuZHBvaW50IHRoYXQgcmV0dXJucyBhIGxpc3Qgb2YgYWxsIGVudGl0aWVzLFxuICogYW5kIHRoZW4gdG8gdGFrZSB0aGUgdXNlcidzIHBhcnRpYWwgaW5wdXQgYW5kIHNlYXJjaCBvdmVyIHRob3NlIGVudGl0aWVzXG4gKiBmb3IgbWF0Y2hlcy4gVGhlIGhlbHBlciBnZW5lcmFsaXplcyB0aGlzIHVzZSBjYXNlLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gKiAgIHR5cGU6IFBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICogICBuYW1lOiBcInVzZXJJZFwiLFxuICogICBkZXNjcmlwdGlvbjogXCJUaGUgSUQgb2YgYSB1c2VyLlwiLFxuICogICBhdXRvY29tcGxldGU6IGFzeW5jIGZ1bmN0aW9uKGNvbnRleHQsIHNlYXJjaCkge1xuICogICAgIC8vIFN1cHBvc2UgdGhpcyBlbmRwb2ludCByZXR1cm5zIGEgbGlzdCBvZiB1c2VycyB0aGF0IGhhdmUgdGhlIGZvcm1cbiAqICAgICAvLyBge25hbWU6IFwiSmFuZSBEb2VcIiwgdXNlcklkOiAxMjMsIGVtYWlsOiBcImphbmVAZG9lLmNvbVwifWBcbiAqICAgICBjb25zdCB1c2Vyc1Jlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKFwiL2FwaS91c2Vyc1wiKTtcbiAqICAgICAvLyBUaGlzIHdpbGwgc2VhcmNoIG92ZXIgdGhlIG5hbWUgcHJvcGVydHkgb2YgZWFjaCBvYmplY3QgYW5kIGZpbHRlciB0byBvbmx5XG4gKiAgICAgLy8gdGhvc2UgdGhhdCBtYXRjaC4gVGhlbiBpdCB3aWxsIHRyYW5zZm9ybSB0aGUgbWF0Y2hpbmcgb2JqZWN0cyBpbnRvIHRoZSBmb3JtXG4gKiAgICAgLy8gYHtkaXNwbGF5OiBcIkphbmUgRG9lXCIsIHZhbHVlOiAxMjN9YCB3aGljaCBpcyB3aGF0IGlzIHJlcXVpcmVkIHRvIHJlbmRlclxuICogICAgIC8vIGF1dG9jb21wbGV0ZSByZXNwb25zZXMuXG4gKiAgICAgcmV0dXJuIGNvZGEuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIHVzZXJzUmVzcG9uc2UuYm9keSwgXCJuYW1lXCIsIFwidXNlcklkXCIpO1xuICogICB9XG4gKiB9KTtcbiAqIGBgYFxuICovXG5hc3luYyBmdW5jdGlvbiBhdXRvY29tcGxldGVTZWFyY2hPYmplY3RzKHNlYXJjaCwgb2JqcywgZGlzcGxheUtleSwgdmFsdWVLZXkpIHtcbiAgICBpZiAodHlwZW9mIHNlYXJjaCAhPT0gJ3N0cmluZycpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgRXhwZWN0aW5nIGEgc3RyaW5nIGZvciBcInNlYXJjaFwiIHBhcmFtZXRlciBidXQgcmVjZWl2ZWQgJHtzZWFyY2h9YCk7XG4gICAgfVxuICAgIGNvbnN0IG5vcm1hbGl6ZWRTZWFyY2ggPSBzZWFyY2gudG9Mb3dlckNhc2UoKTtcbiAgICBjb25zdCBtZXRhZGF0YVJlc3VsdHMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IG9iaiBvZiBvYmpzKSB7XG4gICAgICAgIGNvbnN0IGRpc3BsYXkgPSBvYmpbZGlzcGxheUtleV07XG4gICAgICAgIGlmICghZGlzcGxheS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKG5vcm1hbGl6ZWRTZWFyY2gpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB2YWx1ZSA9IG9ialt2YWx1ZUtleV07XG4gICAgICAgIG1ldGFkYXRhUmVzdWx0cy5wdXNoKHsgZGlzcGxheSwgdmFsdWUgfSk7XG4gICAgfVxuICAgIHJldHVybiBtZXRhZGF0YVJlc3VsdHM7XG59XG5leHBvcnRzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMgPSBhdXRvY29tcGxldGVTZWFyY2hPYmplY3RzO1xuLyoqXG4gKiBAZGVwcmVjYXRlZCBJZiB5b3UgaGF2ZSBhIGhhcmRjb2RlZCBhcnJheSBvZiBhdXRvY29tcGxldGUgb3B0aW9ucywgc2ltcGx5IGluY2x1ZGUgdGhhdCBhcnJheVxuICogYXMgdGhlIHZhbHVlIG9mIHRoZSBgYXV0b2NvbXBsZXRlYCBwcm9wZXJ0eSBpbiB5b3VyIHBhcmFtZXRlciBkZWZpbml0aW9uLiBUaGVyZSBpcyBubyBsb25nZXJcbiAqIGFueSBuZWVkZWQgdG8gd3JhcCBhIHZhbHVlIHdpdGggdGhpcyBmb3JtdWxhLlxuICovXG5mdW5jdGlvbiBtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhKG9wdGlvbnMpIHtcbiAgICByZXR1cm4gbWFrZU1ldGFkYXRhRm9ybXVsYSgoX2NvbnRleHQsIHNlYXJjaCkgPT4gc2ltcGxlQXV0b2NvbXBsZXRlKHNlYXJjaCwgb3B0aW9ucyksIHtcbiAgICAgICAgLy8gQSBjb25uZWN0aW9uIHdvbid0IGJlIHVzZWQgaGVyZSwgYnV0IGlmIHRoZSBwYXJlbnQgZm9ybXVsYSB1c2VzIGEgY29ubmVjdGlvblxuICAgICAgICAvLyB0aGUgZXhlY3V0aW9uIGNvZGUgaXMgZ29pbmcgdG8gdHJ5IHRvIHBhc3MgaXQgaGVyZS4gV2Ugc2hvdWxkIGZpeCB0aGF0LlxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGFwaV90eXBlc18xLkNvbm5lY3Rpb25SZXF1aXJlbWVudC5PcHRpb25hbCxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYSA9IG1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGE7XG5mdW5jdGlvbiBpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgb2JqLnNjaGVtYTtcbn1cbmZ1bmN0aW9uIGlzUmVzcG9uc2VFeGFtcGxlVGVtcGxhdGUob2JqKSB7XG4gICAgcmV0dXJuIG9iaiAmJiBvYmouZXhhbXBsZTtcbn1cbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZU9iamVjdEZvcm11bGEoeyByZXNwb25zZSwgLi4uZGVmaW5pdGlvbiB9KSB7XG4gICAgbGV0IHNjaGVtYTtcbiAgICBpZiAocmVzcG9uc2UpIHtcbiAgICAgICAgaWYgKGlzUmVzcG9uc2VIYW5kbGVyVGVtcGxhdGUocmVzcG9uc2UpICYmIHJlc3BvbnNlLnNjaGVtYSkge1xuICAgICAgICAgICAgLy8gU2luY2UgdGhlIHNjaGVtYSBtYXkgYmUgcmUtdXNlZCwgbWFrZSBhIGNvcHkuXG4gICAgICAgICAgICBjb25zdCBpbnB1dFNjaGVtYSA9ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkocmVzcG9uc2Uuc2NoZW1hKTtcbiAgICAgICAgICAgIHJlc3BvbnNlLnNjaGVtYSA9ICgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKGlucHV0U2NoZW1hKTtcbiAgICAgICAgICAgIHNjaGVtYSA9IHJlc3BvbnNlLnNjaGVtYTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmIChpc1Jlc3BvbnNlRXhhbXBsZVRlbXBsYXRlKHJlc3BvbnNlKSkge1xuICAgICAgICAgICAgLy8gVE9ETyhhbGV4ZCk6IEZpZ3VyZSBvdXQgd2hhdCB0byBkbyB3aXRoIGV4YW1wbGVzLlxuICAgICAgICAgICAgLy8gc2NoZW1hID0gZ2VuZXJhdGVTY2hlbWEocmVzcG9uc2UuZXhhbXBsZSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgbGV0IGV4ZWN1dGUgPSBkZWZpbml0aW9uLmV4ZWN1dGU7XG4gICAgaWYgKGlzUmVzcG9uc2VIYW5kbGVyVGVtcGxhdGUocmVzcG9uc2UpKSB7XG4gICAgICAgIGNvbnN0IHsgb25FcnJvciB9ID0gcmVzcG9uc2U7XG4gICAgICAgIGNvbnN0IHdyYXBwZWRFeGVjdXRlID0gZXhlY3V0ZTtcbiAgICAgICAgY29uc3QgcmVzcG9uc2VIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzEuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIpKHJlc3BvbnNlKTtcbiAgICAgICAgZXhlY3V0ZSA9IGFzeW5jIGZ1bmN0aW9uIGV4ZWMocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBsZXQgcmVzdWx0O1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICByZXN1bHQgPSBhd2FpdCB3cmFwcGVkRXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgIGlmIChvbkVycm9yKSB7XG4gICAgICAgICAgICAgICAgICAgIHJlc3VsdCA9IG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gcmVzcG9uc2VIYW5kbGVyKHsgYm9keTogcmVzdWx0IHx8IHt9LCBzdGF0dXM6IDIwMCwgaGVhZGVyczoge30gfSk7XG4gICAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCBkZWZpbml0aW9uLCB7XG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICBleGVjdXRlLFxuICAgICAgICBzY2hlbWEsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VPYmplY3RGb3JtdWxhID0gbWFrZU9iamVjdEZvcm11bGE7XG4vKipcbiAqIFdyYXBwZXIgdG8gcHJvZHVjZSBhIHN5bmMgdGFibGUgZGVmaW5pdGlvbi4gQWxsIChub24tZHluYW1pYykgc3luYyB0YWJsZXMgc2hvdWxkIGJlIGNyZWF0ZWRcbiAqIHVzaW5nIHRoaXMgd3JhcHBlciByYXRoZXIgdGhhbiBkZWNsYXJpbmcgYSBzeW5jIHRhYmxlIGRlZmluaXRpb24gb2JqZWN0IGRpcmVjdGx5LlxuICpcbiAqIFRoaXMgd3JhcHBlciBkb2VzIGEgdmFyaWV0eSBvZiBoZWxwZnVsIHRoaW5ncywgaW5jbHVkaW5nXG4gKiAqIERvaW5nIGJhc2ljIHZhbGlkYXRpb24gb2YgdGhlIHByb3ZpZGVkIGRlZmluaXRpb24uXG4gKiAqIE5vcm1hbGl6aW5nIHRoZSBzY2hlbWEgZGVmaW5pdGlvbiB0byBjb25mb3JtIHRvIENvZGEtcmVjb21tZW5kZWQgc3ludGF4LlxuICogKiBXcmFwcGluZyB0aGUgZXhlY3V0ZSBmb3JtdWxhIHRvIG5vcm1hbGl6ZSByZXR1cm4gdmFsdWVzIHRvIG1hdGNoIHRoZSBub3JtYWxpemVkIHNjaGVtYS5cbiAqXG4gKiBTZWUgW05vcm1hbGl6YXRpb25dKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2FkdmFuY2VkL3NjaGVtYXMvI25vcm1hbGl6YXRpb24pIGZvciBtb3JlIGluZm9ybWF0aW9uIGFib3V0IHNjaGVtYSBub3JtYWxpemF0aW9uLlxuICovXG5mdW5jdGlvbiBtYWtlU3luY1RhYmxlKHsgbmFtZSwgZGVzY3JpcHRpb24sIGlkZW50aXR5TmFtZSwgc2NoZW1hOiBpbnB1dFNjaGVtYSwgZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50LCBkeW5hbWljT3B0aW9ucyA9IHt9LCByb2xlLCB9KSB7XG4gICAgY29uc3QgeyBnZXRTY2hlbWE6IGdldFNjaGVtYURlZiwgZW50aXR5TmFtZSwgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zIH0gPSBkeW5hbWljT3B0aW9ucztcbiAgICBjb25zdCB7IGV4ZWN1dGU6IHdyYXBwZWRFeGVjdXRlLCBleGVjdXRlVXBkYXRlOiB3cmFwcGVkRXhlY3V0ZVVwZGF0ZSwgZXhlY3V0ZUdldFBlcm1pc3Npb25zLCBvbkVycm9yLCAuLi5kZWZpbml0aW9uIH0gPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgIC8vIFNpbmNlIHdlIG11dGF0ZSBzY2hlbWFEZWYsIHdlIG5lZWQgdG8gbWFrZSBhIGNvcHkgc28gdGhlIGlucHV0IHNjaGVtYSBjYW4gYmUgcmV1c2VkIGFjcm9zcyBzeW5jIHRhYmxlcy5cbiAgICBjb25zdCBzY2hlbWFEZWYgPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKGlucHV0U2NoZW1hKTtcbiAgICAvLyBIeWRyYXRlIHRoZSBzY2hlbWEncyBpZGVudGl0eS5cbiAgICBpZiAoIWlkZW50aXR5TmFtZSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyBtdXN0IHNldCBhbiBpZGVudGl0eU5hbWVgKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYURlZi5pZGVudGl0eSkge1xuICAgICAgICBpZiAoc2NoZW1hRGVmLmlkZW50aXR5Lm5hbWUgJiYgc2NoZW1hRGVmLmlkZW50aXR5Lm5hbWUgIT09IGlkZW50aXR5TmFtZSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBJZGVudGl0eSBuYW1lIG1pc21hdGNoIGZvciBzeW5jIHRhYmxlICR7bmFtZX0uIEVpdGhlciByZW1vdmUgdGhlIHNjaGVtYSdzIGlkZW50aXR5Lm5hbWUgKCR7c2NoZW1hRGVmLmlkZW50aXR5Lm5hbWV9KSBvciBlbnN1cmUgaXQgbWF0Y2hlcyB0aGUgdGFibGUncyBpZGVudGl0eU5hbWUgKCR7aWRlbnRpdHlOYW1lfSkuYCk7XG4gICAgICAgIH1cbiAgICAgICAgc2NoZW1hRGVmLmlkZW50aXR5ID0geyAuLi5zY2hlbWFEZWYuaWRlbnRpdHksIG5hbWU6IGlkZW50aXR5TmFtZSB9O1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgc2NoZW1hRGVmLmlkZW50aXR5ID0geyBuYW1lOiBpZGVudGl0eU5hbWUgfTtcbiAgICB9XG4gICAgaWYgKHJvbGUgPT09IGFwaV90eXBlc181LlRhYmxlUm9sZS5Vc2Vycykge1xuICAgICAgICBpZiAoIXNjaGVtYURlZi51c2VyRW1haWxQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLlVzZXJzfSBtdXN0IHNldCBhIHVzZXJFbWFpbFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFzY2hlbWFEZWYudXNlcklkUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Vc2Vyc30gbXVzdCBzZXQgYSB1c2VySWRQcm9wZXJ0eWApO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmIChyb2xlID09PSBhcGlfdHlwZXNfNS5UYWJsZVJvbGUuR3JvdXBNZW1iZXJzKSB7XG4gICAgICAgIGlmICghc2NoZW1hRGVmLmdyb3VwSWRQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLkdyb3VwTWVtYmVyc30gbXVzdCBzZXQgYSBncm91cElkUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXNjaGVtYURlZi51c2VySWRQcm9wZXJ0eSAmJiAhc2NoZW1hRGVmLm1lbWJlckdyb3VwSWRQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLkdyb3VwTWVtYmVyc30gbXVzdCBzZXQgYSB1c2VySWRQcm9wZXJ0eSBvciBtZW1iZXJHcm91cElkUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBnZXRTY2hlbWEgPSB3cmFwR2V0U2NoZW1hKHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldFNjaGVtYURlZikpO1xuICAgIGNvbnN0IHNjaGVtYSA9ICgwLCBzY2hlbWFfMy5tYWtlT2JqZWN0U2NoZW1hKShzY2hlbWFEZWYpO1xuICAgIGxldCBuYW1lZFByb3BlcnR5T3B0aW9ucyA9IG1vdmVKc1Byb3BlcnR5T3B0aW9uc0Z1bmN0aW9uc1RvRm9ybXVsYXMoe1xuICAgICAgICBpbnB1dFNjaGVtYSxcbiAgICAgICAgc2NoZW1hLFxuICAgICAgICBpZGVudGl0eU5hbWUsXG4gICAgfSk7XG4gICAgaWYgKGR5bmFtaWNPcHRpb25zLnByb3BlcnR5T3B0aW9ucykge1xuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9ucyAhPT0gbnVsbCAmJiBuYW1lZFByb3BlcnR5T3B0aW9ucyAhPT0gdm9pZCAwID8gbmFtZWRQcm9wZXJ0eU9wdGlvbnMgOiAobmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSB7fSk7XG4gICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zW2FwaV90eXBlc18yLk9wdGlvbnNUeXBlLkR5bmFtaWNdID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEoe1xuICAgICAgICAgICAgZXhlY3V0ZTogZHluYW1pY09wdGlvbnMucHJvcGVydHlPcHRpb25zLFxuICAgICAgICAgICAgc2NoZW1hOiAoMCwgc2NoZW1hXzMubWFrZU9iamVjdFNjaGVtYSkoe1xuICAgICAgICAgICAgICAgIC8vIEEgZHluYW1pYyBhdXRvY29tcGxldGUgZm9ybXVsYSBjYW4gcmV0dXJuIGRpZmZlcmVudCByZXN1bHQgdHlwZXMgZGVwZW5kaW5nXG4gICAgICAgICAgICAgICAgLy8gb24gd2hpY2ggcHJvcGVydHkgaXMgYmVpbmcgYXV0b2NvbXBsZXRlZCwgc28gdGhlcmUncyBubyBhY2N1cmF0ZSBzY2hlbWFcbiAgICAgICAgICAgICAgICAvLyB0eXBlIHRvIHNldCBvbiB0aGUgZm9ybXVsYS4gV2UganVzdCB1c2UgYW4gZW1wdHkgb2JqZWN0IHNjaGVtYSwgYnV0IGl0IGNvdWxkXG4gICAgICAgICAgICAgICAgLy8gYmUgYW55dGhpbmcuXG4gICAgICAgICAgICAgICAgcHJvcGVydGllczoge30sXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIG5hbWU6IGAke2lkZW50aXR5TmFtZX0uRHluYW1pY1Byb3BlcnR5T3B0aW9uc2AsXG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBjb25zdCBub3JtYWxpemVkU2NoZW1hID0gKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoc2NoZW1hKTtcbiAgICBjb25zdCBmb3JtdWxhU2NoZW1hID0gZ2V0U2NoZW1hXG4gICAgICAgID8gdW5kZWZpbmVkXG4gICAgICAgIDogeyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksIGl0ZW1zOiBub3JtYWxpemVkU2NoZW1hIH07XG4gICAgY29uc3QgeyBpZGVudGl0eSwgaWQsIHByaW1hcnkgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgaWYgKCEocHJpbWFyeSAmJiBpZCkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgc2hvdWxkIGhhdmUgZGVmaW5lZCBwcm9wZXJ0aWVzIGZvciBpZFByb3BlcnR5IGFuZCBkaXNwbGF5UHJvcGVydHlgKTtcbiAgICB9XG4gICAgaWYgKCFpZGVudGl0eSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFVua25vd24gZXJyb3IgY3JlYXRpbmcgc3luYyB0YWJsZSBpZGVudGl0eWApO1xuICAgIH1cbiAgICBpZiAobmFtZS5pbmNsdWRlcygnICcpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignU3luYyB0YWJsZSBuYW1lIHNob3VsZCBub3QgaW5jbHVkZSBzcGFjZXMnKTtcbiAgICB9XG4gICAgY29uc3QgcmVzcG9uc2VIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzEuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIpKHsgc2NoZW1hOiBmb3JtdWxhU2NoZW1hIH0pO1xuICAgIGNvbnN0IGV4ZWN1dGUgPSBhc3luYyBmdW5jdGlvbiBleGVjKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICBsZXQgc3luY1Jlc3VsdDtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHN5bmNSZXN1bHQgPSAoYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSkgfHwge307XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLy8gb25FcnJvciBzaG91bGQgdGhyb3csIGJ1dCBpZiBpdCBkb2Vzbid0IHdlJ2xsIGp1c3QgcmV0aHJvdyB0aGUgb3JpZ2luYWwgZXJyb3IuXG4gICAgICAgICAgICBvbkVycm9yID09PSBudWxsIHx8IG9uRXJyb3IgPT09IHZvaWQgMCA/IHZvaWQgMCA6IG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhcHBsaWVkU2NoZW1hID0gY29udGV4dC5zeW5jLnNjaGVtYTtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gcmVzcG9uc2VIYW5kbGVyKHsgYm9keTogc3luY1Jlc3VsdC5yZXN1bHQgfHwgW10sIHN0YXR1czogMjAwLCBoZWFkZXJzOiB7fSB9LCBhcHBsaWVkU2NoZW1hKTtcbiAgICAgICAgY29uc3QgeyBjb250aW51YXRpb24sIGNvbXBsZXRpb24sIGRlbGV0ZWRJdGVtSWRzLCBkZWxldGVkUm93SWRzLCBkZWxldGlvblByZWRpY2F0ZSB9ID0gc3luY1Jlc3VsdDtcbiAgICAgICAgY29uc3QgcmV0dXJuVmFsdWUgPSB7XG4gICAgICAgICAgICByZXN1bHQsXG4gICAgICAgIH07XG4gICAgICAgIGlmIChjb250aW51YXRpb24pIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLmNvbnRpbnVhdGlvbiA9IGNvbnRpbnVhdGlvbjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoY29tcGxldGlvbikge1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuY29tcGxldGlvbiA9IGNvbXBsZXRpb247XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRlbGV0ZWRSb3dJZHMgIT09IG51bGwgJiYgZGVsZXRlZFJvd0lkcyAhPT0gdm9pZCAwID8gZGVsZXRlZFJvd0lkcyA6IGRlbGV0ZWRJdGVtSWRzKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5kZWxldGVkUm93SWRzID0gZGVsZXRlZFJvd0lkcyAhPT0gbnVsbCAmJiBkZWxldGVkUm93SWRzICE9PSB2b2lkIDAgPyBkZWxldGVkUm93SWRzIDogZGVsZXRlZEl0ZW1JZHM7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5kZWxldGVkSXRlbUlkcyA9IHJldHVyblZhbHVlLmRlbGV0ZWRSb3dJZHM7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRlbGV0aW9uUHJlZGljYXRlKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5kZWxldGlvblByZWRpY2F0ZSA9IGRlbGV0aW9uUHJlZGljYXRlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZXR1cm5WYWx1ZTtcbiAgICB9O1xuICAgIGNvbnN0IGV4ZWN1dGVVcGRhdGUgPSB3cmFwcGVkRXhlY3V0ZVVwZGF0ZVxuICAgICAgICA/IGFzeW5jIGZ1bmN0aW9uIGV4ZWNVcGRhdGUocGFyYW1zLCB1cGRhdGVzLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBjb25zdCB7IHJlc3VsdCB9ID0gKGF3YWl0IHdyYXBwZWRFeGVjdXRlVXBkYXRlKHBhcmFtcywgdXBkYXRlcywgY29udGV4dCkpIHx8IHt9O1xuICAgICAgICAgICAgY29uc3QgYXBwbGllZFNjaGVtYSA9IGNvbnRleHQuc3luYy5zY2hlbWE7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIHJlc3VsdDogcmVzcG9uc2VIYW5kbGVyKHsgYm9keTogcmVzdWx0IHx8IFtdLCBzdGF0dXM6IDIwMCwgaGVhZGVyczoge30gfSwgYXBwbGllZFNjaGVtYSksXG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIDogdW5kZWZpbmVkO1xuICAgIHJldHVybiB7XG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICBzY2hlbWE6IG5vcm1hbGl6ZWRTY2hlbWEsXG4gICAgICAgIGlkZW50aXR5TmFtZSxcbiAgICAgICAgZ2V0dGVyOiB7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY2FjaGVUdGxTZWNzOiAwLFxuICAgICAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgICAgIGV4ZWN1dGVVcGRhdGUsXG4gICAgICAgICAgICBzY2hlbWE6IGZvcm11bGFTY2hlbWEsXG4gICAgICAgICAgICBpc1N5bmNGb3JtdWxhOiB0cnVlLFxuICAgICAgICAgICAgc3VwcG9ydHNVcGRhdGVzOiBCb29sZWFuKGV4ZWN1dGVVcGRhdGUpLFxuICAgICAgICAgICAgc3VwcG9ydHNHZXRQZXJtaXNzaW9uczogQm9vbGVhbihleGVjdXRlR2V0UGVybWlzc2lvbnMpLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBkZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgICAgIGV4ZWN1dGVHZXRQZXJtaXNzaW9uczogZXhlY3V0ZUdldFBlcm1pc3Npb25zLFxuICAgICAgICB9LFxuICAgICAgICBnZXRTY2hlbWE6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGdldFNjaGVtYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgZW50aXR5TmFtZSxcbiAgICAgICAgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zLFxuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uczogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKG5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICByb2xlLFxuICAgIH07XG59XG5leHBvcnRzLm1ha2VTeW5jVGFibGUgPSBtYWtlU3luY1RhYmxlO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlU3luY1RhYmxlTGVnYWN5KG5hbWUsIHNjaGVtYSwgZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50LCBkeW5hbWljT3B0aW9ucyA9IHt9KSB7XG4gICAgdmFyIF9hO1xuICAgIGlmICghKChfYSA9IHNjaGVtYS5pZGVudGl0eSkgPT09IG51bGwgfHwgX2EgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9hLm5hbWUpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignTGVnYWN5IHN5bmMgdGFibGVzIG11c3Qgc3BlY2lmeSBpZGVudGl0eS5uYW1lJyk7XG4gICAgfVxuICAgIGlmIChzY2hlbWEuX19wYWNrSWQpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdEbyBub3QgdXNlIHRoZSBfX3BhY2tJZCBmaWVsZCwgaXQgaXMgb25seSBmb3IgaW50ZXJuYWwgQ29kYSB1c2UuJyk7XG4gICAgfVxuICAgIHJldHVybiBtYWtlU3luY1RhYmxlKHtcbiAgICAgICAgbmFtZSxcbiAgICAgICAgaWRlbnRpdHlOYW1lOiBzY2hlbWEuaWRlbnRpdHkubmFtZSxcbiAgICAgICAgc2NoZW1hLFxuICAgICAgICBmb3JtdWxhLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIGR5bmFtaWNPcHRpb25zLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlU3luY1RhYmxlTGVnYWN5ID0gbWFrZVN5bmNUYWJsZUxlZ2FjeTtcbi8qKlxuICogQ3JlYXRlcyBhIGR5bmFtaWMgc3luYyB0YWJsZSBkZWZpbml0aW9uLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZUR5bmFtaWNTeW5jVGFibGUoe1xuICogICBuYW1lOiBcIk15U3luY1RhYmxlXCIsXG4gKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmN0aW9uKGNvbnRleHQpID0+IHtcbiAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkubmFtZTtcbiAqICAgfSxcbiAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCkgPT4ge1xuICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5icm93c2VyTGluaztcbiAqICAgfSxcbiAqICAgLi4uXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRHluYW1pY1N5bmNUYWJsZSh7IG5hbWUsIGRlc2NyaXB0aW9uLCBnZXROYW1lOiBnZXROYW1lRGVmLCBnZXRTY2hlbWE6IGdldFNjaGVtYURlZiwgaWRlbnRpdHlOYW1lLCBnZXREaXNwbGF5VXJsOiBnZXREaXNwbGF5VXJsRGVmLCBmb3JtdWxhLCBsaXN0RHluYW1pY1VybHM6IGxpc3REeW5hbWljVXJsc0RlZiwgc2VhcmNoRHluYW1pY1VybHM6IHNlYXJjaER5bmFtaWNVcmxzRGVmLCBlbnRpdHlOYW1lLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQsIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucywgcGxhY2Vob2xkZXJTY2hlbWE6IHBsYWNlaG9sZGVyU2NoZW1hSW5wdXQsIHByb3BlcnR5T3B0aW9ucywgfSkge1xuICAgIGNvbnN0IHBsYWNlaG9sZGVyU2NoZW1hID0gcGxhY2Vob2xkZXJTY2hlbWFJbnB1dCB8fFxuICAgICAgICAvLyBkZWZhdWx0IHBsYWNlaG9sZGVyIG9ubHkgc2hvd3MgYSBjb2x1bW4gb2YgaWQsIHdoaWNoIHdpbGwgYmUgcmVwbGFjZWQgbGF0ZXIgYnkgdGhlIGR5bmFtaWMgc2NoZW1hLlxuICAgICAgICAoMCwgc2NoZW1hXzMubWFrZU9iamVjdFNjaGVtYSkoe1xuICAgICAgICAgICAgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgICAgICAgIGlkUHJvcGVydHk6ICdpZCcsXG4gICAgICAgICAgICBkaXNwbGF5UHJvcGVydHk6ICdpZCcsXG4gICAgICAgICAgICBpZGVudGl0eTogeyBuYW1lOiBpZGVudGl0eU5hbWUgfSxcbiAgICAgICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICAgICAgICBpZDogeyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgICAgICAgICB9LFxuICAgICAgICB9KTtcbiAgICBjb25zdCBnZXROYW1lID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0TmFtZURlZik7XG4gICAgY29uc3QgZ2V0U2NoZW1hID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0U2NoZW1hRGVmKTtcbiAgICBjb25zdCBnZXREaXNwbGF5VXJsID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0RGlzcGxheVVybERlZik7XG4gICAgY29uc3QgbGlzdER5bmFtaWNVcmxzID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24obGlzdER5bmFtaWNVcmxzRGVmKTtcbiAgICBjb25zdCBzZWFyY2hEeW5hbWljVXJscyA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKHNlYXJjaER5bmFtaWNVcmxzRGVmKTtcbiAgICBjb25zdCB0YWJsZSA9IG1ha2VTeW5jVGFibGUoe1xuICAgICAgICBuYW1lLFxuICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgaWRlbnRpdHlOYW1lLFxuICAgICAgICBzY2hlbWE6IHBsYWNlaG9sZGVyU2NoZW1hLFxuICAgICAgICBmb3JtdWxhLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIGR5bmFtaWNPcHRpb25zOiB7IGdldFNjaGVtYSwgZW50aXR5TmFtZSwgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zLCBwcm9wZXJ0eU9wdGlvbnMgfSxcbiAgICB9KTtcbiAgICByZXR1cm4ge1xuICAgICAgICAuLi50YWJsZSxcbiAgICAgICAgaXNEeW5hbWljOiB0cnVlLFxuICAgICAgICBnZXREaXNwbGF5VXJsOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShnZXREaXNwbGF5VXJsLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBsaXN0RHluYW1pY1VybHM6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGxpc3REeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgc2VhcmNoRHluYW1pY1VybHM6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKHNlYXJjaER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBnZXROYW1lOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShnZXROYW1lLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgIH07XG59XG5leHBvcnRzLm1ha2VEeW5hbWljU3luY1RhYmxlID0gbWFrZUR5bmFtaWNTeW5jVGFibGU7XG4vKipcbiAqIEhlbHBlciB0byBnZW5lcmF0ZSBhIGZvcm11bGEgdGhhdCBmZXRjaGVzIGEgbGlzdCBvZiBlbnRpdGllcyBmcm9tIGEgZ2l2ZW4gVVJMIGFuZCByZXR1cm5zIHRoZW0uXG4gKlxuICogT25lIG9mIHRoZSBzaW1wbGVzdCBidXQgbW9zdCBjb21tb24gdXNlIGNhc2VzIGZvciBhIHBhY2sgZm9ybXVsYSBpcyB0byBtYWtlIGEgcmVxdWVzdCB0byBhbiBBUElcbiAqIGVuZHBvaW50IHRoYXQgcmV0dXJucyBhIGxpc3Qgb2Ygb2JqZWN0cywgYW5kIHRoZW4gcmV0dXJuIHRob3NlIG9iamVjdHMgZWl0aGVyIGFzLWlzXG4gKiBvciB3aXRoIHNsaWdodCB0cmFuc2Zvcm1hdGlvbnMuIFRoZSBjYW4gYmUgYWNjb21wbGlzaGVkIHdpdGggYW4gYGV4ZWN1dGVgIGZ1bmN0aW9uIHRoYXQgZG9lc1xuICogZXhhY3RseSB0aGF0LCBidXQgYWx0ZXJuYXRpdmVseSB5b3UgY291bGQgdXNlIGBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYWAgYW5kIGFuXG4gKiBgZXhlY3V0ZWAgaW1wbGVtZW50YXRpb24gd2lsbCBiZSBnZW5lcmF0ZWQgZm9yIHlvdS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSh7XG4gKiAgIG5hbWU6IFwiVXNlcnNcIixcbiAqICAgZGVzY3JpcHRpb246IFwiUmV0dXJucyBhIGxpc3Qgb2YgdXNlcnMuXCJcbiAqICAgLy8gVGhpcyB3aWxsIGdlbmVyYXRlIGFuIGBleGVjdXRlYCBmdW5jdGlvbiB0aGF0IG1ha2VzIGEgR0VUIHJlcXVlc3QgdG8gdGhlIGdpdmVuIFVSTC5cbiAqICAgcmVxdWVzdDoge1xuICogICAgIG1ldGhvZDogJ0dFVCcsXG4gKiAgICAgdXJsOiAnaHR0cHM6Ly9hcGkuZXhhbXBsZS5jb20vdXNlcnMnLFxuICogICB9LFxuICogICByZXNwb25zZToge1xuICogICAgIC8vIFN1cHBvc2UgdGhlIHJlc3BvbnNlIGJvZHkgaGFzIHRoZSBmb3JtIGB7dXNlcnM6IFt7IC4uLnVzZXIxIH0sIHsgLi4udXNlcjIgfV19YC5cbiAqICAgICAvLyBUaGlzIFwicHJvamVjdGlvblwiIGtleSB0ZWxscyB0aGUgYGV4ZWN1dGVgIGZ1bmN0aW9uIHRoYXQgdGhlIGxpc3Qgb2YgcmVzdWx0cyB0byByZXR1cm5cbiAqICAgICAvLyBjYW4gYmUgZm91bmQgaW4gdGhlIG9iamVjdCBwcm9wZXJ0eSBgdXNlcnNgLiBJZiBvbWl0dGVkLCB0aGUgcmVzcG9uc2UgYm9keSBpdHNlbGZcbiAqICAgICAvLyBzaG91bGQgYmUgdGhlIGxpc3Qgb2YgcmVzdWx0cy5cbiAqICAgICBwcm9qZWN0S2V5OiAndXNlcnMnLFxuICogICAgIHNjaGVtYTogVXNlclNjaGVtYSxcbiAqICAgfSxcbiAqIH0pO1xuICovXG5mdW5jdGlvbiBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSh7IHJlc3BvbnNlLCAuLi5kZWZpbml0aW9uIH0pIHtcbiAgICBjb25zdCB7IHJlcXVlc3QsIC4uLnJlc3QgfSA9IGRlZmluaXRpb247XG4gICAgY29uc3QgeyBwYXJhbWV0ZXJzIH0gPSByZXN0O1xuICAgIHJlc3BvbnNlLnNjaGVtYSA9IHJlc3BvbnNlLnNjaGVtYSA/ICgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHJlc3BvbnNlLnNjaGVtYSkgOiB1bmRlZmluZWQ7XG4gICAgY29uc3QgeyBvbkVycm9yIH0gPSByZXNwb25zZTtcbiAgICBjb25zdCByZXF1ZXN0SGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18yLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIpKHJlcXVlc3QsIHBhcmFtZXRlcnMpO1xuICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKShyZXNwb25zZSk7XG4gICAgZnVuY3Rpb24gZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgcmV0dXJuIGNvbnRleHQuZmV0Y2hlclxuICAgICAgICAgICAgLmZldGNoKHJlcXVlc3RIYW5kbGVyKHBhcmFtcykpXG4gICAgICAgICAgICAuY2F0Y2goZXJyID0+IHtcbiAgICAgICAgICAgIC8vIG9uRXJyb3Igc2hvdWxkIHRocm93LCBidXQgaWYgaXQgZG9lc24ndCB3ZSdsbCBqdXN0IHJldGhyb3cgdGhlIG9yaWdpbmFsIGVycm9yLlxuICAgICAgICAgICAgb25FcnJvciA9PT0gbnVsbCB8fCBvbkVycm9yID09PSB2b2lkIDAgPyB2b2lkIDAgOiBvbkVycm9yKGVycik7XG4gICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgIH0pXG4gICAgICAgICAgICAudGhlbihyZXNwb25zZUhhbmRsZXIpO1xuICAgIH1cbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgcmVzdCwge1xuICAgICAgICBleGVjdXRlLFxuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgc2NoZW1hOiByZXNwb25zZS5zY2hlbWEsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhID0gbWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGE7XG4vLyBUT0RPKGpvbmF0aGFuL2Vrb2xlZGEpOiBGbGVzaCBvdXQgYSBndWlkZSBmb3IgZW1wdHkgZm9ybXVsYXMgaWYgdGhpcyBpcyBzb21ldGhpbmcgd2UgY2FyZSB0byBzdXBwb3J0LlxuLy8gV2UgcHJvYmFibHkgYWxzbyBuZWVkIHRoZSBidWlsZGVyJ3MgYWRkRm9ybXVsYSgpIG1ldGhvZCB0byBzdXBwb3J0IGVtcHR5IGZvcm11bGEgZGVmcyBpZiBpdCBkb2Vzbid0IGFscmVhZHkuXG4vKipcbiAqIENyZWF0ZXMgdGhlIGRlZmluaXRpb24gb2YgYW4gXCJlbXB0eVwiIGZvcm11bGEsIHRoYXQgaXMsIGEgZm9ybXVsYSB0aGF0IHVzZXMgYSB7QGxpbmsgUmVxdWVzdEhhbmRsZXJUZW1wbGF0ZX1cbiAqIHRvIGRlZmluZSBhbiBpbXBsZW1lbnRhdGlvbiBmb3IgdGhlIGZvcm11bGEgcmF0aGVyIHRoYW4gaW1wbGVtZW50aW5nIGFuIGFjdHVhbCBgZXhlY3V0ZWAgZnVuY3Rpb25cbiAqIGluIEphdmFTY3JpcHQuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogY29kYS5tYWtlRW1wdHlGb3JtdWxhKHtcbiAgICBuYW1lOiBcIkdldFdpZGdldFwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIkdldHMgYSB3aWRnZXQuXCIsXG4gICAgcmVxdWVzdDoge1xuICAgICAgdXJsOiBcImh0dHBzOi8vZXhhbXBsZS5jb20vd2lkZ2V0cy97aWR9XCIsXG4gICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgfSxcbiAgICBwYXJhbWV0ZXJzOiBbXG4gICAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe3R5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsIG5hbWU6IFwiaWRcIiwgZGVzY3JpcHRpb246IFwiVGhlIElEIG9mIHRoZSB3aWRnZXQgdG8gZ2V0LlwifSksXG4gICAgXSxcbiAgfSksXG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZUVtcHR5Rm9ybXVsYShkZWZpbml0aW9uKSB7XG4gICAgY29uc3QgeyByZXF1ZXN0LCAuLi5yZXN0IH0gPSBkZWZpbml0aW9uO1xuICAgIGNvbnN0IHsgcGFyYW1ldGVycyB9ID0gcmVzdDtcbiAgICBjb25zdCByZXF1ZXN0SGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18yLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIpKHJlcXVlc3QsIHBhcmFtZXRlcnMpO1xuICAgIGZ1bmN0aW9uIGV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgIHJldHVybiBjb250ZXh0LmZldGNoZXIuZmV0Y2gocmVxdWVzdEhhbmRsZXIocGFyYW1zKSkudGhlbigoKSA9PiAnJyk7XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCByZXN0LCB7XG4gICAgICAgIGV4ZWN1dGUsXG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlRW1wdHlGb3JtdWxhID0gbWFrZUVtcHR5Rm9ybXVsYTtcbmZ1bmN0aW9uIG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucyhuYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgaWYgKCFuYW1lZFByb3BlcnR5T3B0aW9ucykge1xuICAgICAgICByZXR1cm4gbmFtZWRQcm9wZXJ0eU9wdGlvbnM7XG4gICAgfVxuICAgIGNvbnN0IHJlc3VsdCA9IHt9O1xuICAgIGZvciAoY29uc3QgbmFtZSBvZiBPYmplY3Qua2V5cyhuYW1lZFByb3BlcnR5T3B0aW9ucykpIHtcbiAgICAgICAgcmVzdWx0W25hbWVdID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEobmFtZWRQcm9wZXJ0eU9wdGlvbnNbbmFtZV0sIGNvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG59XG5leHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucyA9IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucztcbmZ1bmN0aW9uIG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgIHZhciBfYTtcbiAgICBpZiAoZm9ybXVsYSAmJiBjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIC4uLmZvcm11bGEsXG4gICAgICAgICAgICBwYXJhbWV0ZXJzOiBmb3JtdWxhLnBhcmFtZXRlcnMubWFwKChwYXJhbSkgPT4ge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnBhcmFtLFxuICAgICAgICAgICAgICAgICAgICBhdXRvY29tcGxldGU6IHBhcmFtLmF1dG9jb21wbGV0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgPyBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShwYXJhbS5hdXRvY29tcGxldGUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudClcbiAgICAgICAgICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIHZhcmFyZ1BhcmFtZXRlcnM6IChfYSA9IGZvcm11bGEudmFyYXJnUGFyYW1ldGVycykgPT09IG51bGwgfHwgX2EgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9hLm1hcCgocGFyYW0pID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5wYXJhbSxcbiAgICAgICAgICAgICAgICAgICAgYXV0b2NvbXBsZXRlOiBwYXJhbS5hdXRvY29tcGxldGVcbiAgICAgICAgICAgICAgICAgICAgICAgID8gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEocGFyYW0uYXV0b2NvbXBsZXRlLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpXG4gICAgICAgICAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiBmb3JtdWxhO1xufVxuZXhwb3J0cy5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSA9IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhO1xuLy8gVGhpcyBoZWxwZXIgbWV0aG9kIGZpbmRzIGFueSBpbmxpbmUgb3B0aW9ucyBmdW5jdGlvbnMgaW4gYSBzdGF0aWMgc3luYyB0YWJsZSBzY2hlbWEuXG4vLyBUaGVzZSBmdW5jdGlvbnMgd2lsbCBuZWVkIHRvIGJlIGV4dHJhY3RlZCBpbnRvIHRoZSBcIm5hbWVkUHJvcGVydHlPcHRpb25zXCIgcHJvcGVydHkgb24gdGhlIHN5bmNcbi8vIHRhYmxlIGFuZCByZXBsYWNlZCB3aXRoIHN0cmluZ3MuXG4vL1xuLy8gTm90IHRoYXQgd2Ugd29uJ3QgZGV0ZWN0IG9wdGlvbnMgZnVuY3Rpb25zIHdpdGhpbiBuZXN0ZWQgb2JqZWN0IHNjaGVtYXMsIGJ1dCB0aGF0J3Mgbm90IG5lY2Vzc2FyeVxuLy8gaGVyZTogdGhlIG9ubHkgdHlwZXMgeW91IGNhbiBvcHRpb25zIGluIGEgMi13YXkgc2NoZW1hIGFyZSB0aGUgdG9wLWxldmVsIG9uZXMuXG5mdW5jdGlvbiBsaXN0UHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zKHNjaGVtYSkge1xuICAgIGNvbnN0IHJlc3VsdCA9IFtdO1xuICAgIGZvciAoY29uc3QgcHJvcGVydHlOYW1lIG9mIE9iamVjdC5rZXlzKHNjaGVtYS5wcm9wZXJ0aWVzKSkge1xuICAgICAgICBjb25zdCBwcm9wZXJ0eVNjaGVtYSA9ICgwLCBzY2hlbWFfNC5tYXliZVVud3JhcEFycmF5U2NoZW1hKShzY2hlbWEucHJvcGVydGllc1twcm9wZXJ0eU5hbWVdKTtcbiAgICAgICAgaWYgKCFwcm9wZXJ0eVNjaGVtYSB8fCAhKCdvcHRpb25zJyBpbiBwcm9wZXJ0eVNjaGVtYSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHsgb3B0aW9ucyB9ID0gcHJvcGVydHlTY2hlbWE7XG4gICAgICAgIGlmICghb3B0aW9ucykge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHR5cGVvZiBvcHRpb25zICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICByZXN1bHQucHVzaChwcm9wZXJ0eU5hbWUpO1xuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0O1xufVxuLy8gVE9ETyhkd2VpdHptYW4pOiBVc2UgZml4ZWRJZCBmb3IgdGhlIGF1dG9jb21wbGV0ZSBuYW1lIHdoZW4gYXZhaWxhYmxlIHRvIHN1cHBvcnQgcHJvcGVydHkgcmVuYW1lcy5cbi8vIEZpbmRzIGFueSBpbmxpbmUgb3B0aW9ucyBmdW5jdGlvbnMgd2l0aGluIHRoZSBpbnB1dFNjaGVtYSBhbmQgcmVwbGFjZXMgdGhlbVxuLy8gd2l0aCBzdHJpbmdzIHJlZmVyZW5jZXMgaW50byB0aGUgcmV0dXJuZWQgbmFtZWRQcm9wZXJ0eU9wdGlvbnMuXG5mdW5jdGlvbiBtb3ZlSnNQcm9wZXJ0eU9wdGlvbnNGdW5jdGlvbnNUb0Zvcm11bGFzKHsgaW5wdXRTY2hlbWEsIC8vIERPIE5PVCBNVVRBVEUgaW5wdXRTY2hlbWEhXG5zY2hlbWEsIGlkZW50aXR5TmFtZSwgfSkge1xuICAgIC8vIENvbnZlcnRpbmcgSlMgZnVuY3Rpb25zIHRvIHN0cmluZ3MgaGFwcGVucyBvbiBpbnB1dFNjaGVtYSBpbnN0ZWFkIG9mIHRoZSBkZWVwIGNvcGllZCB2ZXJzaW9uIGJlY2F1c2UgdGhlXG4gICAgLy8gZGVlcCBjb3B5IHdpbGwgaGF2ZSBhbHJlYWR5IHRocm93biBhd2F5IGFueSBKUyBmdW5jdGlvbnMuXG4gICAgY29uc3QgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSB7fTtcbiAgICBjb25zdCBwcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMgPSBsaXN0UHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zKGlucHV0U2NoZW1hKTtcbiAgICBpZiAoIXByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucy5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgZm9yIChjb25zdCBwcm9wZXJ0eU5hbWUgb2YgcHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zKSB7XG4gICAgICAgIGNvbnN0IGlucHV0U2NoZW1hV2l0aG91dEFycmF5ID0gKDAsIHNjaGVtYV80Lm1heWJlVW53cmFwQXJyYXlTY2hlbWEpKGlucHV0U2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSk7XG4gICAgICAgIGNvbnN0IG91dHB1dFNjaGVtYSA9ICgwLCBzY2hlbWFfNC5tYXliZVVud3JhcEFycmF5U2NoZW1hKShzY2hlbWEucHJvcGVydGllc1twcm9wZXJ0eU5hbWVdKTtcbiAgICAgICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikoKDAsIHNjaGVtYV83LnVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucykoaW5wdXRTY2hlbWFXaXRob3V0QXJyYXkpLCBgUHJvcGVydHkgXCIke3Byb3BlcnR5TmFtZX1cIiBtdXN0IGhhdmUgY29kYVR5cGUgb2YgVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0IG9yIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlIHRvIGNvbmZpZ3VyZSBwcm9wZXJ0eSBvcHRpb25zYCk7XG4gICAgICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKCgwLCBzY2hlbWFfNy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMpKG91dHB1dFNjaGVtYSksIGBQcm9wZXJ0eSBcIiR7cHJvcGVydHlOYW1lfVwiIGxvc3QgY29kYVR5cGUgb24gZGVlcCBjb3B5Py4uLmApO1xuICAgICAgICBvdXRwdXRTY2hlbWEub3B0aW9ucyA9IHByb3BlcnR5TmFtZTtcbiAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnNbcHJvcGVydHlOYW1lXSA9IG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhKHtcbiAgICAgICAgICAgIGV4ZWN1dGU6IGlucHV0U2NoZW1hV2l0aG91dEFycmF5Lm9wdGlvbnMsXG4gICAgICAgICAgICBzY2hlbWE6IHNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0sXG4gICAgICAgICAgICBuYW1lOiBgJHtpZGVudGl0eU5hbWV9LiR7cHJvcGVydHlOYW1lfS5PcHRpb25zYCxcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIHJldHVybiBuYW1lZFByb3BlcnR5T3B0aW9ucztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuUGFja0RlZmluaXRpb25CdWlsZGVyID0gZXhwb3J0cy5uZXdQYWNrID0gdm9pZCAwO1xuY29uc3QgdHlwZXNfMSA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzEgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfMSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV8yID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzMgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfNCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV81ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzYgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBtaWdyYXRpb25fMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvbWlncmF0aW9uXCIpO1xuY29uc3QgYXBpXzcgPSByZXF1aXJlKFwiLi9hcGlcIik7XG4vKipcbiAqIENyZWF0ZXMgYSBuZXcgc2tlbGV0b24gcGFjayBkZWZpbml0aW9uIHRoYXQgY2FuIGJlIGFkZGVkIHRvLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGV4cG9ydCBjb25zdCBwYWNrID0gbmV3UGFjaygpO1xuICogcGFjay5hZGRGb3JtdWxhKHtyZXN1bHRUeXBlOiBWYWx1ZVR5cGUuU3RyaW5nLCBuYW1lOiAnTXlGb3JtdWxhJywgLi4ufSk7XG4gKiBwYWNrLmFkZFN5bmNUYWJsZSgnTXlUYWJsZScsIC4uLik7XG4gKiBwYWNrLnNldFVzZXJBdXRoZW50aWNhdGlvbih7dHlwZTogQXV0aGVudGljYXRpb25UeXBlLkhlYWRlckJlYXJlclRva2VufSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbmV3UGFjayhkZWZpbml0aW9uKSB7XG4gICAgcmV0dXJuIG5ldyBQYWNrRGVmaW5pdGlvbkJ1aWxkZXIoZGVmaW5pdGlvbik7XG59XG5leHBvcnRzLm5ld1BhY2sgPSBuZXdQYWNrO1xuLyoqXG4gKiBBIGNsYXNzIHRoYXQgYXNzaXN0cyBpbiBjb25zdHJ1Y3RpbmcgYSBwYWNrIGRlZmluaXRpb24uIFVzZSB7QGxpbmsgbmV3UGFja30gdG8gY3JlYXRlIG9uZS5cbiAqL1xuY2xhc3MgUGFja0RlZmluaXRpb25CdWlsZGVyIHtcbiAgICAvKipcbiAgICAgKiBDb25zdHJ1Y3RzIGEge0BsaW5rIFBhY2tEZWZpbml0aW9uQnVpbGRlcn0uIEhvd2V2ZXIsIGBjb2RhLm5ld1BhY2soKWAgc2hvdWxkIGJlIHVzZWQgaW5zdGVhZFxuICAgICAqIHJhdGhlciB0aGFuIGNvbnN0cnVjdGluZyBhIGJ1aWxkZXIgZGlyZWN0bHkuXG4gICAgICovXG4gICAgY29uc3RydWN0b3IoZGVmaW5pdGlvbikge1xuICAgICAgICBjb25zdCB7IGZvcm11bGFzLCBmb3JtYXRzLCBzeW5jVGFibGVzLCBuZXR3b3JrRG9tYWlucywgZGVmYXVsdEF1dGhlbnRpY2F0aW9uLCBzeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb24sIHZlcnNpb24sIGZvcm11bGFOYW1lc3BhY2UsIH0gPSBkZWZpbml0aW9uIHx8IHt9O1xuICAgICAgICB0aGlzLmZvcm11bGFzID0gZm9ybXVsYXMgfHwgW107XG4gICAgICAgIHRoaXMuZm9ybWF0cyA9IGZvcm1hdHMgfHwgW107XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcyA9IHN5bmNUYWJsZXMgfHwgW107XG4gICAgICAgIHRoaXMubmV0d29ya0RvbWFpbnMgPSBuZXR3b3JrRG9tYWlucyB8fCBbXTtcbiAgICAgICAgdGhpcy5kZWZhdWx0QXV0aGVudGljYXRpb24gPSBkZWZhdWx0QXV0aGVudGljYXRpb247XG4gICAgICAgIHRoaXMuc3lzdGVtQ29ubmVjdGlvbkF1dGhlbnRpY2F0aW9uID0gc3lzdGVtQ29ubmVjdGlvbkF1dGhlbnRpY2F0aW9uO1xuICAgICAgICB0aGlzLnZlcnNpb24gPSB2ZXJzaW9uO1xuICAgICAgICB0aGlzLmZvcm11bGFOYW1lc3BhY2UgPSBmb3JtdWxhTmFtZXNwYWNlIHx8ICdEZXByZWNhdGVkJztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyBhIGZvcm11bGEgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvRm9ybXVsYWAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b24gZm9ybXVsYS5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGRGb3JtdWxhKHtcbiAgICAgKiAgIHJlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICogICAgbmFtZTogJ015Rm9ybXVsYScsXG4gICAgICogICAgZGVzY3JpcHRpb246ICdNeSBkZXNjcmlwdGlvbi4nLFxuICAgICAqICAgIHBhcmFtZXRlcnM6IFtcbiAgICAgKiAgICAgIG1ha2VQYXJhbWV0ZXIoe1xuICAgICAqICAgICAgICB0eXBlOiBQYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgKiAgICAgICAgbmFtZTogJ215UGFyYW0nLFxuICAgICAqICAgICAgICBkZXNjcmlwdGlvbjogJ015IHBhcmFtIGRlc2NyaXB0aW9uLicsXG4gICAgICogICAgICB9KSxcbiAgICAgKiAgICBdLFxuICAgICAqICAgIGV4ZWN1dGU6IGFzeW5jIChbcGFyYW1dKSA9PiB7XG4gICAgICogICAgICByZXR1cm4gYEhlbGxvICR7cGFyYW19YDtcbiAgICAgKiAgICB9LFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZEZvcm11bGEoZGVmaW5pdGlvbikge1xuICAgICAgICBjb25zdCBmb3JtdWxhID0gKDAsIGFwaV8zLm1ha2VGb3JtdWxhKSh7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBkZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCB0aGlzLl9kZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5mb3JtdWxhcy5wdXNoKGZvcm11bGEpOyAvLyBXVEZcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBzeW5jIHRhYmxlIGRlZmluaXRpb24gdG8gdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL1N5bmNUYWJsZWAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b24gc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGRTeW5jVGFibGUoe1xuICAgICAqICAgbmFtZTogJ015U3luY1RhYmxlJyxcbiAgICAgKiAgIGlkZW50aXR5TmFtZTogJ0VudGl0eU5hbWUnLFxuICAgICAqICAgc2NoZW1hOiBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgICAuLi5cbiAgICAgKiAgIH0pLFxuICAgICAqICAgZm9ybXVsYToge1xuICAgICAqICAgICAuLi5cbiAgICAgKiAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkU3luY1RhYmxlKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgY29ubmVjdGlvblJlcXVpcmVtZW50VG9Vc2UgPSBkZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCB0aGlzLl9kZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50O1xuICAgICAgICBjb25zdCBzeW5jVGFibGUgPSAoMCwgYXBpXzQubWFrZVN5bmNUYWJsZSkoe1xuICAgICAgICAgICAgLi4uZGVmaW5pdGlvbixcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogY29ubmVjdGlvblJlcXVpcmVtZW50VG9Vc2UsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnN5bmNUYWJsZXMucHVzaChzeW5jVGFibGUpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyBhIGR5bmFtaWMgc3luYyB0YWJsZSBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9EeW5hbWljU3luY1RhYmxlYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBzeW5jIHRhYmxlLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZER5bmFtaWNTeW5jVGFibGUoe1xuICAgICAqICAgbmFtZTogXCJNeVN5bmNUYWJsZVwiLFxuICAgICAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY2l0b24gKGNvbnRleHQpID0+IHtcbiAgICAgKiAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe21ldGhvZDogXCJHRVRcIiwgdXJsOiBjb250ZXh0LnN5bmMuZHluYW1pY1VybH0pO1xuICAgICAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5uYW1lO1xuICAgICAqICAgfSxcbiAgICAgKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmN0aW9uIChjb250ZXh0KSA9PiB7XG4gICAgICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAgICAgKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkuYnJvd3Nlckxpbms7XG4gICAgICogICB9LFxuICAgICAqICAgLi4uXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkRHluYW1pY1N5bmNUYWJsZShkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IGR5bmFtaWNTeW5jVGFibGUgPSAoMCwgYXBpXzIubWFrZUR5bmFtaWNTeW5jVGFibGUpKHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnN5bmNUYWJsZXMucHVzaChkeW5hbWljU3luY1RhYmxlKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBjb2x1bW4gZm9ybWF0IGRlZmluaXRpb24gdG8gdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL0NvbHVtbkZvcm1hdGAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b24gZm9ybWF0LlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZENvbHVtbkZvcm1hdCh7XG4gICAgICogICBuYW1lOiAnTXlDb2x1bW4nLFxuICAgICAqICAgZm9ybXVsYU5hbWU6ICdNeUZvcm11bGEnLFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZENvbHVtbkZvcm1hdChmb3JtYXQpIHtcbiAgICAgICAgdGhpcy5mb3JtYXRzLnB1c2goZm9ybWF0KTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIF93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoYXV0aGVudGljYXRpb24pIHtcbiAgICAgICAgY29uc3QgeyBnZXRDb25uZWN0aW9uTmFtZTogZ2V0Q29ubmVjdGlvbk5hbWVEZWYsIGdldENvbm5lY3Rpb25Vc2VySWQ6IGdldENvbm5lY3Rpb25Vc2VySWREZWYsIHBvc3RTZXR1cDogcG9zdFNldHVwRGVmLCAuLi5yZXN0IH0gPSBhdXRoZW50aWNhdGlvbjtcbiAgICAgICAgY29uc3QgZ2V0Q29ubmVjdGlvbk5hbWUgPSAoMCwgYXBpXzcud3JhcE1ldGFkYXRhRnVuY3Rpb24pKGdldENvbm5lY3Rpb25OYW1lRGVmKTtcbiAgICAgICAgY29uc3QgZ2V0Q29ubmVjdGlvblVzZXJJZCA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoZ2V0Q29ubmVjdGlvblVzZXJJZERlZik7XG4gICAgICAgIGNvbnN0IHBvc3RTZXR1cCA9IHBvc3RTZXR1cERlZiA9PT0gbnVsbCB8fCBwb3N0U2V0dXBEZWYgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHBvc3RTZXR1cERlZi5tYXAoc3RlcCA9PiB7XG4gICAgICAgICAgICBjb25zdCBnZXRPcHRpb25zID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKSgoMCwgbWlncmF0aW9uXzEuc2V0RW5kcG9pbnREZWZIZWxwZXIpKHN0ZXApLmdldE9wdGlvbnMpO1xuICAgICAgICAgICAgY29uc3QgZ2V0T3B0aW9uc0Zvcm11bGEgPSAoMCwgYXBpXzcud3JhcE1ldGFkYXRhRnVuY3Rpb24pKHN0ZXAuZ2V0T3B0aW9uc0Zvcm11bGEpO1xuICAgICAgICAgICAgcmV0dXJuIHsgLi4uc3RlcCwgZ2V0T3B0aW9ucywgZ2V0T3B0aW9uc0Zvcm11bGEgfTtcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB7IC4uLnJlc3QsIGdldENvbm5lY3Rpb25OYW1lLCBnZXRDb25uZWN0aW9uVXNlcklkLCBwb3N0U2V0dXAgfTtcbiAgICB9XG4gICAgLyoqXG4gICAgICogU2V0cyB0aGlzIHBhY2sgdG8gdXNlIGF1dGhlbnRpY2F0aW9uIGZvciBpbmRpdmlkdWFsIHVzZXJzLCB1c2luZyB0aGVcbiAgICAgKiBhdXRoZW50aWNhdGlvbiBtZXRob2QgaXMgdGhlIGdpdmVuIGRlZmluaXRpb24uXG4gICAgICpcbiAgICAgKiBFYWNoIHVzZXIgd2lsbCBuZWVkIHRvIHJlZ2lzdGVyIGFuIGFjY291bnQgaW4gb3JkZXIgdG8gdXNlIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9Vc2VyQXV0aGVudGljYXRpb25gIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uXG4gICAgICogYXV0aGVudGljYXRpb24gZGVmaW5pdGlvbi5cbiAgICAgKlxuICAgICAqIEJ5IGRlZmF1bHQsIHRoaXMgd2lsbCBzZXQgYSBkZWZhdWx0IGNvbm5lY3Rpb24gKGFjY291bnQpIHJlcXVpcmVtZW50LCBtYWtpbmcgYSB1c2VyIGFjY291bnRcbiAgICAgKiByZXF1aXJlZCB0byBpbnZva2UgYWxsIGZvcm11bGFzIGluIHRoaXMgcGFjayB1bmxlc3MgeW91IHNwZWNpZnkgZGlmZmVyZW50bHkgb24gYSBwYXJ0aWN1bGFyXG4gICAgICogZm9ybXVsYS4gVG8gY2hhbmdlIHRoZSBkZWZhdWx0LCB5b3UgY2FuIHBhc3MgYSBgZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudGAgb3B0aW9uIGludG9cbiAgICAgKiB0aGlzIG1ldGhvZC5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5zZXRVc2VyQXV0aGVudGljYXRpb24oe1xuICAgICAqICAgdHlwZTogQXV0aGVudGljYXRpb25UeXBlLkhlYWRlckJlYXJlclRva2VuLFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIHNldFVzZXJBdXRoZW50aWNhdGlvbihhdXRoRGVmKSB7XG4gICAgICAgIGNvbnN0IHsgZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGFwaV90eXBlc18xLkNvbm5lY3Rpb25SZXF1aXJlbWVudC5SZXF1aXJlZCwgLi4uYXV0aGVudGljYXRpb24gfSA9IGF1dGhEZWY7XG4gICAgICAgIGlmIChhdXRoZW50aWNhdGlvbi50eXBlID09PSB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZS5Ob25lIHx8IGF1dGhlbnRpY2F0aW9uLnR5cGUgPT09IHR5cGVzXzEuQXV0aGVudGljYXRpb25UeXBlLlZhcmlvdXMpIHtcbiAgICAgICAgICAgIHRoaXMuZGVmYXVsdEF1dGhlbnRpY2F0aW9uID0gYXV0aGVudGljYXRpb247XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmRlZmF1bHRBdXRoZW50aWNhdGlvbiA9IHRoaXMuX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhhdXRoZW50aWNhdGlvbik7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGF1dGhlbnRpY2F0aW9uLnR5cGUgIT09IHR5cGVzXzEuQXV0aGVudGljYXRpb25UeXBlLk5vbmUpIHtcbiAgICAgICAgICAgIHRoaXMuX3NldERlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQoZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIFNldHMgdGhpcyBwYWNrIHRvIHVzZSBhdXRoZW50aWNhdGlvbiBwcm92aWRlZCBieSB5b3UgYXMgdGhlIG1ha2VyIG9mIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIFlvdSB3aWxsIG5lZWQgdG8gcmVnaXN0ZXIgY3JlZGVudGlhbHMgdG8gdXNlIHdpdGggdGhpcyBwYWNrLiBXaGVuIHVzZXJzIHVzZSB0aGVcbiAgICAgKiBwYWNrLCB0aGVpciByZXF1ZXN0cyB3aWxsIGJlIGF1dGhlbnRpY2F0ZWQgd2l0aCB0aG9zZSBzeXN0ZW0gY3JlZGVudGlhbHMsIHRoZXkgbmVlZFxuICAgICAqIG5vdCByZWdpc3RlciB0aGVpciBvd24gYWNjb3VudC5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9TeXN0ZW1BdXRoZW50aWNhdGlvbmAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b25cbiAgICAgKiBhdXRoZW50aWNhdGlvbiBkZWZpbml0aW9uLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLnNldFN5c3RlbUF1dGhlbnRpY2F0aW9uKHtcbiAgICAgKiAgIHR5cGU6IEF1dGhlbnRpY2F0aW9uVHlwZS5IZWFkZXJCZWFyZXJUb2tlbixcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBzZXRTeXN0ZW1BdXRoZW50aWNhdGlvbihzeXN0ZW1BdXRoZW50aWNhdGlvbikge1xuICAgICAgICAvLyBUT0RPKHBhdHJpY2spOiBSZW1vdmUgdGhpcyBjYXN0XG4gICAgICAgIHRoaXMuc3lzdGVtQ29ubmVjdGlvbkF1dGhlbnRpY2F0aW9uID0gdGhpcy5fd3JhcEF1dGhlbnRpY2F0aW9uRnVuY3Rpb25zKHN5c3RlbUF1dGhlbnRpY2F0aW9uKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIFRPRE8ocGF0cmljayk6IFVuaGlkZSB0aGlzXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIGFkZEFkbWluQXV0aGVudGljYXRpb24oYWRtaW5BdXRoKSB7XG4gICAgICAgIGlmICghdGhpcy5hZG1pbkF1dGhlbnRpY2F0aW9ucykge1xuICAgICAgICAgICAgdGhpcy5hZG1pbkF1dGhlbnRpY2F0aW9ucyA9IFtdO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYWRtaW5BdXRoZW50aWNhdGlvbnMucHVzaCh7XG4gICAgICAgICAgICAuLi5hZG1pbkF1dGgsXG4gICAgICAgICAgICBhdXRoZW50aWNhdGlvbjogdGhpcy5fd3JhcEF1dGhlbnRpY2F0aW9uRnVuY3Rpb25zKGFkbWluQXV0aC5hdXRoZW50aWNhdGlvbiksXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyB0aGUgZG9tYWluIHRoYXQgdGhpcyBwYWNrIG1ha2VzIEhUVFAgcmVxdWVzdHMgdG8uXG4gICAgICogRm9yIGV4YW1wbGUsIGlmIHlvdXIgcGFjayBtYWtlcyBIVFRQIHJlcXVlc3RzIHRvIFwiYXBpLmV4YW1wbGUuY29tXCIsXG4gICAgICogdXNlIFwiZXhhbXBsZS5jb21cIiBhcyB5b3VyIG5ldHdvcmsgZG9tYWluLlxuICAgICAqXG4gICAgICogSWYgeW91ciBwYWNrIG1ha2UgSFRUUCByZXF1ZXN0cywgaXQgbXVzdCBkZWNsYXJlIGEgbmV0d29yayBkb21haW4sXG4gICAgICogZm9yIHNlY3VyaXR5IHB1cnBvc2VzLiBDb2RhIGVuZm9yY2VzIHRoYXQgeW91ciBwYWNrIGNhbm5vdCBtYWtlIHJlcXVlc3RzIHRvXG4gICAgICogYW55IHVuZGVjbGFyZWQgZG9tYWlucy5cbiAgICAgKlxuICAgICAqIFlvdSBhcmUgYWxsb3dlZCBvbmUgbmV0d29yayBkb21haW4gcGVyIHBhY2sgYnkgZGVmYXVsdC4gSWYgeW91ciBwYWNrIG5lZWRzXG4gICAgICogdG8gY29ubmVjdCB0byBtdWx0aXBsZSBkb21haW5zLCBjb250YWN0IENvZGEgU3VwcG9ydCBmb3IgYXBwcm92YWwuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkTmV0d29ya0RvbWFpbignZXhhbXBsZS5jb20nKTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGROZXR3b3JrRG9tYWluKC4uLmRvbWFpbikge1xuICAgICAgICB0aGlzLm5ldHdvcmtEb21haW5zLnB1c2goLi4uZG9tYWluKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIFNldHMgdGhlIHNlbWFudGljIHZlcnNpb24gb2YgdGhpcyBwYWNrIHZlcnNpb24sIGUuZy4gYCcxLjIuMydgLlxuICAgICAqXG4gICAgICogVGhpcyBpcyBvcHRpb25hbCwgYW5kIHlvdSBvbmx5IG5lZWQgdG8gcHJvdmlkZSBhIHZlcnNpb24gaWYgeW91IGFyZSBtYW51YWxseSBkb2luZ1xuICAgICAqIHNlbWFudGljIHZlcnNpb25pbmcsIG9yIHVzaW5nIHRoZSBDTEkuIElmIHVzaW5nIHRoZSB3ZWIgZWRpdG9yLCB5b3UgY2FuIG9taXQgdGhpc1xuICAgICAqIGFuZCB0aGUgd2ViIGVkaXRvciB3aWxsIGF1dG9tYXRpY2FsbHkgcHJvdmlkZSBhbiBhcHByb3ByaWF0ZSBzZW1hbnRpYyB2ZXJzaW9uXG4gICAgICogZWFjaCB0aW1lIHlvdSBidWlsZCBhIHZlcnNpb24uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suc2V0VmVyc2lvbignMS4yLjMnKTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBzZXRWZXJzaW9uKHZlcnNpb24pIHtcbiAgICAgICAgdGhpcy52ZXJzaW9uID0gdmVyc2lvbjtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIF9zZXREZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50KGNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgICAgICB0aGlzLl9kZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50ID0gY29ubmVjdGlvblJlcXVpcmVtZW50O1xuICAgICAgICAvLyBSZXdyaXRlIGFueSBmb3JtdWxhcyBvciBzeW5jIHRhYmxlcyB0aGF0IHdlcmUgYWxyZWFkeSBkZWZpbmVkLCBpbiBjYXNlIHRoZSBtYWtlciBzZXRzIHRoZSBkZWZhdWx0XG4gICAgICAgIC8vIGFmdGVyIHRoZSBmYWN0LlxuICAgICAgICB0aGlzLmZvcm11bGFzID0gdGhpcy5mb3JtdWxhcy5tYXAoZm9ybXVsYSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gZm9ybXVsYS5jb25uZWN0aW9uUmVxdWlyZW1lbnQgPyBmb3JtdWxhIDogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzID0gdGhpcy5zeW5jVGFibGVzLm1hcChzeW5jVGFibGUgPT4ge1xuICAgICAgICAgICAgaWYgKHN5bmNUYWJsZS5nZXR0ZXIuY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHN5bmNUYWJsZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2UgaWYgKCgwLCBhcGlfMS5pc0R5bmFtaWNTeW5jVGFibGUpKHN5bmNUYWJsZSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zeW5jVGFibGUsXG4gICAgICAgICAgICAgICAgICAgIGdldHRlcjogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0dGVyLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICAvLyBUaGVzZSA0IGFyZSBtZXRhZGF0YSBmb3JtdWxhcywgc28gdGhleSB1c2UgQ29ubmVjdGlvblJlcXVpcmVtZW50LlJlcXVpcmVkXG4gICAgICAgICAgICAgICAgICAgIC8vIGJ5IGRlZmF1bHQgaWYgeW91IGRvbid0IHNwZWNpZnkgYSBjb25uZWN0aW9uIHJlcXVpcmVtZW50IChhIGxlZ2FjeSBiZWhhdmlvclxuICAgICAgICAgICAgICAgICAgICAvLyB0aGF0IGlzIGNvbmZ1c2luZyBhbmQgcGVyaGFwcyB1bmRlc2lyYWJsZSBub3cgdGhhdCB3ZSBoYXZlIGJldHRlciBidWlsZGVycykuXG4gICAgICAgICAgICAgICAgICAgIC8vIFdlIGRvbid0IGtub3cgaWYgdGhlIG1ha2VyIHNldCBSZXF1aXJlZCBleHBsaWNpdGx5IG9yIGlmIHdhcyBqdXN0IHRoZSBkZWZhdWx0LFxuICAgICAgICAgICAgICAgICAgICAvLyBzbyB3ZSBkb24ndCBrbm93IGlmIHdlIHNob3VsZCBvdmVyd3JpdGUgdGhlIGNvbm5lY3Rpb24gcmVxdWlyZW1lbnQuIEZvciBsYWNrXG4gICAgICAgICAgICAgICAgICAgIC8vIG9mIGEgYmV0dGVyIG9wdGlvbiwgd2UnbGwgb3ZlcnJpZGUgaXQgaGVyZSByZWdhcmRsZXNzLiBUaGlzIGVuc3VyZSB0aGF0IHRoZXNlXG4gICAgICAgICAgICAgICAgICAgIC8vIGR5bmFtaWMgc3luYyB0YWJsZSBtZXRhZGF0YSBmb3JtdWxhcyBoYXZlIHRoZSBzYW1lIGNvbm5ldGlvbiByZXF1aXJlbWVudCBhcyB0aGVcbiAgICAgICAgICAgICAgICAgICAgLy8gc3luYyB0YWJsZSBpdHNlbGYsIHdoaWNoIHNlZW1zIGRlc2lyYWJsZSBiYXNpY2FsbHkgMTAwJSBvZiB0aGUgdGltZSBhbmQgc2hvdWxkXG4gICAgICAgICAgICAgICAgICAgIC8vIGFsd2F5cyB3b3JrLCBidXQgaXQgZG9lcyBnaXZlIHJpc2UgdG8gY29uZnVzaW5nIGJlaGF2aW9yIHRoYXQgY2FsbGluZ1xuICAgICAgICAgICAgICAgICAgICAvLyBzZXREZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50KCkgY2FuIHdpcGUgYXdheSBhbiBleHBsaWNpdCBjb25uZWN0aW9uXG4gICAgICAgICAgICAgICAgICAgIC8vIHJlcXVpcmVtZW50IG92ZXJyaWRlIHNldCBvbiBvbmUgb2YgdGhlc2UgNCBtZXRhZGF0YSBmb3JtdWxhcy5cbiAgICAgICAgICAgICAgICAgICAgZ2V0TmFtZTogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0TmFtZSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0RGlzcGxheVVybDogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0RGlzcGxheVVybCwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0U2NoZW1hOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXRTY2hlbWEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIGxpc3REeW5hbWljVXJsczogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUubGlzdER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBzZWFyY2hEeW5hbWljVXJsczogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuc2VhcmNoRHluYW1pY1VybHMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zOiAoMCwgYXBpXzYubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKShzeW5jVGFibGUubmFtZWRQcm9wZXJ0eU9wdGlvbnMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnN5bmNUYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0dGVyOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXR0ZXIsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIGdldFNjaGVtYTogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0U2NoZW1hLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uczogKDAsIGFwaV82Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucykoc3luY1RhYmxlLm5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG59XG5leHBvcnRzLlBhY2tEZWZpbml0aW9uQnVpbGRlciA9IFBhY2tEZWZpbml0aW9uQnVpbGRlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYSA9IHZvaWQgMDtcbmNvbnN0IHNjaGVtYV8xID0gcmVxdWlyZShcIi4uL3NjaGVtYVwiKTtcbi8qKlxuICogQSBoZWxwZXIgdG8gZXh0cmFjdCBwcm9wZXJ0aWVzIGZyb21LZXlzIGZyb20gYSBzY2hlbWEgb2JqZWN0LiBUaGlzIGlzIG1vc3RseSB1c2VmdWxcbiAqIGluIHByb2Nlc3NpbmcgdGhlIGNvbnRleHQuc3luYy5zY2hlbWEgaW4gYSBzeW5jIGZvcm11bGEsIHdoZXJlIHRoZSBzY2hlbWEgd291bGQgb25seVxuICogaW5jbHVkZSBhIHN1YnNldCBvZiBwcm9wZXJ0aWVzIHdoaWNoIHdlcmUgbWFudWFsbHkgc2VsZWN0ZWQgYnkgdGhlIFBhY2sgdXNlci5cbiAqL1xuZnVuY3Rpb24gZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYShzY2hlbWEpIHtcbiAgICAvLyBtYWtlIGl0IGVhc2llciBpZiB0aGUgY2FsbGVyIHNpbXBseSBwYXNzZWQgaW4gdGhlIGZ1bGwgc3luYyBzY2hlbWEuXG4gICAgaWYgKHNjaGVtYS50eXBlID09PSBzY2hlbWFfMS5WYWx1ZVR5cGUuQXJyYXkpIHtcbiAgICAgICAgc2NoZW1hID0gc2NoZW1hLml0ZW1zO1xuICAgIH1cbiAgICBpZiAoc2NoZW1hLnR5cGUgIT09IHNjaGVtYV8xLlZhbHVlVHlwZS5PYmplY3QpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICByZXR1cm4gWy4uLm5ldyBTZXQoT2JqZWN0LmVudHJpZXMoc2NoZW1hLnByb3BlcnRpZXMpLm1hcCgoW2tleSwgcHJvcGVydHldKSA9PiBwcm9wZXJ0eS5mcm9tS2V5IHx8IGtleSkpXTtcbn1cbmV4cG9ydHMuZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYSA9IGdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWE7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLlN2Z0NvbnN0YW50cyA9IHZvaWQgMDtcbi8qKiBDb25zdGFudHMgZm9yIHdvcmtpbmcgd2l0aCBTVkcgaW1hZ2VzLiAqL1xuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1uYW1lc3BhY2VcbnZhciBTdmdDb25zdGFudHM7XG4oZnVuY3Rpb24gKFN2Z0NvbnN0YW50cykge1xuICAgIC8qKiBJRCBvZiB0aGUgbm9kZSBpbiBhIHJldHVybmVkIFNWRyBmaWxlIHRoYXQgaXMgdGFyZ2V0ZWQgd2hlbiBEYXJrIE1vZGUgaXMgZW5hYmxlZCBpbiBDb2RhLiAqL1xuICAgIFN2Z0NvbnN0YW50cy5EYXJrTW9kZUZyYWdtZW50SWQgPSAnRGFya01vZGUnO1xuICAgIC8qKiBQcmVmaXggdG8gdXNlIGZvciBiYXNlLTY0IGVuY29kZWQgU1ZHcyByZXR1cm5lZCBieSBmb3JtdWxhcy4gKi9cbiAgICBTdmdDb25zdGFudHMuRGF0YVVybFByZWZpeCA9ICdkYXRhOmltYWdlL3N2Zyt4bWw7YmFzZTY0LCc7XG4gICAgLyoqIFByZWZpeCB0byB1c2UgZm9yIGJhc2UtNjQgZW5jb2RlZCBTVkdzICh0aGF0IHN1cHBvcnQgRGFyayBNb2RlKSByZXR1cm5lZCBieSBmb3JtdWxhcy4gKi9cbiAgICBTdmdDb25zdGFudHMuRGF0YVVybFByZWZpeFdpdGhEYXJrTW9kZVN1cHBvcnQgPSAnZGF0YTppbWFnZS9zdmcreG1sO3N1cHBvcnRzRGFya01vZGU9MTtiYXNlNjQsJztcbn0pKFN2Z0NvbnN0YW50cyB8fCAoZXhwb3J0cy5TdmdDb25zdGFudHMgPSBTdmdDb25zdGFudHMgPSB7fSkpO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuLyoqXG4gKiBUaGUgY29yZSBjb21wb25lbnRzIG9mIHRoZSBQYWNrIFNESy4gVGhlc2UgZnVuY3Rpb25zIGFuZCB0eXBlcyBhcmUgdXNlZCB0b1xuICogZGVmaW5lIHlvdXIgUGFjaywgaXQncyBidWlsZGluZyBibG9ja3MsIGFuZCB0aGVpciBsb2dpYy5cbiAqXG4gKiBUaGlzIG1vZHVsZSBpcyBpbXBvcnRlZCB1c2luZyB0aGUgZm9sbG93aW5nIGNvZGU6XG4gKlxuICogYGBgdHNcbiAqIGltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG4gKiBgYGBcbiAqXG4gKiBAbW9kdWxlIGNvcmVcbiAqL1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5tYWtlT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5tYWtlQXR0cmlidXRpb25Ob2RlID0gZXhwb3J0cy5nZW5lcmF0ZVNjaGVtYSA9IGV4cG9ydHMuVmFsdWVUeXBlID0gZXhwb3J0cy5WYWx1ZUhpbnRUeXBlID0gZXhwb3J0cy5TY2FsZUljb25TZXQgPSBleHBvcnRzLlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlID0gZXhwb3J0cy5MaW5rRGlzcGxheVR5cGUgPSBleHBvcnRzLkluZGV4aW5nU3RyYXRlZ3kgPSBleHBvcnRzLkltYWdlT3V0bGluZSA9IGV4cG9ydHMuSW1hZ2VTaGFwZVN0eWxlID0gZXhwb3J0cy5JbWFnZUNvcm5lclN0eWxlID0gZXhwb3J0cy5FbWFpbERpc3BsYXlUeXBlID0gZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBleHBvcnRzLkN1cnJlbmN5Rm9ybWF0ID0gZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gZXhwb3J0cy5lbnN1cmVVbnJlYWNoYWJsZSA9IGV4cG9ydHMuZW5zdXJlTm9uRW1wdHlTdHJpbmcgPSBleHBvcnRzLmVuc3VyZUV4aXN0cyA9IGV4cG9ydHMuYXNzZXJ0Q29uZGl0aW9uID0gZXhwb3J0cy5TdmdDb25zdGFudHMgPSBleHBvcnRzLmdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEgPSBleHBvcnRzLndpdGhRdWVyeVBhcmFtcyA9IGV4cG9ydHMuam9pblVybCA9IGV4cG9ydHMuZ2V0UXVlcnlQYXJhbXMgPSBleHBvcnRzLnNpbXBsZUF1dG9jb21wbGV0ZSA9IGV4cG9ydHMubWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyA9IGV4cG9ydHMubWFrZVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEgPSBleHBvcnRzLm1ha2VTeW5jVGFibGUgPSBleHBvcnRzLm1ha2VGb3JtdWxhID0gZXhwb3J0cy5tYWtlRW1wdHlGb3JtdWxhID0gZXhwb3J0cy5tYWtlRHluYW1pY1N5bmNUYWJsZSA9IGV4cG9ydHMubWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEgPSBleHBvcnRzLm1ha2VNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLlVzZXJWaXNpYmxlRXJyb3IgPSBleHBvcnRzLlR5cGUgPSBleHBvcnRzLk1pc3NpbmdTY29wZXNFcnJvciA9IGV4cG9ydHMuU3RhdHVzQ29kZUVycm9yID0gZXhwb3J0cy5QcmVjYW5uZWREYXRlUmFuZ2UgPSBleHBvcnRzLlBhcmFtZXRlclR5cGUgPSBleHBvcnRzLk5ldHdvcmtDb25uZWN0aW9uID0gZXhwb3J0cy5VcGRhdGVPdXRjb21lID0gZXhwb3J0cy5Db25uZWN0aW9uUmVxdWlyZW1lbnQgPSBleHBvcnRzLk9wdGlvbnNUeXBlID0gZXhwb3J0cy5QYWNrRGVmaW5pdGlvbkJ1aWxkZXIgPSBleHBvcnRzLm5ld1BhY2sgPSBleHBvcnRzLlBvc3RTZXR1cFR5cGUgPSBleHBvcnRzLkF1dGhlbnRpY2F0aW9uVHlwZSA9IHZvaWQgMDtcbmV4cG9ydHMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSBleHBvcnRzLlZhbGlkRmV0Y2hNZXRob2RzID0gZXhwb3J0cy53aXRoSWRlbnRpdHkgPSBleHBvcnRzLm1ha2VTY2hlbWEgPSBleHBvcnRzLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hID0gdm9pZCAwO1xudmFyIHR5cGVzXzEgPSByZXF1aXJlKFwiLi90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkF1dGhlbnRpY2F0aW9uVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGU7IH0gfSk7XG52YXIgdHlwZXNfMiA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUG9zdFNldHVwVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfMi5Qb3N0U2V0dXBUeXBlOyB9IH0pO1xudmFyIGJ1aWxkZXJfMSA9IHJlcXVpcmUoXCIuL2J1aWxkZXJcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJuZXdQYWNrXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBidWlsZGVyXzEubmV3UGFjazsgfSB9KTtcbnZhciBidWlsZGVyXzIgPSByZXF1aXJlKFwiLi9idWlsZGVyXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUGFja0RlZmluaXRpb25CdWlsZGVyXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBidWlsZGVyXzIuUGFja0RlZmluaXRpb25CdWlsZGVyOyB9IH0pO1xudmFyIGFwaV90eXBlc18xID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiT3B0aW9uc1R5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc18xLk9wdGlvbnNUeXBlOyB9IH0pO1xudmFyIGFwaV90eXBlc18yID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQ29ubmVjdGlvblJlcXVpcmVtZW50XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfMi5Db25uZWN0aW9uUmVxdWlyZW1lbnQ7IH0gfSk7XG52YXIgYXBpXzEgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJVcGRhdGVPdXRjb21lXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMS5VcGRhdGVPdXRjb21lOyB9IH0pO1xudmFyIGFwaV90eXBlc18zID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiTmV0d29ya0Nvbm5lY3Rpb25cIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc18zLk5ldHdvcmtDb25uZWN0aW9uOyB9IH0pO1xudmFyIGFwaV90eXBlc180ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUGFyYW1ldGVyVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzQuUGFyYW1ldGVyVHlwZTsgfSB9KTtcbnZhciBhcGlfdHlwZXNfNSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlByZWNhbm5lZERhdGVSYW5nZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzUuUHJlY2FubmVkRGF0ZVJhbmdlOyB9IH0pO1xudmFyIGFwaV8yID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiU3RhdHVzQ29kZUVycm9yXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMi5TdGF0dXNDb2RlRXJyb3I7IH0gfSk7XG52YXIgYXBpXzMgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJNaXNzaW5nU2NvcGVzRXJyb3JcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8zLk1pc3NpbmdTY29wZXNFcnJvcjsgfSB9KTtcbnZhciBhcGlfdHlwZXNfNiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc182LlR5cGU7IH0gfSk7XG52YXIgYXBpXzQgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJVc2VyVmlzaWJsZUVycm9yXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNC5Vc2VyVmlzaWJsZUVycm9yOyB9IH0pO1xuLy8gRm9ybXVsYSBkZWZpbml0aW9uIGhlbHBlcnNcbnZhciBhcGlfNSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VNZXRhZGF0YUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV81Lm1ha2VNZXRhZGF0YUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzYgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzYubWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGE7IH0gfSk7XG52YXIgYXBpXzcgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlRHluYW1pY1N5bmNUYWJsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzcubWFrZUR5bmFtaWNTeW5jVGFibGU7IH0gfSk7XG52YXIgYXBpXzggPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlRW1wdHlGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfOC5tYWtlRW1wdHlGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV85ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV85Lm1ha2VGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV8xMCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VTeW5jVGFibGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xMC5tYWtlU3luY1RhYmxlOyB9IH0pO1xudmFyIGFwaV8xMSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTEubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzEyID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVBhcmFtZXRlclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEyLm1ha2VQYXJhbWV0ZXI7IH0gfSk7XG52YXIgYXBpXzEzID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0c1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHM7IH0gfSk7XG52YXIgYXBpXzE0ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzE0Lm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzE1ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwic2ltcGxlQXV0b2NvbXBsZXRlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTUuc2ltcGxlQXV0b2NvbXBsZXRlOyB9IH0pO1xuLy8gVVJMIGhlbHBlcnMuXG52YXIgdXJsXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3VybFwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImdldFF1ZXJ5UGFyYW1zXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB1cmxfMS5nZXRRdWVyeVBhcmFtczsgfSB9KTtcbnZhciB1cmxfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiam9pblVybFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdXJsXzIuam9pbjsgfSB9KTtcbnZhciB1cmxfMyA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwid2l0aFF1ZXJ5UGFyYW1zXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB1cmxfMy53aXRoUXVlcnlQYXJhbXM7IH0gfSk7XG4vLyBTY2hlbWEgaGVscGVycy5cbnZhciBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzEuZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYTsgfSB9KTtcbi8vIFNWRyBjb25zdGFudHMuXG52YXIgc3ZnXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3N2Z1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlN2Z0NvbnN0YW50c1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc3ZnXzEuU3ZnQ29uc3RhbnRzOyB9IH0pO1xuLy8gR2VuZXJhbCBVdGlsaXRpZXNcbnZhciBlbnN1cmVfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiYXNzZXJ0Q29uZGl0aW9uXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb247IH0gfSk7XG52YXIgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImVuc3VyZUV4aXN0c1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZW5zdXJlXzIuZW5zdXJlRXhpc3RzOyB9IH0pO1xudmFyIGVuc3VyZV8zID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJlbnN1cmVOb25FbXB0eVN0cmluZ1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZW5zdXJlXzMuZW5zdXJlTm9uRW1wdHlTdHJpbmc7IH0gfSk7XG52YXIgZW5zdXJlXzQgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImVuc3VyZVVucmVhY2hhYmxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfNC5lbnN1cmVVbnJlYWNoYWJsZTsgfSB9KTtcbnZhciBzY2hlbWFfMiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkF0dHJpYnV0aW9uTm9kZVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8yLkF0dHJpYnV0aW9uTm9kZVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzMgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJDdXJyZW5jeUZvcm1hdFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzMuQ3VycmVuY3lGb3JtYXQ7IH0gfSk7XG52YXIgc2NoZW1hXzQgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJEdXJhdGlvblVuaXRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV80LkR1cmF0aW9uVW5pdDsgfSB9KTtcbnZhciBzY2hlbWFfNSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkVtYWlsRGlzcGxheVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV81LkVtYWlsRGlzcGxheVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzYgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbWFnZUNvcm5lclN0eWxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfNi5JbWFnZUNvcm5lclN0eWxlOyB9IH0pO1xudmFyIHNjaGVtYV83ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiSW1hZ2VTaGFwZVN0eWxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfNy5JbWFnZVNoYXBlU3R5bGU7IH0gfSk7XG52YXIgc2NoZW1hXzggPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbWFnZU91dGxpbmVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV84LkltYWdlT3V0bGluZTsgfSB9KTtcbnZhciBzY2hlbWFfOSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkluZGV4aW5nU3RyYXRlZ3lcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV85LkluZGV4aW5nU3RyYXRlZ3k7IH0gfSk7XG52YXIgc2NoZW1hXzEwID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiTGlua0Rpc3BsYXlUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTAuTGlua0Rpc3BsYXlUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8xMSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTEuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGU7IH0gfSk7XG52YXIgc2NoZW1hXzEyID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiU2NhbGVJY29uU2V0XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTIuU2NhbGVJY29uU2V0OyB9IH0pO1xudmFyIHNjaGVtYV8xMyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlZhbHVlSGludFR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMy5WYWx1ZUhpbnRUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8xNCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlZhbHVlVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE0LlZhbHVlVHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfMTUgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJnZW5lcmF0ZVNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE1LmdlbmVyYXRlU2NoZW1hOyB9IH0pO1xudmFyIHNjaGVtYV8xNiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VBdHRyaWJ1dGlvbk5vZGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xNi5tYWtlQXR0cmlidXRpb25Ob2RlOyB9IH0pO1xudmFyIHNjaGVtYV8xNyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VPYmplY3RTY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xNy5tYWtlT2JqZWN0U2NoZW1hOyB9IH0pO1xudmFyIHNjaGVtYV8xOCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTgubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzE5ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE5Lm1ha2VTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzIwID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwid2l0aElkZW50aXR5XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMjAud2l0aElkZW50aXR5OyB9IH0pO1xuLy8gRXhwb3J0cyBmb3IgaW50ZXJtZWRpYXRlIGVudGl0aWVzIHdlIHdhbnQgaW5jbHVkZWQgaW4gdGhlIFR5cGVEb2MgZG9jdW1lbnRhdGlvblxuLy8gYnV0IG90aGVyd2lzZSB3b3VsZG4ndCBjYXJlIGFib3V0IGluY2x1ZGluZyBhcyB0b3AtbGV2ZWwgZXhwb3J0cyBvZiB0aGUgU0RLXG52YXIgYXBpX3R5cGVzXzcgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJWYWxpZEZldGNoTWV0aG9kc1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzcuVmFsaWRGZXRjaE1ldGhvZHM7IH0gfSk7XG52YXIgdHlwZXNfMyA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25cIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHR5cGVzXzMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb247IH0gfSk7XG4iLCAiaW1wb3J0ICogYXMgY29kYSBmcm9tICdAY29kYWhxL3BhY2tzLXNkayc7XG5pbXBvcnQgeyBhdXRoZW50aWNhdGlvbiB9IGZyb20gXCIuL2F1dGgvYXV0aGVudGljYXRpb25cIjtcbmltcG9ydCB7IFBhcmNlbENhcmQgfSBmcm9tIFwiLi9jYXJkcy9QYXJjZWxDYXJkXCI7XG5pbXBvcnQgeyBHaXNSZXN0U2VydmljZXNBZ2dyZWdhdG9yVGFibGUgfSBmcm9tIFwiLi9zeW5jVGFibGVzL0dpc1Jlc3RTZXJ2aWNlc0FnZ3JlZ2F0b3JcIjtcbmltcG9ydCB7IEdpc1Jlc3RTZXJ2aWNlc0RpcmVjdG9yeVN5bmNUYWJsZSB9IGZyb20gXCIuL3N5bmNUYWJsZXMvR2lzUmVzdFNlcnZpY2VzRGlyZWN0b3J5XCI7XG5cbmV4cG9ydCBjb25zdCBwYWNrID0gY29kYS5uZXdQYWNrKCk7XG5cbnBhY2suYWRkTmV0d29ya0RvbWFpbihcImFyY2dpcy5jb21cIik7XG5cbnBhY2suc2V0VXNlckF1dGhlbnRpY2F0aW9uKGF1dGhlbnRpY2F0aW9uKTtcblxucGFjay5hZGREeW5hbWljU3luY1RhYmxlKEdpc1Jlc3RTZXJ2aWNlc0RpcmVjdG9yeVN5bmNUYWJsZSk7XG5wYWNrLmFkZFN5bmNUYWJsZShHaXNSZXN0U2VydmljZXNBZ2dyZWdhdG9yVGFibGUpO1xucGFjay5hZGRGb3JtdWxhKFBhcmNlbENhcmQgYXMgYW55KTsiLCAiLy8ge3Jvb3R9L3NyYy9hdXRoL2F1dGhlbnRpY2F0aW9uLnRzXG5pbXBvcnQgKiBhcyBjb2RhIGZyb20gJ0Bjb2RhaHEvcGFja3Mtc2RrJztcblxuZXhwb3J0IGNvbnN0IGF1dGhlbnRpY2F0aW9uOiBjb2RhLkF1dGhlbnRpY2F0aW9uID0ge1xuICB0eXBlOiBjb2RhLkF1dGhlbnRpY2F0aW9uVHlwZS5Ob25lLFxufTsiLCAiLy8ge3Jvb3R9L3NyYy9jYXJkcy9QYXJjZWxDYXJkLnRzXG5pbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuXG4vLyBTY2hlbWEgZm9yIHBhcmNlbCBpbmZvcm1hdGlvblxuY29uc3QgUGFyY2VsQ2FyZFNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gIHByb3BlcnRpZXM6IHtcbiAgICBwYXJjZWxJZDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsIGRlc2NyaXB0aW9uOiBcIlBhcmNlbCBpZGVudGlmaWVyXCIgfSxcbiAgICBhZGRyZXNzOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZywgZGVzY3JpcHRpb246IFwiUHJvcGVydHkgYWRkcmVzc1wiIH0sXG4gICAgb3duZXI6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLCBkZXNjcmlwdGlvbjogXCJQcm9wZXJ0eSBvd25lclwiIH0sXG4gICAgbGFuZFVzZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsIGRlc2NyaXB0aW9uOiBcIkxhbmQgdXNlIGRlc2lnbmF0aW9uXCIgfSxcbiAgICB6b25pbmc6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLCBkZXNjcmlwdGlvbjogXCJab25pbmcgY2xhc3NpZmljYXRpb25cIiB9LFxuICAgIGFjcmVhZ2U6IHsgXG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsIFxuICAgICAgZGVzY3JpcHRpb246IFwiUHJvcGVydHkgc2l6ZSBpbiBhY3Jlc1wiLFxuICAgICAgcHJlY2lzaW9uOiAyLFxuICAgIH0sXG4gICAgdmFsdWU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkFzc2Vzc2VkIHZhbHVlXCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkN1cnJlbmN5LFxuICAgIH0sXG4gICAgbWFwVXJsOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJMaW5rIHRvIHBhcmNlbCBvbiBtYXBcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuVXJsLFxuICAgIH0sXG4gICAgbGFzdFVwZGF0ZWQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkxhc3QgdXBkYXRlIGRhdGVcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgfSxcbiAgfSxcbiAgZGlzcGxheVByb3BlcnR5OiBcImFkZHJlc3NcIixcbiAgZmVhdHVyZWRQcm9wZXJ0aWVzOiBbXCJwYXJjZWxJZFwiLCBcIm93bmVyXCIsIFwidmFsdWVcIiwgXCJtYXBVcmxcIl0sXG4gIGlkZW50aXR5OiB7XG4gICAgbmFtZTogXCJQYXJjZWxcIixcbiAgfSxcbn0pO1xuXG4vLyBEZWZpbmUgdGhlIGZvcm11bGFcbmNvbnN0IGZvcm11bGFEZWYgPSB7XG4gIG5hbWU6IFwiUGFyY2VsQ2FyZFwiLFxuICBkZXNjcmlwdGlvbjogXCJHZXQgZGV0YWlsZWQgaW5mb3JtYXRpb24gYWJvdXQgYSBwYXJjZWxcIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwYXJjZWxJZFwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIHBhcmNlbCBpZGVudGlmaWVyXCIsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiBcInByb3ZpZGVyXCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUaGUgR0lTIHNlcnZpY2UgcHJvdmlkZXJcIixcbiAgICAgIGF1dG9jb21wbGV0ZTogYXN5bmMgZnVuY3Rpb24gKGNvbnRleHQsIHNlYXJjaCkge1xuICAgICAgICBjb25zdCBwcm92aWRlcnMgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICAgICAgICB1cmw6IFwiaHR0cHM6Ly9zZXJ2aWNlczYuYXJjZ2lzLmNvbS96NldZaTlWUkhmZ3dndHlXL0FyY0dJUy9yZXN0L3NlcnZpY2VzP2Y9cGpzb25cIixcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiBjb2RhLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMoXG4gICAgICAgICAgc2VhcmNoLFxuICAgICAgICAgIHByb3ZpZGVycy5ib2R5LnNlcnZpY2VzLFxuICAgICAgICAgIFwibmFtZVwiLFxuICAgICAgICAgIFwidXJsXCJcbiAgICAgICAgKTtcbiAgICAgIH0sXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgc2NoZW1hOiBQYXJjZWxDYXJkU2NoZW1hLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3BhcmNlbElkLCBwcm92aWRlcl0sIGNvbnRleHQpIHtcbiAgICAvLyBGZXRjaCBwYXJjZWwgZGF0YSBmcm9tIHRoZSBzZWxlY3RlZCBwcm92aWRlclxuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXMoYCR7cHJvdmlkZXJ9L3F1ZXJ5YCwge1xuICAgICAgICBmOiBcImpzb25cIixcbiAgICAgICAgd2hlcmU6IGBQSU49JyR7cGFyY2VsSWR9J2AsXG4gICAgICAgIG91dEZpZWxkczogXCIqXCIsXG4gICAgICB9KSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHBhcmNlbCA9IHJlc3BvbnNlLmJvZHkuZmVhdHVyZXNbMF0/LmF0dHJpYnV0ZXM7XG4gICAgaWYgKCFwYXJjZWwpIHtcbiAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoYFBhcmNlbCAke3BhcmNlbElkfSBub3QgZm91bmRgKTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgcGFyY2VsSWQ6IHBhcmNlbC5QSU4gfHwgcGFyY2VsSWQsXG4gICAgICBhZGRyZXNzOiBwYXJjZWwuU0lUVVMgfHwgcGFyY2VsLkFERFJFU1MgfHwgXCJObyBhZGRyZXNzIGF2YWlsYWJsZVwiLFxuICAgICAgb3duZXI6IHBhcmNlbC5PV05FUiB8fCBcIlVua25vd24gb3duZXJcIixcbiAgICAgIGxhbmRVc2U6IHBhcmNlbC5MQU5EVVNFIHx8IHBhcmNlbC5MQU5EX1VTRSB8fCBcIlVua25vd25cIixcbiAgICAgIHpvbmluZzogcGFyY2VsLlpPTklORyB8fCBcIlVua25vd25cIixcbiAgICAgIGFjcmVhZ2U6IHBhcmNlbC5BQ1JFUyB8fCBwYXJjZWwuQUNSRUFHRSB8fCAwLFxuICAgICAgdmFsdWU6IHBhcmNlbC5WQUxVRSB8fCBwYXJjZWwuVE9UQUxfVkFMVUUgfHwgMCxcbiAgICAgIG1hcFVybDogYCR7cHJvdmlkZXJ9L21hcD9wYXJjZWw9JHtwYXJjZWxJZH1gLFxuICAgICAgbGFzdFVwZGF0ZWQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICB9O1xuICB9LFxufSBhcyBhbnk7XG5cbmV4cG9ydCBjb25zdCBQYXJjZWxDYXJkID0gY29kYS5tYWtlRm9ybXVsYShmb3JtdWxhRGVmKTtcbiIsICJpbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuaW1wb3J0IHsgbWFrZU51bWJlclNjaGVtYSwgbWFrZU9iamVjdFNjaGVtYSwgbWFrZVN0cmluZ1NjaGVtYSB9IGZyb20gXCIuLi9oZWxwZXJzXCI7XG5cbi8vIFNjaGVtYSBmb3IgdGhlIGFnZ3JlZ2F0ZWQgc2VydmljZXMgdGFibGVcbmNvbnN0IEFnZ3JlZ2F0ZWRTZXJ2aWNlc1NjaGVtYSA9IG1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgbmFtZTogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJOYW1lIG9mIHRoZSBzZXJ2aWNlXCIsXG4gICAgfSksXG4gICAgdHlwZTogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJUeXBlIG9mIHNlcnZpY2UgKEZlYXR1cmVTZXJ2ZXIsIE1hcFNlcnZlciwgZXRjKVwiLFxuICAgIH0pLFxuICAgIHVybDogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJVUkwgb2YgdGhlIHNlcnZpY2VcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuVXJsLFxuICAgIH0pLFxuICAgIHBhcmVudFVybDogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJVUkwgb2YgdGhlIHBhcmVudCBzZXJ2aWNlXCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLlVybCxcbiAgICB9KSxcbiAgICBwYXJlbnROYW1lOiBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBcIk5hbWUgb2YgdGhlIHBhcmVudCBzZXJ2aWNlXCIsXG4gICAgfSksXG4gICAgZGVwdGg6IG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiRGVwdGggaW4gdGhlIHNlcnZpY2UgaGllcmFyY2h5ICgwID0gcm9vdClcIixcbiAgICB9KSxcbiAgICBwYXRoOiBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkZ1bGwgcGF0aCBpbiB0aGUgc2VydmljZSBoaWVyYXJjaHlcIixcbiAgICB9KSxcbiAgICBoYXNDaGlsZHJlbjogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJXaGV0aGVyIHRoaXMgc2VydmljZSBoYXMgY2hpbGQgc2VydmljZXMgb3IgbGF5ZXJzXCIsXG4gICAgfSksXG4gICAgc2VydmljZVR5cGU6IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiVHlwZSBvZiBzZXJ2aWNlIChEaXJlY3RvcnksIFNlcnZpY2UsIExheWVyKVwiLFxuICAgIH0pLFxuICAgIGl0ZW1Db3VudDogbWFrZU51bWJlclNjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJOdW1iZXIgb2YgY2hpbGQgaXRlbXNcIixcbiAgICB9KSxcbiAgICBtZXRhZGF0YTogbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGRlc2NyaXB0aW9uOiBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJTZXJ2aWNlIGRlc2NyaXB0aW9uXCIsXG4gICAgICAgIH0pLFxuICAgICAgICBjb3B5cmlnaHRUZXh0OiBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJDb3B5cmlnaHQgaW5mb3JtYXRpb25cIixcbiAgICAgICAgfSksXG4gICAgICAgIGNhcGFiaWxpdGllczogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICAgICAgZGVzY3JpcHRpb246IFwiU2VydmljZSBjYXBhYmlsaXRpZXNcIixcbiAgICAgICAgfSksXG4gICAgICAgIHZlcnNpb246IG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIlNlcnZpY2UgdmVyc2lvblwiLFxuICAgICAgICB9KSxcbiAgICAgICAgbGFzdFVwZGF0ZWQ6IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkxhc3QgdXBkYXRlIHRpbWVzdGFtcFwiLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICAgIGRpc3BsYXlQcm9wZXJ0eTogXCJkZXNjcmlwdGlvblwiLFxuICAgIH0pLFxuICB9LFxuICBkaXNwbGF5UHJvcGVydHk6IFwibmFtZVwiLFxuICBpZFByb3BlcnR5OiBcInVybFwiLFxuICBmZWF0dXJlZFByb3BlcnRpZXM6IFtcIm5hbWVcIiwgXCJ0eXBlXCIsIFwicGFyZW50TmFtZVwiLCBcImRlcHRoXCIsIFwic2VydmljZVR5cGVcIl0sXG59KTtcblxuZXhwb3J0IGNvbnN0IEdpc1Jlc3RTZXJ2aWNlc0FnZ3JlZ2F0b3JUYWJsZTogY29kYS5TeW5jVGFibGVPcHRpb25zPFxuICBzdHJpbmcsXG4gIHN0cmluZyxcbiAgW10sXG4gIHR5cGVvZiBBZ2dyZWdhdGVkU2VydmljZXNTY2hlbWEsXG4gIGNvZGEuU3luY0V4ZWN1dGlvbkNvbnRleHRcbj4gPSB7XG4gIG5hbWU6IFwiQWxsR2lzU2VydmljZXNcIiwgICBcbiAgZGVzY3JpcHRpb246IFwiSGllcmFyY2hpY2FsIHZpZXcgb2YgYWxsIEdJUyBzZXJ2aWNlc1wiLFxuICBpZGVudGl0eU5hbWU6IFwiQWxsR2lzU2VydmljZXNcIixcbiAgc2NoZW1hOiBBZ2dyZWdhdGVkU2VydmljZXNTY2hlbWEsXG4gIGZvcm11bGE6IHtcbiAgICBuYW1lOiBcIlN5bmNBbGxTZXJ2aWNlc1wiLFxuICAgIGRlc2NyaXB0aW9uOiBcIlN5bmNzIGFsbCBhdmFpbGFibGUgR0lTIHNlcnZpY2VzXCIsXG4gICAgcGFyYW1ldGVyczogW10sXG4gICAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFxuICAgICAgW10sIFxuICAgICAgY29udGV4dDogY29kYS5TeW5jRXhlY3V0aW9uQ29udGV4dFxuICAgICk6IFByb21pc2U8Y29kYS5HZW5lcmljU3luY0Zvcm11bGFSZXN1bHQ+IHtcbiAgICAgIC8vIERlZmluZSB0eXBlIHRoYXQgbWF0Y2hlcyBvdXIgc2NoZW1hXG4gICAgICB0eXBlIFNlcnZpY2VSZWNvcmQgPSB7XG4gICAgICAgIFtrZXk6IHN0cmluZ106IGFueTsgLy8gQWRkIGluZGV4IHNpZ25hdHVyZVxuICAgICAgICBuYW1lOiBzdHJpbmc7XG4gICAgICAgIHR5cGU6IHN0cmluZztcbiAgICAgICAgdXJsOiBzdHJpbmc7XG4gICAgICAgIHBhcmVudFVybDogc3RyaW5nIHwgbnVsbDtcbiAgICAgICAgcGFyZW50TmFtZTogc3RyaW5nO1xuICAgICAgICBkZXB0aDogbnVtYmVyO1xuICAgICAgICBwYXRoOiBzdHJpbmc7XG4gICAgICAgIGhhc0NoaWxkcmVuOiBib29sZWFuO1xuICAgICAgICBzZXJ2aWNlVHlwZTogc3RyaW5nO1xuICAgICAgICBpdGVtQ291bnQ6IG51bWJlcjtcbiAgICAgICAgbWV0YWRhdGE6IHtcbiAgICAgICAgICBkZXNjcmlwdGlvbj86IHN0cmluZztcbiAgICAgICAgICBjb3B5cmlnaHRUZXh0Pzogc3RyaW5nO1xuICAgICAgICAgIGNhcGFiaWxpdGllcz86IHN0cmluZztcbiAgICAgICAgICB2ZXJzaW9uPzogbnVtYmVyO1xuICAgICAgICAgIGxhc3RVcGRhdGVkPzogc3RyaW5nO1xuICAgICAgICB9O1xuICAgICAgfTtcblxuICAgICAgY29uc3QgYWxsU2VydmljZXM6IFNlcnZpY2VSZWNvcmRbXSA9IFtdO1xuICAgICAgY29uc3QgTUFYX0NPTkNVUlJFTlQgPSAxMDtcbiAgICAgIGNvbnN0IE1BWF9ERVBUSCA9IDI7XG4gICAgICBjb25zdCBDSFVOS19TSVpFID0gMjU7XG5cbiAgICAgIC8vIENhY2hlIGZvciBzZXJ2aWNlIGluZm8gdG8gcHJldmVudCByZWR1bmRhbnQgcmVxdWVzdHNcbiAgICAgIGNvbnN0IHNlcnZpY2VJbmZvQ2FjaGUgPSBuZXcgTWFwPHN0cmluZywgYW55PigpO1xuXG4gICAgICBhc3luYyBmdW5jdGlvbiBmZXRjaFNlcnZpY2VJbmZvKHVybDogc3RyaW5nKSB7XG4gICAgICAgIC8vIENoZWNrIGNhY2hlIGZpcnN0XG4gICAgICAgIGlmIChzZXJ2aWNlSW5mb0NhY2hlLmhhcyh1cmwpKSB7XG4gICAgICAgICAgcmV0dXJuIHNlcnZpY2VJbmZvQ2FjaGUuZ2V0KHVybCk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gICAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXModXJsLCB7IGY6IFwianNvblwiIH0pLFxuICAgICAgICB9KTtcbiAgICAgICAgXG4gICAgICAgIC8vIENhY2hlIHRoZSByZXN1bHRcbiAgICAgICAgc2VydmljZUluZm9DYWNoZS5zZXQodXJsLCByZXNwb25zZS5ib2R5KTtcbiAgICAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHk7XG4gICAgICB9XG5cbiAgICAgIGFzeW5jIGZ1bmN0aW9uIHByb2Nlc3NTZXJ2aWNlcyhzZXJ2aWNlczogYW55W10sIHBhcmVudFVybDogc3RyaW5nIHwgbnVsbCA9IG51bGwsIGRlcHRoOiBudW1iZXIgPSAwKTogUHJvbWlzZTxTZXJ2aWNlUmVjb3JkW10+IHtcbiAgICAgICAgaWYgKGRlcHRoID4gTUFYX0RFUFRIKSByZXR1cm4gW107XG5cbiAgICAgICAgLy8gUHJvY2VzcyBhbGwgc2VydmljZXMgaW4gdGhpcyBiYXRjaCBpbiBwYXJhbGxlbFxuICAgICAgICBjb25zdCByZXN1bHRzID0gYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgICAgc2VydmljZXMubWFwKGFzeW5jIHNlcnZpY2UgPT4ge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgY29uc3Qgc2VydmljZUluZm8gPSBhd2FpdCBmZXRjaFNlcnZpY2VJbmZvKHNlcnZpY2UudXJsKTtcbiAgICAgICAgICAgICAgY29uc3QgcmVzdWx0czogU2VydmljZVJlY29yZFtdID0gW107XG5cbiAgICAgICAgICAgICAgLy8gQWRkIGN1cnJlbnQgc2VydmljZVxuICAgICAgICAgICAgICByZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgIG5hbWU6IHNlcnZpY2UubmFtZSxcbiAgICAgICAgICAgICAgICB0eXBlOiBzZXJ2aWNlLnR5cGUsXG4gICAgICAgICAgICAgICAgdXJsOiBzZXJ2aWNlLnVybCxcbiAgICAgICAgICAgICAgICBwYXJlbnRVcmwsXG4gICAgICAgICAgICAgICAgcGFyZW50TmFtZTogcGFyZW50VXJsID8gXG4gICAgICAgICAgICAgICAgICAoYXdhaXQgZmV0Y2hTZXJ2aWNlSW5mbyhwYXJlbnRVcmwpKS5uYW1lIDogXG4gICAgICAgICAgICAgICAgICBcIlJvb3RcIixcbiAgICAgICAgICAgICAgICBkZXB0aCxcbiAgICAgICAgICAgICAgICBwYXRoOiBwYXJlbnRVcmwgPyBcbiAgICAgICAgICAgICAgICAgIGAkeyhhd2FpdCBmZXRjaFNlcnZpY2VJbmZvKHBhcmVudFVybCkpLm5hbWV9IC8gJHtzZXJ2aWNlLm5hbWV9YCA6IFxuICAgICAgICAgICAgICAgICAgc2VydmljZS5uYW1lLFxuICAgICAgICAgICAgICAgIGhhc0NoaWxkcmVuOiAhIShzZXJ2aWNlSW5mby5zZXJ2aWNlcyB8fCBzZXJ2aWNlSW5mby5sYXllcnMpLFxuICAgICAgICAgICAgICAgIHNlcnZpY2VUeXBlOiBnZXRTZXJ2aWNlVHlwZShzZXJ2aWNlSW5mbyksXG4gICAgICAgICAgICAgICAgaXRlbUNvdW50OiAoc2VydmljZUluZm8uc2VydmljZXM/Lmxlbmd0aCB8fCAwKSArIChzZXJ2aWNlSW5mby5sYXllcnM/Lmxlbmd0aCB8fCAwKSxcbiAgICAgICAgICAgICAgICBtZXRhZGF0YToge1xuICAgICAgICAgICAgICAgICAgZGVzY3JpcHRpb246IHNlcnZpY2VJbmZvLnNlcnZpY2VEZXNjcmlwdGlvbiB8fCBzZXJ2aWNlSW5mby5kZXNjcmlwdGlvbixcbiAgICAgICAgICAgICAgICAgIGNvcHlyaWdodFRleHQ6IHNlcnZpY2VJbmZvLmNvcHlyaWdodFRleHQsXG4gICAgICAgICAgICAgICAgICBjYXBhYmlsaXRpZXM6IHNlcnZpY2VJbmZvLmNhcGFiaWxpdGllcyxcbiAgICAgICAgICAgICAgICAgIHZlcnNpb246IHNlcnZpY2VJbmZvLmN1cnJlbnRWZXJzaW9uLFxuICAgICAgICAgICAgICAgICAgbGFzdFVwZGF0ZWQ6IHNlcnZpY2VJbmZvLmN1cnJlbnRWZXJzaW9uID8gbmV3IERhdGUoKS50b0lTT1N0cmluZygpIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgIC8vIFByb2Nlc3MgY2hpbGQgc2VydmljZXMgYW5kIGxheWVycyBpZiBub3QgYXQgbWF4IGRlcHRoXG4gICAgICAgICAgICAgIGlmIChkZXB0aCA8IE1BWF9ERVBUSCkge1xuICAgICAgICAgICAgICAgIGlmIChzZXJ2aWNlSW5mby5zZXJ2aWNlcykge1xuICAgICAgICAgICAgICAgICAgY29uc3QgY2hpbGRTZXJ2aWNlcyA9IGF3YWl0IHByb2Nlc3NTZXJ2aWNlcyhzZXJ2aWNlSW5mby5zZXJ2aWNlcywgc2VydmljZS51cmwsIGRlcHRoICsgMSk7XG4gICAgICAgICAgICAgICAgICByZXN1bHRzLnB1c2goLi4uY2hpbGRTZXJ2aWNlcyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHNlcnZpY2VJbmZvLmxheWVycykge1xuICAgICAgICAgICAgICAgICAgLy8gQWRkIGFsbCBsYXllcnMgYXQgb25jZSAobm8gYWRkaXRpb25hbCByZXF1ZXN0cyBuZWVkZWQpXG4gICAgICAgICAgICAgICAgICByZXN1bHRzLnB1c2goLi4uc2VydmljZUluZm8ubGF5ZXJzLm1hcChsYXllciA9PiAoe1xuICAgICAgICAgICAgICAgICAgICBuYW1lOiBsYXllci5uYW1lLFxuICAgICAgICAgICAgICAgICAgICB0eXBlOiBcIkxheWVyXCIsXG4gICAgICAgICAgICAgICAgICAgIHVybDogYCR7c2VydmljZS51cmx9LyR7bGF5ZXIuaWR9YCxcbiAgICAgICAgICAgICAgICAgICAgcGFyZW50VXJsOiBzZXJ2aWNlLnVybCxcbiAgICAgICAgICAgICAgICAgICAgcGFyZW50TmFtZTogc2VydmljZS5uYW1lLFxuICAgICAgICAgICAgICAgICAgICBkZXB0aDogZGVwdGggKyAxLFxuICAgICAgICAgICAgICAgICAgICBwYXRoOiBgJHtzZXJ2aWNlLm5hbWV9IC8gJHtsYXllci5uYW1lfWAsXG4gICAgICAgICAgICAgICAgICAgIGhhc0NoaWxkcmVuOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgc2VydmljZVR5cGU6IFwiRmVhdHVyZSBMYXllclwiLFxuICAgICAgICAgICAgICAgICAgICBpdGVtQ291bnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgIG1ldGFkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgICAgZGVzY3JpcHRpb246IGxheWVyLmRlc2NyaXB0aW9uLFxuICAgICAgICAgICAgICAgICAgICAgIGNhcGFiaWxpdGllczogbGF5ZXIuY2FwYWJpbGl0aWVzLFxuICAgICAgICAgICAgICAgICAgICAgIHZlcnNpb246IHNlcnZpY2VJbmZvLmN1cnJlbnRWZXJzaW9uLFxuICAgICAgICAgICAgICAgICAgICAgIGxhc3RVcGRhdGVkOiBzZXJ2aWNlSW5mby5jdXJyZW50VmVyc2lvbiA/IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIH0pKSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdHM7XG4gICAgICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBwcm9jZXNzaW5nIHNlcnZpY2UgJHtzZXJ2aWNlLnVybH06YCwgZXJyb3IpO1xuICAgICAgICAgICAgICByZXR1cm4gW107XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSlcbiAgICAgICAgKTtcblxuICAgICAgICByZXR1cm4gcmVzdWx0cy5mbGF0KCk7XG4gICAgICB9XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiU3RhcnRpbmcgc2VydmljZSBjcmF3bC4uLlwiKTtcbiAgICAgICAgXG4gICAgICAgIC8vIEdldCByb290IHNlcnZpY2UgaW5mbyBmaXJzdFxuICAgICAgICBjb25zdCByb290VXJsID0gXCJodHRwczovL3NlcnZpY2VzNi5hcmNnaXMuY29tL3o2V1lpOVZSSGZnd2d0eVcvQXJjR0lTL3Jlc3Qvc2VydmljZXNcIjtcbiAgICAgICAgY29uc3Qgcm9vdEluZm8gPSBhd2FpdCBmZXRjaFNlcnZpY2VJbmZvKHJvb3RVcmwpO1xuICAgICAgICBcbiAgICAgICAgaWYgKCFyb290SW5mby5zZXJ2aWNlcykge1xuICAgICAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoXCJObyBzZXJ2aWNlcyBmb3VuZCBhdCByb290IFVSTFwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFByb2Nlc3MgYWxsIHNlcnZpY2VzIGluIHBhcmFsbGVsXG4gICAgICAgIGNvbnN0IGFsbFNlcnZpY2VzID0gYXdhaXQgcHJvY2Vzc1NlcnZpY2VzKFt7XG4gICAgICAgICAgbmFtZTogXCJSb290XCIsXG4gICAgICAgICAgdHlwZTogXCJEaXJlY3RvcnlcIixcbiAgICAgICAgICB1cmw6IHJvb3RVcmxcbiAgICAgICAgfV0sIG51bGwsIDApO1xuXG4gICAgICAgIGNvbnNvbGUubG9nKGBDb21wbGV0ZWQgY3Jhd2wsIGZvdW5kICR7YWxsU2VydmljZXMubGVuZ3RofSBzZXJ2aWNlc2ApO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHJlc3VsdDogYWxsU2VydmljZXMgYXMgYW55W10sXG4gICAgICAgIH07XG5cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGlmIChlcnJvciBpbnN0YW5jZW9mIEVycm9yKSB7XG4gICAgICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcbiAgICAgICAgICAgIGBGYWlsZWQgdG8gZmV0Y2ggc2VydmljZXM6ICR7ZXJyb3IubWVzc2FnZX1cXG5gICtcbiAgICAgICAgICAgIFwiVHJ5IGNoZWNraW5nIHRoZSBzZXJ2aWNlIGVuZHBvaW50cyBtYW51YWxseVwiXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICAgIH1cbiAgICB9LFxuICB9LFxufTtcblxuLy8gSGVscGVyIGZ1bmN0aW9uc1xuYXN5bmMgZnVuY3Rpb24gZ2V0U2VydmljZU5hbWUodXJsOiBzdHJpbmcsIGNvbnRleHQ6IGNvZGEuU3luY0V4ZWN1dGlvbkNvbnRleHQpOiBQcm9taXNlPHN0cmluZz4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXModXJsLCB7IGY6IFwianNvblwiIH0pLFxuICAgIH0pO1xuICAgIHJldHVybiByZXNwb25zZS5ib2R5Lm5hbWUgfHwgdXJsLnNwbGl0KCcvJykuc2xpY2UoLTIsIC0xKVswXTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHVybC5zcGxpdCgnLycpLnNsaWNlKC0yLCAtMSlbMF07XG4gIH1cbn1cblxuZnVuY3Rpb24gZ2V0U2VydmljZVR5cGUoc2VydmljZUluZm86IGFueSk6IHN0cmluZyB7XG4gIGlmIChzZXJ2aWNlSW5mby5zZXJ2aWNlcykgcmV0dXJuIFwiRGlyZWN0b3J5XCI7XG4gIGlmIChzZXJ2aWNlSW5mby5sYXllcnMpIHJldHVybiBcIlNlcnZpY2VcIjtcbiAgaWYgKHNlcnZpY2VJbmZvLnR5cGUgPT09IFwiRmVhdHVyZSBMYXllclwiKSByZXR1cm4gXCJMYXllclwiO1xuICByZXR1cm4gXCJVbmtub3duXCI7XG59ICIsICJpbXBvcnQgKiBhcyBjb2RhIGZyb20gJ0Bjb2RhaHEvcGFja3Mtc2RrJztcblxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VBcnJheVNjaGVtYShcbiAgaXRlbXM6IGNvZGEuU2NoZW1hLFxuICBvcHRpb25zOiBQYXJ0aWFsPGNvZGEuQXJyYXlTY2hlbWE+ID0ge31cbik6IGNvZGEuQXJyYXlTY2hlbWEge1xuICByZXR1cm4ge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgIGl0ZW1zLFxuICAgIC4uLm9wdGlvbnMsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYWtlU3RyaW5nU2NoZW1hKFxuICBvcHRpb25zOiBQYXJ0aWFsPGNvZGEuU3RyaW5nU2NoZW1hPiA9IHt9XG4pOiBjb2RhLlN0cmluZ1NjaGVtYSB7XG4gIHJldHVybiB7XG4gICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgIC4uLm9wdGlvbnMsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYWtlTnVtYmVyU2NoZW1hKFxuICBvcHRpb25zOiBQYXJ0aWFsPGNvZGEuTnVtYmVyU2NoZW1hPiA9IHt9XG4pOiBjb2RhLk51bWJlclNjaGVtYSB7XG4gIHJldHVybiB7XG4gICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgIGNvZGFUeXBlOiB1bmRlZmluZWQsXG4gICAgLi4ub3B0aW9ucyxcbiAgfSBhcyBjb2RhLk51bWJlclNjaGVtYTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VCb29sZWFuU2NoZW1hKFxuICBvcHRpb25zOiBQYXJ0aWFsPGNvZGEuQm9vbGVhblNjaGVtYT4gPSB7fVxuKTogY29kYS5Cb29sZWFuU2NoZW1hIHtcbiAgcmV0dXJuIHtcbiAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5Cb29sZWFuLFxuICAgIC4uLm9wdGlvbnMsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYWtlT2JqZWN0U2NoZW1hKFxuICBvcHRpb25zOiBQYXJ0aWFsPGNvZGEuT2JqZWN0U2NoZW1hPGFueSwgYW55Pj4gJiB7XG4gICAgcHJvcGVydGllczogY29kYS5PYmplY3RTY2hlbWFQcm9wZXJ0aWVzPGFueT47XG4gIH1cbik6IGNvZGEuT2JqZWN0U2NoZW1hPGFueSwgYW55PiB7XG4gIHJldHVybiB7XG4gICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgIC4uLm9wdGlvbnMsXG4gIH07XG59XG4iLCAiLy8ge3Jvb3R9L3NyYy9zeW5jVGFibGVzL0dpc1Jlc3RTZXJ2aWNlc0RpcmVjdG9yeS50c1xuXG5pbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuaW1wb3J0IGNvbnNvbGUgZnJvbSBcImNvbnNvbGVcIjtcbmltcG9ydCB7IGdldFNlcnZpY2VTY2hlbWEgfSBmcm9tIFwiLi4vc2NoZW1hcy9keW5hbWljU2NoZW1hc1wiO1xuXG4vLyBEZWZpbmUgdGhlIHNjaGVtYSB0eXBlIHRoYXQgbWF0Y2hlcyBDb2RhJ3MgcmVxdWlyZW1lbnRzXG50eXBlIFNlcnZpY2VTY2hlbWEgPSBjb2RhLk9iamVjdFNjaGVtYURlZmluaXRpb248c3RyaW5nLCBzdHJpbmc+ICYge1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgbmFtZTogY29kYS5TY2hlbWE7XG4gICAgdHlwZTogY29kYS5TY2hlbWE7XG4gICAgdXJsOiBjb2RhLlNjaGVtYTtcbiAgICBba2V5OiBzdHJpbmddOiBjb2RhLlNjaGVtYTtcbiAgfTtcbiAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0O1xuICBpZGVudGl0eTogY29kYS5JZGVudGl0eTtcbn07XG5cbmV4cG9ydCBjb25zdCBHaXNSZXN0U2VydmljZXNEaXJlY3RvcnlTeW5jVGFibGU6IGNvZGEuRHluYW1pY1N5bmNUYWJsZU9wdGlvbnM8XG4gIHN0cmluZyxcbiAgc3RyaW5nLFxuICBbXSxcbiAgU2VydmljZVNjaGVtYSxcbiAgY29kYS5TeW5jRXhlY3V0aW9uQ29udGV4dFxuPiA9IHtcbiAgbmFtZTogXCJHaXNSZXN0U2VydmljZXNcIixcbiAgZGVzY3JpcHRpb246IFwiU3luY3Mgd2l0aCBBcmNHSVMgUkVTVCBzZXJ2aWNlcyBkaXJlY3Rvcmllc1wiLFxuICBpZGVudGl0eU5hbWU6IFwiR2lzUmVzdFNlcnZpY2VcIixcbiAgXG4gIGxpc3REeW5hbWljVXJsczogYXN5bmMgZnVuY3Rpb24gKGNvbnRleHQpIHtcbiAgICB0cnkge1xuICAgICAgLy8gR2V0IHRoZSBsaXN0IG9mIHByb3ZpZGVycyBmcm9tIG91ciBwcm92aWRlciB0YWJsZVxuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgICAgIHVybDogXCJodHRwczovL3NlcnZpY2VzNi5hcmNnaXMuY29tL3o2V1lpOVZSSGZnd2d0eVcvQXJjR0lTL3Jlc3Qvc2VydmljZXM/Zj1wanNvblwiLFxuICAgICAgfSk7XG5cbiAgICAgIC8vIFZhbGlkYXRlIGFuZCB0cmFuc2Zvcm0gdGhlIHNlcnZpY2VzXG4gICAgICBjb25zdCBzZXJ2aWNlcyA9IHJlc3BvbnNlLmJvZHkuc2VydmljZXMgfHwgW107XG4gICAgICBcbiAgICAgIC8vIE1hcCBzZXJ2aWNlcyB0byBkeW5hbWljIFVSTHMgd2l0aCBkZXNjcmlwdGl2ZSBkaXNwbGF5IG5hbWVzXG4gICAgICBjb25zdCBkeW5hbWljVXJscyA9IHNlcnZpY2VzLm1hcChzZXJ2aWNlID0+ICh7XG4gICAgICAgIGRpc3BsYXk6IGAke3NlcnZpY2UubmFtZX0gKCR7c2VydmljZS50eXBlfSlgLFxuICAgICAgICB2YWx1ZTogc2VydmljZS51cmwsXG4gICAgICB9KSk7XG5cbiAgICAgIC8vIFNvcnQgYnkgZGlzcGxheSBuYW1lIGZvciBlYXNpZXIgbmF2aWdhdGlvblxuICAgICAgZHluYW1pY1VybHMuc29ydCgoYSwgYikgPT4gYS5kaXNwbGF5LmxvY2FsZUNvbXBhcmUoYi5kaXNwbGF5KSk7XG5cbiAgICAgIHJldHVybiBkeW5hbWljVXJscztcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcihcIkVycm9yIGluIGxpc3REeW5hbWljVXJsczpcIiwgZXJyb3IpO1xuICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcbiAgICAgICAgYEZhaWxlZCB0byBmZXRjaCBzZXJ2aWNlczogJHtlcnJvci5tZXNzYWdlfVxcbmAgK1xuICAgICAgICBcIlBsZWFzZSBjaGVjayBpZiB0aGUgc2VydmljZSBlbmRwb2ludHMgYXJlIGFjY2Vzc2libGUuXCJcbiAgICAgICk7XG4gICAgfVxuICB9LFxuXG4gIGdldE5hbWU6IGFzeW5jIGZ1bmN0aW9uIChjb250ZXh0OiBjb2RhLlN5bmNFeGVjdXRpb25Db250ZXh0KSB7XG4gICAgaWYgKCFjb250ZXh0LnN5bmM/LmR5bmFtaWNVcmwpIHtcbiAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoXCJObyBkeW5hbWljIFVSTCBwcm92aWRlZFwiKTtcbiAgICB9XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgbWV0aG9kOiBcIkdFVFwiLCBcbiAgICAgIHVybDogYCR7Y29udGV4dC5zeW5jLmR5bmFtaWNVcmx9P2Y9cGpzb25gLFxuICAgIH0pO1xuXG4gICAgLy8gR2V0IHRoZSBuYW1lIGRpcmVjdGx5IGZyb20gdGhlIHNlcnZpY2VcbiAgICBjb25zdCBuYW1lID0gcmVzcG9uc2UuYm9keS5uYW1lO1xuICAgIGlmICghbmFtZSkge1xuICAgICAgLy8gSWYgbm8gbmFtZSBpcyBmb3VuZCwgZXh0cmFjdCBpdCBmcm9tIHRoZSBVUkwgYXMgYSBmYWxsYmFja1xuICAgICAgY29uc3QgdXJsUGFydHMgPSBjb250ZXh0LnN5bmMuZHluYW1pY1VybC5zcGxpdCgnLycpO1xuICAgICAgcmV0dXJuIHVybFBhcnRzW3VybFBhcnRzLmxlbmd0aCAtIDJdIHx8IFwiQXJjR0lTIFNlcnZpY2VcIjtcbiAgICB9XG4gICAgXG4gICAgcmV0dXJuIG5hbWU7XG4gIH0sXG5cbiAgZ2V0RGlzcGxheVVybDogYXN5bmMgZnVuY3Rpb24gKGNvbnRleHQ6IGNvZGEuU3luY0V4ZWN1dGlvbkNvbnRleHQpIHtcbiAgICBpZiAoIWNvbnRleHQuc3luYz8uZHluYW1pY1VybCkge1xuICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcIk5vIGR5bmFtaWMgVVJMIHByb3ZpZGVkXCIpO1xuICAgIH1cbiAgICByZXR1cm4gY29udGV4dC5zeW5jLmR5bmFtaWNVcmw7XG4gIH0sXG5cbiAgZ2V0U2NoZW1hOiBhc3luYyBmdW5jdGlvbiAoY29udGV4dDogY29kYS5TeW5jRXhlY3V0aW9uQ29udGV4dCkge1xuICAgIGlmICghY29udGV4dC5zeW5jPy5keW5hbWljVXJsKSB7XG4gICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFwiTm8gZHluYW1pYyBVUkwgcHJvdmlkZWRcIik7XG4gICAgfVxuICAgIGNvbnN0IHNjaGVtYSA9IGF3YWl0IGdldFNlcnZpY2VTY2hlbWEoY29udGV4dCwgY29udGV4dC5zeW5jLmR5bmFtaWNVcmwpO1xuICAgIHJldHVybiB7XG4gICAgICAuLi5zY2hlbWEsXG4gICAgICBpZGVudGl0eToge1xuICAgICAgICBuYW1lOiBcIkdpc1Jlc3RTZXJ2aWNlXCIsXG4gICAgICAgIHBhY2tJZDogMzY2ODAsXG4gICAgICB9LFxuICAgIH0gYXMgU2VydmljZVNjaGVtYTtcbiAgfSxcblxuICBmb3JtdWxhOiB7XG4gICAgbmFtZTogXCJTeW5jR2lzU2VydmljZVwiLFxuICAgIGRlc2NyaXB0aW9uOiBcIlN5bmNzIGRhdGEgZnJvbSBhbiBBcmNHSVMgUkVTVCBzZXJ2aWNlXCIsXG4gICAgcGFyYW1ldGVyczogW10sXG4gICAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtdLCBjb250ZXh0OiBjb2RhLlN5bmNFeGVjdXRpb25Db250ZXh0KSB7XG4gICAgICBpZiAoIWNvbnRleHQuc3luYz8uZHluYW1pY1VybCkge1xuICAgICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFwiTm8gZHluYW1pYyBVUkwgcHJvdmlkZWRcIik7XG4gICAgICB9XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGJhc2VVcmwgPSBjb250ZXh0LnN5bmMuZHluYW1pY1VybDtcbiAgICAgICAgY29uc29sZS5sb2coYEZldGNoaW5nIHNlcnZpY2UgaW5mbyBmcm9tOiAke2Jhc2VVcmx9YCk7XG4gICAgICAgIFxuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGEgc2VydmljZSBkaXJlY3Rvcnkgb3IgZmVhdHVyZSBsYXllclxuICAgICAgICBjb25zdCBzZXJ2aWNlUmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICAgICAgICB1cmw6IGNvZGEud2l0aFF1ZXJ5UGFyYW1zKGJhc2VVcmwsIHsgZjogXCJqc29uXCIgfSksXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IHNlcnZpY2VJbmZvID0gc2VydmljZVJlc3BvbnNlLmJvZHk7XG4gICAgICAgIGNvbnNvbGUubG9nKGBTZXJ2aWNlIHR5cGUgZGV0ZWN0ZWQ6ICR7c2VydmljZUluZm8udHlwZSB8fCAnRGlyZWN0b3J5J31gKTtcblxuICAgICAgICAvLyBJZiBpdCdzIGEgc2VydmljZSBkaXJlY3RvcnksIHJldHVybiBsaXN0IG9mIHNlcnZpY2VzXG4gICAgICAgIGlmIChzZXJ2aWNlSW5mby5zZXJ2aWNlcykge1xuICAgICAgICAgIGNvbnNvbGUubG9nKGBGb3VuZCAke3NlcnZpY2VJbmZvLnNlcnZpY2VzLmxlbmd0aH0gc2VydmljZXMgaW4gZGlyZWN0b3J5YCk7XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlc3VsdDogc2VydmljZUluZm8uc2VydmljZXMubWFwKHNlcnZpY2UgPT4gKHtcbiAgICAgICAgICAgICAgbmFtZTogc2VydmljZS5uYW1lLFxuICAgICAgICAgICAgICB0eXBlOiBzZXJ2aWNlLnR5cGUsXG4gICAgICAgICAgICAgIHVybDogc2VydmljZS51cmwsXG4gICAgICAgICAgICAgIHNlcnZpY2VUeXBlOiBcIkRpcmVjdG9yeSBTZXJ2aWNlXCIsXG4gICAgICAgICAgICAgIGl0ZW1Db3VudDogc2VydmljZUluZm8uc2VydmljZXMubGVuZ3RoLFxuICAgICAgICAgICAgfSkpLFxuICAgICAgICAgIH07XG4gICAgICAgIH1cblxuICAgICAgICAvLyBJZiBpdCdzIGEgZmVhdHVyZSBzZXJ2aWNlIHdpdGggbGF5ZXJzLCByZXR1cm4gdGhlIGxheWVyc1xuICAgICAgICBpZiAoc2VydmljZUluZm8ubGF5ZXJzKSB7XG4gICAgICAgICAgY29uc29sZS5sb2coYEZvdW5kICR7c2VydmljZUluZm8ubGF5ZXJzLmxlbmd0aH0gbGF5ZXJzIGluIGZlYXR1cmUgc2VydmljZWApO1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICByZXN1bHQ6IHNlcnZpY2VJbmZvLmxheWVycy5tYXAobGF5ZXIgPT4gKHtcbiAgICAgICAgICAgICAgbmFtZTogbGF5ZXIubmFtZSxcbiAgICAgICAgICAgICAgdHlwZTogXCJMYXllclwiLFxuICAgICAgICAgICAgICB1cmw6IGAke2Jhc2VVcmx9LyR7bGF5ZXIuaWR9YCxcbiAgICAgICAgICAgICAgaWQ6IGxheWVyLmlkLFxuICAgICAgICAgICAgICBnZW9tZXRyeVR5cGU6IGxheWVyLmdlb21ldHJ5VHlwZSxcbiAgICAgICAgICAgICAgZGVzY3JpcHRpb246IGxheWVyLmRlc2NyaXB0aW9uIHx8ICdObyBkZXNjcmlwdGlvbiBhdmFpbGFibGUnLFxuICAgICAgICAgICAgICBzZXJ2aWNlVHlwZTogXCJGZWF0dXJlIFNlcnZpY2UgTGF5ZXJcIixcbiAgICAgICAgICAgICAgbWluU2NhbGU6IGxheWVyLm1pblNjYWxlLFxuICAgICAgICAgICAgICBtYXhTY2FsZTogbGF5ZXIubWF4U2NhbGUsXG4gICAgICAgICAgICAgIGRlZmF1bHRWaXNpYmlsaXR5OiBsYXllci5kZWZhdWx0VmlzaWJpbGl0eSxcbiAgICAgICAgICAgIH0pKSxcbiAgICAgICAgICB9O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgaXQncyBhIGZlYXR1cmUgbGF5ZXIsIHF1ZXJ5IHRoZSBmZWF0dXJlc1xuICAgICAgICBpZiAoc2VydmljZUluZm8udHlwZSA9PT0gXCJGZWF0dXJlIExheWVyXCIpIHtcbiAgICAgICAgICBjb25zdCBxdWVyeVVybCA9IGAke2Jhc2VVcmx9L3F1ZXJ5YDtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgUXVlcnlpbmcgZmVhdHVyZXMgZnJvbTogJHtxdWVyeVVybH1gKTtcbiAgICAgICAgICBcbiAgICAgICAgICAvLyBHZXQgdGhlIGNvdW50IG9mIGZlYXR1cmVzXG4gICAgICAgICAgY29uc3QgY291bnRSZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gICAgICAgICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgICAgICAgICB1cmw6IGNvZGEud2l0aFF1ZXJ5UGFyYW1zKHF1ZXJ5VXJsLCB7XG4gICAgICAgICAgICAgIGY6IFwianNvblwiLFxuICAgICAgICAgICAgICByZXR1cm5Db3VudE9ubHk6IHRydWUsXG4gICAgICAgICAgICAgIHdoZXJlOiBcIjE9MVwiXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIGNvbnN0IHRvdGFsQ291bnQgPSBjb3VudFJlc3BvbnNlLmJvZHkuY291bnQgfHwgMDtcbiAgICAgICAgICBjb25zdCBtYXhSZWNvcmRzID0gMTAwMDtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgRm91bmQgJHt0b3RhbENvdW50fSBmZWF0dXJlcyAoZmV0Y2hpbmcgaW4gYmF0Y2hlcyBvZiAke21heFJlY29yZHN9KWApO1xuXG4gICAgICAgICAgaW50ZXJmYWNlIEZlYXR1cmUge1xuICAgICAgICAgICAgYXR0cmlidXRlczoge1xuICAgICAgICAgICAgICBba2V5OiBzdHJpbmddOiBhbnk7XG4gICAgICAgICAgICAgIE5BTUU/OiBzdHJpbmc7XG4gICAgICAgICAgICAgIG5hbWU/OiBzdHJpbmc7XG4gICAgICAgICAgICAgIE9CSkVDVElEPzogbnVtYmVyO1xuICAgICAgICAgICAgfTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb25zdCBhbGxGZWF0dXJlczogQXJyYXk8UmVjb3JkPHN0cmluZywgYW55Pj4gPSBbXTtcbiAgICAgICAgICBsZXQgYmF0Y2hOdW1iZXIgPSAxO1xuICAgICAgICAgIGZvciAobGV0IG9mZnNldCA9IDA7IG9mZnNldCA8IHRvdGFsQ291bnQ7IG9mZnNldCArPSBtYXhSZWNvcmRzKSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhgRmV0Y2hpbmcgYmF0Y2ggJHtiYXRjaE51bWJlcn0gKG9mZnNldDogJHtvZmZzZXR9KWApO1xuICAgICAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICAgICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgICAgICAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXMocXVlcnlVcmwsIHtcbiAgICAgICAgICAgICAgICBmOiBcImpzb25cIixcbiAgICAgICAgICAgICAgICBvdXRGaWVsZHM6IFwiKlwiLFxuICAgICAgICAgICAgICAgIHdoZXJlOiBcIjE9MVwiLFxuICAgICAgICAgICAgICAgIHJldHVybkdlb21ldHJ5OiBmYWxzZSxcbiAgICAgICAgICAgICAgICByZXN1bHRPZmZzZXQ6IG9mZnNldCxcbiAgICAgICAgICAgICAgICByZXN1bHRSZWNvcmRDb3VudDogbWF4UmVjb3JkcyxcbiAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgaWYgKHJlc3BvbnNlLmJvZHkuZmVhdHVyZXMpIHtcbiAgICAgICAgICAgICAgY29uc3QgZmVhdHVyZXMgPSAocmVzcG9uc2UuYm9keS5mZWF0dXJlcyBhcyBGZWF0dXJlW10pLm1hcChmZWF0dXJlID0+ICh7XG4gICAgICAgICAgICAgICAgLi4uZmVhdHVyZS5hdHRyaWJ1dGVzLFxuICAgICAgICAgICAgICAgIHVybDogYmFzZVVybCxcbiAgICAgICAgICAgICAgICB0eXBlOiBcIkZlYXR1cmVcIixcbiAgICAgICAgICAgICAgICBuYW1lOiBmZWF0dXJlLmF0dHJpYnV0ZXMuTkFNRSB8fCBcbiAgICAgICAgICAgICAgICAgICAgICBmZWF0dXJlLmF0dHJpYnV0ZXMubmFtZSB8fCBcbiAgICAgICAgICAgICAgICAgICAgICBgRmVhdHVyZSAke2ZlYXR1cmUuYXR0cmlidXRlcy5PQkpFQ1RJRH1gLFxuICAgICAgICAgICAgICAgIHNlcnZpY2VUeXBlOiBcIkZlYXR1cmUgTGF5ZXIgUmVjb3JkXCIsXG4gICAgICAgICAgICAgICAgYmF0Y2hOdW1iZXIsXG4gICAgICAgICAgICAgICAgdG90YWxGZWF0dXJlczogdG90YWxDb3VudCxcbiAgICAgICAgICAgICAgfSkpO1xuICAgICAgICAgICAgICBhbGxGZWF0dXJlcy5wdXNoKC4uLmZlYXR1cmVzKTtcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coYEFkZGVkICR7ZmVhdHVyZXMubGVuZ3RofSBmZWF0dXJlcyBmcm9tIGJhdGNoICR7YmF0Y2hOdW1iZXJ9YCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBiYXRjaE51bWJlcisrO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnNvbGUubG9nKGBTdWNjZXNzZnVsbHkgZmV0Y2hlZCBhbGwgJHthbGxGZWF0dXJlcy5sZW5ndGh9IGZlYXR1cmVzYCk7XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlc3VsdDogYWxsRmVhdHVyZXMsXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElmIHdlIGNhbid0IGRldGVybWluZSB0aGUgdHlwZSwgcmV0dXJuIGFuIGVtcHR5IHJlc3VsdCB3aXRoIGV4cGxhbmF0aW9uXG4gICAgICAgIGNvbnNvbGUubG9nKGBVbmtub3duIHNlcnZpY2UgdHlwZTogJHtKU09OLnN0cmluZ2lmeShzZXJ2aWNlSW5mbywgbnVsbCwgMil9YCk7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgcmVzdWx0OiBbe1xuICAgICAgICAgICAgbmFtZTogXCJVbmtub3duIFNlcnZpY2UgVHlwZVwiLFxuICAgICAgICAgICAgdHlwZTogXCJFcnJvclwiLFxuICAgICAgICAgICAgdXJsOiBiYXNlVXJsLFxuICAgICAgICAgICAgc2VydmljZVR5cGU6IFwiVW5rbm93blwiLFxuICAgICAgICAgICAgZXJyb3I6IFwiQ291bGQgbm90IGRldGVybWluZSBzZXJ2aWNlIHR5cGVcIixcbiAgICAgICAgICAgIHNlcnZpY2VJbmZvOiBKU09OLnN0cmluZ2lmeShzZXJ2aWNlSW5mbywgbnVsbCwgMiksXG4gICAgICAgICAgfV0sXG4gICAgICAgIH07XG5cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm9yIGluIHN5bmMgZXhlY3V0aW9uOicsIGVycm9yKTtcbiAgICAgICAgaWYgKGVycm9yIGluc3RhbmNlb2YgRXJyb3IpIHtcbiAgICAgICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFxuICAgICAgICAgICAgYEZhaWxlZCB0byBmZXRjaCBkYXRhOiAke2Vycm9yLm1lc3NhZ2V9XFxuYCArXG4gICAgICAgICAgICBgVVJMOiAke2NvbnRleHQuc3luYy5keW5hbWljVXJsfVxcbmAgK1xuICAgICAgICAgICAgYFRyeSBhY2Nlc3NpbmcgdGhlIFVSTCBkaXJlY3RseSBpbiBhIGJyb3dzZXIgd2l0aCA/Zj1qc29uIGFwcGVuZGVkYFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgdGhyb3cgZXJyb3I7XG4gICAgICB9XG4gICAgfSxcbiAgfSxcbn07XG5cbiIsICJpbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuaW1wb3J0IHsgbWFrZU51bWJlclNjaGVtYSwgbWFrZU9iamVjdFNjaGVtYSwgbWFrZVN0cmluZ1NjaGVtYSB9IGZyb20gXCIuLi9oZWxwZXJzXCI7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRTZXJ2aWNlU2NoZW1hKFxuICBjb250ZXh0OiBjb2RhLkV4ZWN1dGlvbkNvbnRleHQsXG4gIHVybDogc3RyaW5nXG4pOiBQcm9taXNlPGNvZGEuU2NoZW1hPiB7XG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgdXJsOiBgJHt1cmx9P2Y9cGpzb25gLFxuICB9KTtcblxuICBjb25zdCBkYXRhID0gcmVzcG9uc2UuYm9keTtcbiAgY29uc3QgcHJvcGVydGllczogY29kYS5PYmplY3RTY2hlbWFQcm9wZXJ0aWVzID0ge1xuICAgIG5hbWU6IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiTmFtZSBvZiB0aGUgc2VydmljZSBvciBmZWF0dXJlXCIsXG4gICAgfSksXG4gICAgdHlwZTogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJUeXBlIG9mIHRoZSBzZXJ2aWNlIG9yIGZlYXR1cmVcIixcbiAgICB9KSxcbiAgICB1cmw6IG1ha2VTdHJpbmdTY2hlbWEoeyBcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlVSTCBvZiB0aGUgc2VydmljZSBvciBmZWF0dXJlXCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLlVybCxcbiAgICB9KSxcbiAgICBzZXJ2aWNlVHlwZTogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJDYXRlZ29yeSBvZiBzZXJ2aWNlIChEaXJlY3RvcnksIExheWVyLCBGZWF0dXJlLCBldGMpXCIsXG4gICAgfSksXG4gIH07XG5cbiAgaWYgKGRhdGEuc2VydmljZURlc2NyaXB0aW9uKSB7XG4gICAgcHJvcGVydGllcy5zZXJ2aWNlRGVzY3JpcHRpb24gPSBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkRlc2NyaXB0aW9uIG9mIHRoZSBzZXJ2aWNlXCIsXG4gICAgfSk7XG4gIH1cblxuICBpZiAoZGF0YS5jdXJyZW50VmVyc2lvbikge1xuICAgIHByb3BlcnRpZXMudmVyc2lvbiA9IG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiVmVyc2lvbiBvZiB0aGUgc2VydmljZVwiLFxuICAgIH0pO1xuICB9XG5cbiAgaWYgKGRhdGEuY2FwYWJpbGl0aWVzKSB7XG4gICAgcHJvcGVydGllcy5jYXBhYmlsaXRpZXMgPSBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkF2YWlsYWJsZSBjYXBhYmlsaXRpZXMgb2YgdGhlIHNlcnZpY2VcIixcbiAgICB9KTtcbiAgfVxuXG4gIGlmIChkYXRhLmxheWVycykge1xuICAgIHByb3BlcnRpZXMubGF5ZXJJZCA9IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiVW5pcXVlIGlkZW50aWZpZXIgZm9yIHRoZSBsYXllclwiLFxuICAgIH0pO1xuICAgIHByb3BlcnRpZXMuZ2VvbWV0cnlUeXBlID0gbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJUeXBlIG9mIGdlb21ldHJ5IHVzZWQgaW4gdGhlIGxheWVyXCIsXG4gICAgfSk7XG4gICAgcHJvcGVydGllcy5kZXNjcmlwdGlvbiA9IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiTGF5ZXIgZGVzY3JpcHRpb25cIixcbiAgICB9KTtcbiAgICBwcm9wZXJ0aWVzLmNvcHlyaWdodFRleHQgPSBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkNvcHlyaWdodCBpbmZvcm1hdGlvblwiLFxuICAgIH0pO1xuICAgIHByb3BlcnRpZXMubWluU2NhbGUgPSBtYWtlTnVtYmVyU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBcIk1pbmltdW0gc2NhbGUgZm9yIGxheWVyIHZpc2liaWxpdHlcIixcbiAgICB9KTtcbiAgICBwcm9wZXJ0aWVzLm1heFNjYWxlID0gbWFrZU51bWJlclNjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJNYXhpbXVtIHNjYWxlIGZvciBsYXllciB2aXNpYmlsaXR5XCIsXG4gICAgfSk7XG4gICAgcHJvcGVydGllcy5kZWZhdWx0VmlzaWJpbGl0eSA9IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiV2hldGhlciB0aGUgbGF5ZXIgaXMgdmlzaWJsZSBieSBkZWZhdWx0XCIsXG4gICAgfSk7XG4gIH1cblxuICBwcm9wZXJ0aWVzLm1ldGFkYXRhID0gbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgcHJvcGVydGllczoge1xuICAgICAgY3JlYXRlZDogbWFrZVN0cmluZ1NjaGVtYSh7IFxuICAgICAgICBkZXNjcmlwdGlvbjogXCJDcmVhdGlvbiBkYXRlXCIsXG4gICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgICB9KSxcbiAgICAgIG1vZGlmaWVkOiBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgICAgZGVzY3JpcHRpb246IFwiTGFzdCBtb2RpZmllZCBkYXRlXCIsXG4gICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgICB9KSxcbiAgICAgIGFjY2VzczogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICAgIGRlc2NyaXB0aW9uOiBcIkFjY2VzcyBsZXZlbFwiLFxuICAgICAgfSksXG4gICAgICBzdGF0dXM6IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgICBkZXNjcmlwdGlvbjogXCJTZXJ2aWNlIHN0YXR1c1wiLFxuICAgICAgfSksXG4gICAgfSxcbiAgICBkaXNwbGF5UHJvcGVydHk6IFwibW9kaWZpZWRcIixcbiAgfSk7XG5cbiAgaWYgKGRhdGEuZmllbGRzKSB7XG4gICAgZGF0YS5maWVsZHMuZm9yRWFjaChmaWVsZCA9PiB7XG4gICAgICBwcm9wZXJ0aWVzW2ZpZWxkLm5hbWVdID0gZ2V0RmllbGRTY2hlbWEoZmllbGQpO1xuICAgIH0pO1xuICB9XG5cbiAgaWYgKGRhdGEuc3BhdGlhbFJlZmVyZW5jZSkge1xuICAgIHByb3BlcnRpZXMuc3BhdGlhbFJlZmVyZW5jZSA9IG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICB3a2lkOiBtYWtlTnVtYmVyU2NoZW1hKHtcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJXZWxsLWtub3duIElEIG9mIHRoZSBzcGF0aWFsIHJlZmVyZW5jZSBzeXN0ZW1cIixcbiAgICAgICAgfSksXG4gICAgICAgIGxhdGVzdFdraWQ6IG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkxhdGVzdCB3ZWxsLWtub3duIElEXCIsXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICAgIGRpc3BsYXlQcm9wZXJ0eTogXCJ3a2lkXCIsXG4gICAgfSk7XG4gIH1cblxuICByZXR1cm4gbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgcHJvcGVydGllcyxcbiAgICBkaXNwbGF5UHJvcGVydHk6IFwibmFtZVwiLFxuICAgIGlkUHJvcGVydHk6IFwidXJsXCIsXG4gICAgZmVhdHVyZWRQcm9wZXJ0aWVzOiBbXG4gICAgICBcIm5hbWVcIiwgXG4gICAgICBcInR5cGVcIiwgXG4gICAgICBcInNlcnZpY2VUeXBlXCIsXG4gICAgICBcImRlc2NyaXB0aW9uXCIsXG4gICAgICBcInZlcnNpb25cIixcbiAgICAgIC4uLihkYXRhLmZpZWxkcz8ubWFwKGYgPT4gZi5uYW1lKSB8fCBbXSksXG4gICAgXSxcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGdldEZpZWxkU2NoZW1hKGZpZWxkOiBhbnkpOiBjb2RhLlNjaGVtYSB7XG4gIGNvbnN0IGJhc2VTY2hlbWEgPSB7XG4gICAgZGVzY3JpcHRpb246IGZpZWxkLmRlc2NyaXB0aW9uIHx8IGZpZWxkLmFsaWFzIHx8IGZpZWxkLm5hbWUsXG4gIH07XG5cbiAgc3dpdGNoIChmaWVsZC50eXBlKSB7XG4gICAgY2FzZSBcImVzcmlGaWVsZFR5cGVPSURcIjpcbiAgICBjYXNlIFwiZXNyaUZpZWxkVHlwZUludGVnZXJcIjpcbiAgICBjYXNlIFwiZXNyaUZpZWxkVHlwZVNtYWxsSW50ZWdlclwiOlxuICAgICAgcmV0dXJuIG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgICAuLi5iYXNlU2NoZW1hLFxuICAgICAgfSk7XG4gICAgY2FzZSBcImVzcmlGaWVsZFR5cGVEb3VibGVcIjpcbiAgICBjYXNlIFwiZXNyaUZpZWxkVHlwZVNpbmdsZVwiOlxuICAgICAgcmV0dXJuIG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgICAuLi5iYXNlU2NoZW1hLFxuICAgICAgfSk7XG4gICAgY2FzZSBcImVzcmlGaWVsZFR5cGVEYXRlXCI6XG4gICAgICByZXR1cm4gbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICAgIC4uLmJhc2VTY2hlbWEsXG4gICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgICB9KTtcbiAgICBjYXNlIFwiZXNyaUZpZWxkVHlwZVN0cmluZ1wiOlxuICAgICAgcmV0dXJuIG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgICAuLi5iYXNlU2NoZW1hLFxuICAgICAgICBjb2RhVHlwZTogZmllbGQuZG9tYWluPy5jb2RlZFZhbHVlcyA/IFxuICAgICAgICAgIGNvZGEuVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0IDogdW5kZWZpbmVkLFxuICAgICAgICBvcHRpb25zOiBmaWVsZC5kb21haW4/LmNvZGVkVmFsdWVzPy5tYXAoY3YgPT4gY3YubmFtZSksXG4gICAgICB9KTtcbiAgICBjYXNlIFwiZXNyaUZpZWxkVHlwZUdlb21ldHJ5XCI6XG4gICAgICByZXR1cm4gbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICAgIC4uLmJhc2VTY2hlbWEsXG4gICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuVXJsLFxuICAgICAgfSk7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBtYWtlU3RyaW5nU2NoZW1hKGJhc2VTY2hlbWEpO1xuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRGZWF0dXJlTGF5ZXJTY2hlbWEoXG4gIGNvbnRleHQ6IGNvZGEuRXhlY3V0aW9uQ29udGV4dCxcbiAgdXJsOiBzdHJpbmdcbik6IFByb21pc2U8Y29kYS5TY2hlbWE+IHtcbiAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICB1cmw6IGAke3VybH0/Zj1wanNvbmAsXG4gIH0pO1xuXG4gIGNvbnN0IGRhdGEgPSByZXNwb25zZS5ib2R5O1xuICBjb25zdCBwcm9wZXJ0aWVzOiBjb2RhLk9iamVjdFNjaGVtYVByb3BlcnRpZXMgPSB7XG4gICAgb2JqZWN0SWQ6IG1ha2VTdHJpbmdTY2hlbWEoe1xuICAgICAgZGVzY3JpcHRpb246IFwiVW5pcXVlIGlkZW50aWZpZXIgZm9yIHRoZSBmZWF0dXJlXCIsXG4gICAgfSksXG4gICAgbmFtZTogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJOYW1lIG9yIHRpdGxlIG9mIHRoZSBmZWF0dXJlXCIsXG4gICAgfSksXG4gICAgdHlwZTogbWFrZVN0cmluZ1NjaGVtYSh7XG4gICAgICBkZXNjcmlwdGlvbjogXCJGZWF0dXJlIHR5cGVcIixcbiAgICB9KSxcbiAgfTtcblxuICBpZiAoZGF0YS5maWVsZHMpIHtcbiAgICBkYXRhLmZpZWxkcy5mb3JFYWNoKGZpZWxkID0+IHtcbiAgICAgIHByb3BlcnRpZXNbZmllbGQubmFtZV0gPSBnZXRGaWVsZFNjaGVtYShmaWVsZCk7XG4gICAgfSk7XG4gIH1cblxuICBpZiAoZGF0YS5nZW9tZXRyeVR5cGUpIHtcbiAgICBwcm9wZXJ0aWVzW1wiZ2VvbWV0cnlcIl0gPSBtYWtlU3RyaW5nU2NoZW1hKHtcbiAgICAgIGRlc2NyaXB0aW9uOiBgR2VvbWV0cnkgZGF0YSAoJHtkYXRhLmdlb21ldHJ5VHlwZX0pYCxcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuVXJsLFxuICAgIH0pO1xuICAgIFxuICAgIGlmIChkYXRhLnNwYXRpYWxSZWZlcmVuY2UpIHtcbiAgICAgIHByb3BlcnRpZXNbXCJzcGF0aWFsUmVmZXJlbmNlXCJdID0gbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICB3a2lkOiBtYWtlTnVtYmVyU2NoZW1hKHtcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIldlbGwta25vd24gSUQgb2YgdGhlIHNwYXRpYWwgcmVmZXJlbmNlIHN5c3RlbVwiLFxuICAgICAgICAgIH0pLFxuICAgICAgICAgIGxhdGVzdFdraWQ6IG1ha2VOdW1iZXJTY2hlbWEoe1xuICAgICAgICAgICAgZGVzY3JpcHRpb246IFwiTGF0ZXN0IHdlbGwta25vd24gSURcIixcbiAgICAgICAgICB9KSxcbiAgICAgICAgfSxcbiAgICAgICAgZGlzcGxheVByb3BlcnR5OiBcIndraWRcIixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBtYWtlT2JqZWN0U2NoZW1hKHtcbiAgICBwcm9wZXJ0aWVzLFxuICAgIGRpc3BsYXlQcm9wZXJ0eTogZGF0YS5kaXNwbGF5RmllbGQgfHwgXCJuYW1lXCIsXG4gICAgaWRQcm9wZXJ0eTogZGF0YS5vYmplY3RJZEZpZWxkTmFtZSB8fCBcIk9CSkVDVElEXCIsXG4gICAgZmVhdHVyZWRQcm9wZXJ0aWVzOiBbXG4gICAgICBkYXRhLm9iamVjdElkRmllbGROYW1lIHx8IFwiT0JKRUNUSURcIixcbiAgICAgIGRhdGEuZGlzcGxheUZpZWxkIHx8IFwibmFtZVwiLFxuICAgICAgXCJ0eXBlXCIsXG4gICAgICAuLi4oZGF0YS5maWVsZHM/LmZpbHRlcihmID0+IGYudHlwZSAhPT0gXCJlc3JpRmllbGRUeXBlT0lEXCIpXG4gICAgICAgICAgICAgICAgICAgICAuc2xpY2UoMCwgNSlcbiAgICAgICAgICAgICAgICAgICAgIC5tYXAoZiA9PiBmLm5hbWUpIHx8IFtdKSxcbiAgICBdLFxuICB9KTtcbn0gIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBLDBEQUFBQSxVQUFBQyxTQUFBO0FBQUE7QUFrRUEsUUFBSUMsbUJBQWtCLGdDQUFTLE1BQU07QUFDcEMsVUFBSSxRQUFRLFFBQVc7QUFDdEIsZ0JBQU8sb0JBQUksS0FBSyxHQUFFLFFBQVE7QUFBQSxNQUMzQjtBQUdBLFdBQUssSUFBSTtBQUNULFdBQUssSUFBSTtBQUNULFdBQUssV0FBVztBQUNoQixXQUFLLGFBQWE7QUFDbEIsV0FBSyxhQUFhO0FBRWxCLFdBQUssS0FBSyxJQUFJLE1BQU0sS0FBSyxDQUFDO0FBQzFCLFdBQUssTUFBSSxLQUFLLElBQUU7QUFFaEIsVUFBSSxLQUFLLGVBQWUsT0FBTztBQUM5QixhQUFLLGNBQWMsTUFBTSxLQUFLLE1BQU07QUFBQSxNQUNyQyxPQUNLO0FBQ0osYUFBSyxVQUFVLElBQUk7QUFBQSxNQUNwQjtBQUFBLElBQ0QsR0FyQnNCO0FBeUJ0QixJQUFBQSxpQkFBZ0IsVUFBVSxZQUFZLFNBQVMsR0FBRztBQUNqRCxXQUFLLEdBQUcsQ0FBQyxJQUFJLE1BQU07QUFDbkIsV0FBSyxLQUFLLE1BQUksR0FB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QUEsVUFFakM7QUFBQSxRQUNGO0FBQ0EsY0FBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGOzs7QUxuUE8sSUFBTSxPQUFZLGNBQVE7QUFFakMsS0FBSyxpQkFBaUIsWUFBWTtBQUVsQyxLQUFLLHNCQUFzQixjQUFjO0FBRXpDLEtBQUssb0JBQW9CLGlDQUFpQztBQUMxRCxLQUFLLGFBQWEsOEJBQThCO0FBQ2hELEtBQUssV0FBVyxVQUFpQjsiLAogICJuYW1lcyI6IFsiZXhwb3J0cyIsICJtb2R1bGUiLCAiTWVyc2VubmVUd2lzdGVyIiwgImV4cG9ydHMiLCAiUGFja0NhdGVnb3J5IiwgIkF1dGhlbnRpY2F0aW9uVHlwZSIsICJQb3N0U2V0dXBUeXBlIiwgIlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uIiwgIlJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyIsICJGZWF0dXJlU2V0IiwgIlF1b3RhTGltaXRUeXBlIiwgIlN5bmNJbnRlcnZhbCIsICJIdHRwU3RhdHVzQ29kZSIsICJleHBvcnRzIiwgIlR5cGUiLCAiUGFyYW1ldGVyVHlwZSIsICJDb25uZWN0aW9uUmVxdWlyZW1lbnQiLCAiTmV0d29ya0Nvbm5lY3Rpb24iLCAiUGVybWlzc2lvblN5bmNNb2RlIiwgIkludm9jYXRpb25FcnJvclR5cGUiLCAiSW52b2NhdGlvblNvdXJjZSIsICJQcmVjYW5uZWREYXRlUmFuZ2UiLCAiUHJlY2FubmVkRGF0ZSIsICJPcHRpb25zVHlwZSIsICJUYWJsZVJvbGUiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJWYWx1ZVR5cGUiLCAiVmFsdWVIaW50VHlwZSIsICJDdXJyZW5jeUZvcm1hdCIsICJTY2FsZUljb25TZXQiLCAiRW1haWxEaXNwbGF5VHlwZSIsICJMaW5rRGlzcGxheVR5cGUiLCAiSW1hZ2VPdXRsaW5lIiwgIkltYWdlQ29ybmVyU3R5bGUiLCAiSW1hZ2VTaGFwZVN0eWxlIiwgIkR1cmF0aW9uVW5pdCIsICJJbmRleGluZ1N0cmF0ZWd5IiwgIlByaW5jaXBhbFR5cGUiLCAiUGVybWlzc2lvblR5cGUiLCAiQXR0cmlidXRpb25Ob2RlVHlwZSIsICJtYWtlT2JqZWN0U2NoZW1hIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNsb25lIiwgInBhcmVudCIsICJkZXB0aCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJjb25jYXR0eSIsICJzbGljeSIsICJFbXB0eSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJ1bmRlZmluZWQiLCAiZG9FdmFsIiwgInN0cmluZ1RvUGF0aCIsICJnZXRCYXNlSW50cmluc2ljIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImhhc1Byb3BlcnR5RGVzY3JpcHRvcnMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiY29tcGFjdFF1ZXVlIiwgImFycmF5VG9PYmplY3QiLCAibWVyZ2UiLCAiZW5jb2RlIiwgImNvbXBhY3QiLCAiaXNSZWdFeHAiLCAiaXNCdWZmZXIiLCAiY29tYmluZSIsICJtYXliZU1hcCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJpc05vbk51bGxpc2hQcmltaXRpdmUiLCAic3RyaW5naWZ5IiwgInZhbHVlIiwgIm5vcm1hbGl6ZVN0cmluZ2lmeU9wdGlvbnMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAibm9ybWFsaXplUGFyc2VPcHRpb25zIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJ3aXRoUXVlcnlQYXJhbXMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIlVzZXJWaXNpYmxlRXJyb3IiLCAibWFrZVBhcmFtZXRlciIsICJVcGRhdGVPdXRjb21lIiwgIm1ha2VGb3JtdWxhIiwgImF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMiLCAiZXhwb3J0cyIsICJuZXdQYWNrIiwgImF1dGhlbnRpY2F0aW9uIiwgInJlcXVpcmVfc2NoZW1hIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJTdmdDb25zdGFudHMiLCAiZXhwb3J0cyIsICJjb2RhIiwgImNvZGEiLCAiY29kYSIsICJjb2RhIiwgIm1ha2VPYmplY3RTY2hlbWEiLCAibWFrZU9iamVjdFNjaGVtYSIsICJyZXN1bHRzIiwgImFsbFNlcnZpY2VzIiwgImNvZGEiLCAiY29kYSIsICJtYWtlT2JqZWN0U2NoZW1hIiwgImNvbnNvbGUiXQp9Cg==
