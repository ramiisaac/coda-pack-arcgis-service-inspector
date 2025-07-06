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
    var AuthenticationType;
    (function(AuthenticationType2) {
      AuthenticationType2["None"] = "None";
      AuthenticationType2["HeaderBearerToken"] = "HeaderBearerToken";
      AuthenticationType2["CustomHeaderToken"] = "CustomHeaderToken";
      AuthenticationType2["MultiHeaderToken"] = "MultiHeaderToken";
      AuthenticationType2["QueryParamToken"] = "QueryParamToken";
      AuthenticationType2["MultiQueryParamToken"] = "MultiQueryParamToken";
      AuthenticationType2["OAuth2"] = "OAuth2";
      AuthenticationType2["OAuth2ClientCredentials"] = "OAuth2ClientCredentials";
      AuthenticationType2["WebBasic"] = "WebBasic";
      AuthenticationType2["Custom"] = "Custom";
      AuthenticationType2["AWSAccessKey"] = "AWSAccessKey";
      AuthenticationType2["AWSAssumeRole"] = "AWSAssumeRole";
      AuthenticationType2["CodaApiHeaderBearerToken"] = "CodaApiHeaderBearerToken";
      AuthenticationType2["GoogleDomainWideDelegation"] = "GoogleDomainWideDelegation";
      AuthenticationType2["GoogleServiceAccount"] = "GoogleServiceAccount";
      AuthenticationType2["Various"] = "Various";
    })(AuthenticationType || (exports2.AuthenticationType = AuthenticationType = {}));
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
    var ParameterType6;
    (function(ParameterType7) {
      ParameterType7["String"] = "string";
      ParameterType7["Number"] = "number";
      ParameterType7["Boolean"] = "boolean";
      ParameterType7["Date"] = "date";
      ParameterType7["Html"] = "html";
      ParameterType7["Image"] = "image";
      ParameterType7["File"] = "file";
      ParameterType7["Markdown"] = "markdown";
      ParameterType7["StringArray"] = "stringArray";
      ParameterType7["SparseStringArray"] = "sparseStringArray";
      ParameterType7["NumberArray"] = "numberArray";
      ParameterType7["SparseNumberArray"] = "sparseNumberArray";
      ParameterType7["BooleanArray"] = "booleanArray";
      ParameterType7["SparseBooleanArray"] = "sparseBooleanArray";
      ParameterType7["DateArray"] = "dateArray";
      ParameterType7["SparseDateArray"] = "sparseDateArray";
      ParameterType7["HtmlArray"] = "htmlArray`";
      ParameterType7["SparseHtmlArray"] = "sparseHtmlArray";
      ParameterType7["ImageArray"] = "imageArray";
      ParameterType7["SparseImageArray"] = "sparseImageArray";
      ParameterType7["FileArray"] = "fileArray";
      ParameterType7["SparseFileArray"] = "sparseFileArray";
      ParameterType7["MarkdownArray"] = "markdownArray`";
      ParameterType7["SparseMarkdownArray"] = "sparseMarkdownArray";
    })(ParameterType6 || (exports2.ParameterType = ParameterType6 = {}));
    exports2.ParameterTypeInputMap = {
      [ParameterType6.String]: Type.string,
      [ParameterType6.Number]: Type.number,
      [ParameterType6.Boolean]: Type.boolean,
      [ParameterType6.Date]: Type.date,
      [ParameterType6.Html]: Type.html,
      [ParameterType6.Image]: Type.image,
      [ParameterType6.File]: Type.file,
      [ParameterType6.Markdown]: Type.markdown,
      [ParameterType6.StringArray]: { type: "array", items: Type.string },
      [ParameterType6.NumberArray]: { type: "array", items: Type.number },
      [ParameterType6.BooleanArray]: { type: "array", items: Type.boolean },
      [ParameterType6.DateArray]: { type: "array", items: Type.date },
      [ParameterType6.HtmlArray]: { type: "array", items: Type.html },
      [ParameterType6.ImageArray]: { type: "array", items: Type.image },
      [ParameterType6.FileArray]: { type: "array", items: Type.file },
      [ParameterType6.MarkdownArray]: { type: "array", items: Type.markdown },
      [ParameterType6.SparseStringArray]: { type: "array", items: Type.string, allowEmpty: true },
      [ParameterType6.SparseNumberArray]: { type: "array", items: Type.number, allowEmpty: true },
      [ParameterType6.SparseBooleanArray]: { type: "array", items: Type.boolean, allowEmpty: true },
      [ParameterType6.SparseDateArray]: { type: "array", items: Type.date, allowEmpty: true },
      [ParameterType6.SparseHtmlArray]: { type: "array", items: Type.html, allowEmpty: true },
      [ParameterType6.SparseImageArray]: { type: "array", items: Type.image, allowEmpty: true },
      [ParameterType6.SparseFileArray]: { type: "array", items: Type.file, allowEmpty: true },
      [ParameterType6.SparseMarkdownArray]: { type: "array", items: Type.markdown, allowEmpty: true }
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
    var ValueType13;
    (function(ValueType14) {
      ValueType14["Boolean"] = "boolean";
      ValueType14["Number"] = "number";
      ValueType14["String"] = "string";
      ValueType14["Array"] = "array";
      ValueType14["Object"] = "object";
    })(ValueType13 || (exports2.ValueType = ValueType13 = {}));
    var ValueHintType8;
    (function(ValueHintType9) {
      ValueHintType9["Date"] = "date";
      ValueHintType9["Time"] = "time";
      ValueHintType9["DateTime"] = "datetime";
      ValueHintType9["Duration"] = "duration";
      ValueHintType9["Email"] = "email";
      ValueHintType9["Person"] = "person";
      ValueHintType9["Percent"] = "percent";
      ValueHintType9["Currency"] = "currency";
      ValueHintType9["ImageReference"] = "image";
      ValueHintType9["ImageAttachment"] = "imageAttachment";
      ValueHintType9["Url"] = "url";
      ValueHintType9["Markdown"] = "markdown";
      ValueHintType9["Html"] = "html";
      ValueHintType9["Embed"] = "embed";
      ValueHintType9["Reference"] = "reference";
      ValueHintType9["Attachment"] = "attachment";
      ValueHintType9["Slider"] = "slider";
      ValueHintType9["Scale"] = "scale";
      ValueHintType9["ProgressBar"] = "progressBar";
      ValueHintType9["Toggle"] = "toggle";
      ValueHintType9["CodaInternalRichText"] = "codaInternalRichText";
      ValueHintType9["SelectList"] = "selectList";
    })(ValueHintType8 || (exports2.ValueHintType = ValueHintType8 = {}));
    exports2.StringHintValueTypes = [
      ValueHintType8.Attachment,
      ValueHintType8.Date,
      ValueHintType8.Time,
      ValueHintType8.DateTime,
      ValueHintType8.Duration,
      ValueHintType8.Email,
      ValueHintType8.Embed,
      ValueHintType8.Html,
      ValueHintType8.ImageReference,
      ValueHintType8.ImageAttachment,
      ValueHintType8.Markdown,
      ValueHintType8.Url,
      ValueHintType8.CodaInternalRichText,
      ValueHintType8.SelectList
    ];
    exports2.NumberHintValueTypes = [
      ValueHintType8.Date,
      ValueHintType8.Time,
      ValueHintType8.DateTime,
      ValueHintType8.Duration,
      ValueHintType8.Percent,
      ValueHintType8.Currency,
      ValueHintType8.Slider,
      ValueHintType8.ProgressBar,
      ValueHintType8.Scale
    ];
    exports2.BooleanHintValueTypes = [ValueHintType8.Toggle];
    exports2.ObjectHintValueTypes = [ValueHintType8.Person, ValueHintType8.Reference, ValueHintType8.SelectList];
    exports2.AutocompleteHintValueTypes = [ValueHintType8.SelectList, ValueHintType8.Reference];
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
      ValueHintType8.Attachment,
      ValueHintType8.Html,
      ValueHintType8.Markdown,
      ValueHintType8.Url,
      ValueHintType8.Email,
      ValueHintType8.CodaInternalRichText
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
      return Boolean(val && val.type === ValueType13.Object);
    }
    __name(isObject, "isObject");
    exports2.isObject = isObject;
    function isArray(val) {
      return Boolean(val && val.type === ValueType13.Array);
    }
    __name(isArray, "isArray");
    exports2.isArray = isArray;
    function unwrappedSchemaSupportsOptions(schema) {
      return Boolean(schema === null || schema === void 0 ? void 0 : schema.codaType) && [ValueHintType8.SelectList, ValueHintType8.Reference].includes(schema.codaType);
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
        return { type: ValueType13.Array, items: generateSchema(obj[0]) };
      }
      if (typeof obj === "object") {
        const properties = {};
        if (obj === null) {
          return { type: ValueType13.String };
        }
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            properties[key] = generateSchema(obj[key]);
          }
        }
        return { type: ValueType13.Object, properties };
      } else if (typeof obj === "string") {
        return { type: ValueType13.String };
      } else if (typeof obj === "boolean") {
        return { type: ValueType13.Boolean };
      } else if (typeof obj === "number") {
        return { type: ValueType13.Number };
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
    function makeObjectSchema8(schemaDef) {
      const schema = { ...schemaDef, type: ValueType13.Object };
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
    __name(makeObjectSchema8, "makeObjectSchema");
    exports2.makeObjectSchema = makeObjectSchema8;
    function validateObjectSchema(schema) {
      if (schema.codaType === ValueHintType8.Reference) {
        const { id, identity, primary } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkRequiredFieldInObjectSchema(identity, "identity", schema.codaType);
        checkRequiredFieldInObjectSchema(primary, "displayProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(primary), schema, "displayProperty");
      }
      if (schema.codaType === ValueHintType8.Person) {
        const { id } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
      }
      for (const [_propertyKey, propertySchema] of Object.entries(schema.properties)) {
        if (propertySchema.type === ValueType13.Object) {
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
          type: ValueType13.Array,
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
        type: ValueType13.Object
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
        codaType: ValueHintType8.Reference,
        displayProperty: primary,
        identity: identity || { name: (0, ensure_2.ensureExists)(identityName) },
        idProperty: id,
        mutable,
        options,
        properties: referenceProperties,
        type,
        requireForUpdates
      };
      return makeObjectSchema8(referenceSchema);
    }
    __name(makeReferenceSchemaFromObjectSchema, "makeReferenceSchemaFromObjectSchema");
    exports2.makeReferenceSchemaFromObjectSchema = makeReferenceSchemaFromObjectSchema;
    function withIdentity(schema, identityName) {
      return makeObjectSchema8({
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
    var hasProtoAccessor;
    try {
      hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */
      [].__proto__ === Array.prototype;
    } catch (e) {
      if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") {
        throw e;
      }
    }
    var desc = !!hasProtoAccessor && gOPD && gOPD(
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

// node_modules/call-bound/index.js
var require_call_bound = __commonJS({
  "node_modules/call-bound/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBindBasic = require_call_bind_apply_helpers();
    var $indexOf = callBindBasic([GetIntrinsic("%String.prototype.indexOf%")]);
    module2.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = (
        /** @type {Parameters<typeof callBindBasic>[0][0]} */
        GetIntrinsic(name, !!allowMissing)
      );
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBindBasic([intrinsic]);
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
    function withQueryParams8(url, params) {
      if (!params) {
        return url;
      }
      const parsedUrl = (0, url_parse_1.default)(url);
      const updatedParams = Object.assign({}, qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true }), params);
      parsedUrl.set("query", qs_1.default.stringify(JSON.parse(JSON.stringify(updatedParams)), { addQueryPrefix: true }));
      return parsedUrl.toString();
    }
    __name(withQueryParams8, "withQueryParams");
    exports2.withQueryParams = withQueryParams8;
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
    var UserVisibleError8 = _UserVisibleError;
    exports2.UserVisibleError = UserVisibleError8;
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
    function makeParameter6(paramDefinition) {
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
    __name(makeParameter6, "makeParameter");
    exports2.makeParameter = makeParameter6;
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
      return new UserVisibleError8(msg);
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
    function makeFormula3(fullDefinition) {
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
    __name(makeFormula3, "makeFormula");
    exports2.makeFormula = makeFormula3;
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
          makeParameter6({
            type: api_types_3.ParameterType.String,
            name: "search",
            description: "Metadata to search for.",
            optional: true
          }),
          makeParameter6({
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
      const formula = makeFormula3(formulaDefn);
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
    async function autocompleteSearchObjects4(search, objs, displayKey, valueKey) {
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
    __name(autocompleteSearchObjects4, "autocompleteSearchObjects");
    exports2.autocompleteSearchObjects = autocompleteSearchObjects4;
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
      _wrapAuthenticationFunctions(authentication) {
        const { getConnectionName: getConnectionNameDef, getConnectionUserId: getConnectionUserIdDef, postSetup: postSetupDef, ...rest } = authentication;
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
        const { defaultConnectionRequirement = api_types_1.ConnectionRequirement.Required, ...authentication } = authDef;
        if (authentication.type === types_1.AuthenticationType.None || authentication.type === types_1.AuthenticationType.Various) {
          this.defaultAuthentication = authentication;
        } else {
          this.defaultAuthentication = this._wrapAuthenticationFunctions(authentication);
        }
        if (authentication.type !== types_1.AuthenticationType.None) {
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
var coda12 = __toESM(require_dist());

// src/cards/ParcelCard.ts
init_crypto_shim();
var coda2 = __toESM(require_dist());

// src/helpers.ts
init_crypto_shim();
var coda = __toESM(require_dist());
function handleArcGISError(error) {
  if (error.response?.body?.error) {
    const arcgisError = error.response.body.error;
    throw new coda.UserVisibleError(
      `ArcGIS Error ${arcgisError.code}: ${arcgisError.message}`
    );
  }
  throw new coda.UserVisibleError(`Error: ${error.message}`);
}
__name(handleArcGISError, "handleArcGISError");
function buildQueryParams(params) {
  const queryParams = {
    f: "json"
  };
  for (const [key, value] of Object.entries(params)) {
    if (value != null) {
      if (Array.isArray(value)) {
        queryParams[key] = value.join(",");
      } else if (typeof value === "object") {
        queryParams[key] = JSON.stringify(value);
      } else {
        queryParams[key] = String(value);
      }
    }
  }
  return queryParams;
}
__name(buildQueryParams, "buildQueryParams");
function validateArcGISUrl(url) {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("arcgis.com")) {
      throw new coda.UserVisibleError("URL must be from arcgis.com domain");
    }
    return url;
  } catch (error) {
    throw new coda.UserVisibleError("Invalid URL format");
  }
}
__name(validateArcGISUrl, "validateArcGISUrl");

// src/cards/ParcelCard.ts
async function getProviders(context, search) {
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: "https://www.arcgis.com/sharing/rest/portals/self",
      cacheTtlSecs: 300
    });
    const orgId = response.body.id;
    const providers = response.body.services.filter((service) => service.type === "FeatureServer").map((service) => ({
      name: service.name,
      url: service.url
    }));
    if (search) {
      return providers.filter(
        (provider) => provider.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return providers;
  } catch (error) {
    console.error("Error fetching providers:", error);
    return [];
  }
}
__name(getProviders, "getProviders");
var ParcelCardSchema = coda2.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda2.ValueType.String,
      description: "The unique identifier for the parcel"
    },
    apn: {
      type: coda2.ValueType.String,
      description: "The Assessor's Parcel Number"
    },
    address: {
      type: coda2.ValueType.String,
      description: "The street address of the parcel"
    },
    owner: {
      type: coda2.ValueType.String,
      description: "The name of the parcel owner"
    },
    landValue: {
      type: coda2.ValueType.Number,
      description: "The assessed value of the land",
      codaType: coda2.ValueHintType.Currency
    },
    improvementValue: {
      type: coda2.ValueType.Number,
      description: "The assessed value of the improvements on the land",
      codaType: coda2.ValueHintType.Currency
    },
    totalValue: {
      type: coda2.ValueType.Number,
      description: "The total assessed value of the parcel",
      codaType: coda2.ValueHintType.Currency
    },
    landUse: {
      type: coda2.ValueType.String,
      description: "The land use designation of the parcel"
    },
    zoning: {
      type: coda2.ValueType.String,
      description: "The zoning designation of the parcel"
    },
    acres: {
      type: coda2.ValueType.Number,
      description: "The size of the parcel in acres"
    },
    lastSaleDate: {
      type: coda2.ValueType.String,
      description: "The date of the last sale of the parcel",
      codaType: coda2.ValueHintType.Date
    },
    lastSalePrice: {
      type: coda2.ValueType.Number,
      description: "The price of the last sale of the parcel",
      codaType: coda2.ValueHintType.Currency
    },
    taxInfo: {
      type: coda2.ValueType.Object,
      description: "Tax information for the parcel",
      properties: {
        year: {
          type: coda2.ValueType.Number,
          description: "The tax year"
        },
        amount: {
          type: coda2.ValueType.Number,
          description: "The tax amount",
          codaType: coda2.ValueHintType.Currency
        }
      }
    },
    buildingInfo: {
      type: coda2.ValueType.Object,
      description: "Building information for the parcel",
      properties: {
        yearBuilt: {
          type: coda2.ValueType.Number,
          description: "The year the building was built"
        },
        squareFeet: {
          type: coda2.ValueType.Number,
          description: "The square footage of the building"
        },
        bedrooms: {
          type: coda2.ValueType.Number,
          description: "The number of bedrooms in the building"
        },
        bathrooms: {
          type: coda2.ValueType.Number,
          description: "The number of bathrooms in the building"
        },
        stories: {
          type: coda2.ValueType.Number,
          description: "The number of stories in the building"
        },
        condition: {
          type: coda2.ValueType.String,
          description: "The condition of the building"
        },
        improvements: {
          type: coda2.ValueType.Array,
          items: {
            type: coda2.ValueType.String
          },
          description: "A list of improvements made to the building"
        }
      }
    },
    geometry: {
      type: coda2.ValueType.Object,
      description: "The geometry of the parcel",
      properties: {
        type: {
          type: coda2.ValueType.String,
          description: "The type of geometry (e.g., Polygon)"
        },
        coordinates: {
          type: coda2.ValueType.Array,
          items: {
            type: coda2.ValueType.Array,
            items: {
              type: coda2.ValueType.Array,
              items: {
                type: coda2.ValueType.Number
              }
            }
          },
          description: "The coordinates of the geometry"
        }
      }
    },
    metadata: {
      type: coda2.ValueType.Object,
      description: "Metadata about the parcel data",
      properties: {
        lastUpdated: {
          type: coda2.ValueType.String,
          description: "The date the parcel data was last updated",
          codaType: coda2.ValueHintType.DateTime
        },
        dataSource: {
          type: coda2.ValueType.String,
          description: "The source of the parcel data"
        },
        accuracy: {
          type: coda2.ValueType.String,
          description: "The accuracy of the parcel data"
        }
      }
    }
  },
  displayProperty: "address",
  idProperty: "parcelId",
  featuredProperties: [
    "apn",
    "owner",
    "landValue",
    "improvementValue",
    "totalValue"
  ]
});
var ParcelCard = {
  name: "ParcelCard",
  description: "Get comprehensive information about a parcel",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "parcelId",
      description: "The unique identifier for the parcel"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL",
      autocomplete: async function(context, search) {
        const providers = await getProviders(context, search);
        return coda2.autocompleteSearchObjects(search, providers, "name", "url");
      }
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.Boolean,
      name: "includeGeometry",
      description: "Whether to include geometry information",
      optional: true
    })
  ],
  resultType: coda2.ValueType.Object,
  schema: ParcelCardSchema,
  execute: async function([parcelId, provider, includeGeometry], context) {
    try {
      const validatedUrl = validateArcGISUrl(provider);
      const queryParams = buildQueryParams({
        where: `ParcelID = '${parcelId}'`,
        outFields: "*",
        returnGeometry: includeGeometry,
        f: "json"
      });
      const response = await context.fetcher.fetch({
        method: "GET",
        url: coda2.withQueryParams(`${validatedUrl}/query`, queryParams)
      });
      if (!response.body.features || response.body.features.length === 0) {
        throw new coda2.UserVisibleError(
          `No parcel found with ParcelID: ${parcelId}`
        );
      }
      const feature = response.body.features[0];
      const attrs = feature.attributes;
      return {
        parcelId: attrs.ParcelID || "",
        apn: attrs.APN || "",
        address: attrs.Address || "",
        owner: attrs.Owner || attrs.OwnerName || "",
        landUse: attrs.LandUse || attrs.UseCode || "",
        zoning: attrs.Zoning || attrs.ZoneCode || "",
        acres: attrs.Acres || attrs.LotSize || 0,
        landValue: attrs.LandValue || 0,
        improvementValue: attrs.ImprovementValue || 0,
        totalValue: attrs.TotalValue || 0,
        lastSaleDate: attrs.SaleDate || "",
        lastSalePrice: attrs.SalePrice || 0,
        taxInfo: {
          year: attrs.TaxYear || 0,
          amount: attrs.TaxAmount || 0
        },
        buildingInfo: {
          yearBuilt: attrs.YearBuilt || 0,
          squareFeet: attrs.SquareFeet || 0,
          bedrooms: attrs.Bedrooms || 0,
          bathrooms: attrs.Bathrooms || 0,
          stories: attrs.Stories || 0,
          condition: attrs.Condition || "",
          improvements: []
        },
        metadata: {
          lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
          dataSource: provider.split("/").slice(-2, -1)[0] || "",
          accuracy: ""
        },
        geometry: includeGeometry ? {
          type: feature.geometry.type || "Polygon",
          coordinates: feature.geometry.coordinates || []
        } : null
      };
    } catch (error) {
      return handleArcGISError(error);
    }
  }
};

// src/cards/ParcelTaxHistoryCard.ts
init_crypto_shim();
var coda4 = __toESM(require_dist());

// src/schemas/ParcelTaxHistorySchema.ts
init_crypto_shim();
var coda3 = __toESM(require_dist());
var TaxPaymentSchema = coda3.makeObjectSchema({
  properties: {
    date: {
      type: coda3.ValueType.String,
      description: "Payment date",
      codaType: coda3.ValueHintType.DateTime
    },
    amount: {
      type: coda3.ValueType.Number,
      description: "Payment amount",
      codaType: coda3.ValueHintType.Currency
    },
    method: {
      type: coda3.ValueType.String,
      description: "Payment Method",
      codaType: coda3.ValueHintType.SelectList,
      options: ["Cash", "Check", "Credit Card", "Online", "Other"]
    },
    status: {
      type: coda3.ValueType.String,
      description: "Payment Status",
      codaType: coda3.ValueHintType.SelectList,
      options: ["Paid", "Pending", "Cancelled", "Refunded"]
    }
  },
  displayProperty: "date"
});
var TaxYearSchema = coda3.makeObjectSchema({
  properties: {
    year: {
      type: coda3.ValueType.Number,
      description: "Tax year"
    },
    assessedValue: {
      type: coda3.ValueType.Number,
      description: "Total assessed value",
      codaType: coda3.ValueHintType.Currency
    },
    taxableValue: {
      type: coda3.ValueType.Number,
      description: "Taxable value after exemptions",
      codaType: coda3.ValueHintType.Currency
    },
    millageRate: {
      type: coda3.ValueType.Number,
      description: "Millage rate"
    },
    totalTax: {
      type: coda3.ValueType.Number,
      description: "Total tax amount",
      codaType: coda3.ValueHintType.Currency
    },
    payments: {
      type: coda3.ValueType.Array,
      items: TaxPaymentSchema,
      description: "Tax payments made"
    },
    dueDate: {
      type: coda3.ValueType.String,
      description: "Tax due date",
      codaType: coda3.ValueHintType.Date
    },
    status: {
      type: coda3.ValueType.String,
      description: "Payment Status",
      codaType: coda3.ValueHintType.SelectList,
      options: ["Paid", "Due", "Overdue", "Delinquent"]
    },
    balance: {
      type: coda3.ValueType.Number,
      description: "Remaining balance",
      codaType: coda3.ValueHintType.Currency
    }
  },
  displayProperty: "year"
});
var ParcelTaxHistorySchema = coda3.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda3.ValueType.String,
      description: "Parcel identifier"
    },
    taxYears: {
      type: coda3.ValueType.Array,
      items: TaxYearSchema,
      description: "Tax history by year"
    },
    summary: {
      type: coda3.ValueType.Object,
      properties: {
        totalPaid: {
          type: coda3.ValueType.Number,
          description: "Total amount paid across all years",
          codaType: coda3.ValueHintType.Currency
        },
        averageAnnualTax: {
          type: coda3.ValueType.Number,
          description: "Average annual tax amount",
          codaType: coda3.ValueHintType.Currency
        },
        currentBalance: {
          type: coda3.ValueType.Number,
          description: "Current outstanding balance",
          codaType: coda3.ValueHintType.Currency
        },
        lastPaymentDate: {
          type: coda3.ValueType.String,
          description: "Date of last payment",
          codaType: coda3.ValueHintType.DateTime
        },
        lastPaymentAmount: {
          type: coda3.ValueType.Number,
          description: "Amount of last payment",
          codaType: coda3.ValueHintType.Currency
        }
      }
    },
    metadata: {
      type: coda3.ValueType.Object,
      properties: {
        lastUpdated: {
          type: coda3.ValueType.String,
          description: "Last data update timestamp",
          codaType: coda3.ValueHintType.DateTime
        },
        source: {
          type: coda3.ValueType.String,
          description: "Data source"
        },
        description: {
          type: coda3.ValueType.String,
          description: "Description of the tax history"
        }
      }
    }
  },
  displayProperty: "parcelId",
  titleProperty: "parcelId",
  subtitleProperties: ["summary.totalPaid", "summary.currentBalance"],
  snippetProperty: "metadata.description",
  featuredProperties: ["parcelId", "summary.totalPaid", "summary.currentBalance"],
  idProperty: "parcelId"
});

// src/cards/ParcelTaxHistoryCard.ts
var ParcelTaxHistoryCard = coda4.makeFormula({
  name: "ParcelTaxHistory",
  description: "Get detailed tax history for a parcel",
  parameters: [
    coda4.makeParameter({
      type: coda4.ParameterType.String,
      name: "parcelId",
      description: "The unique identifier for the parcel"
    }),
    coda4.makeParameter({
      type: coda4.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL"
    }),
    coda4.makeParameter({
      type: coda4.ParameterType.Number,
      name: "years",
      description: "Number of years of history to retrieve",
      optional: true,
      suggestedValue: 5
    })
  ],
  resultType: coda4.ValueType.Object,
  schema: ParcelTaxHistorySchema,
  execute: async function([parcelId, provider, years = 5], context) {
    return {
      parcelId,
      taxYears: [],
      summary: {},
      metadata: {}
    };
  }
});

// src/cards/SalesHistoryCard.ts
init_crypto_shim();
var coda6 = __toESM(require_dist());

// src/schemas/SalesHistorySchema.ts
init_crypto_shim();
var coda5 = __toESM(require_dist());
var SaleTransactionSchema = coda5.makeObjectSchema({
  properties: {
    date: {
      type: coda5.ValueType.String,
      description: "Sale date",
      codaType: coda5.ValueHintType.DateTime
    },
    price: {
      type: coda5.ValueType.Number,
      description: "Sale price",
      codaType: coda5.ValueHintType.Currency
    },
    type: {
      type: coda5.ValueType.String,
      description: "Type of sale",
      codaType: coda5.ValueHintType.SelectList,
      options: ["Standard", "Foreclosure", "Short Sale", "Tax Sale", "Other"]
    },
    buyer: {
      type: coda5.ValueType.String,
      description: "Name of buyer"
    },
    seller: {
      type: coda5.ValueType.String,
      description: "Name of seller"
    },
    deedType: {
      type: coda5.ValueType.String,
      description: "Type of deed"
    },
    deedNumber: {
      type: coda5.ValueType.String,
      description: "Deed reference number"
    },
    instrument: {
      type: coda5.ValueType.String,
      description: "Legal instrument used"
    },
    verified: {
      type: coda5.ValueType.Boolean,
      description: "Whether the sale is verified"
    },
    remarks: {
      type: coda5.ValueType.String,
      description: "Additional remarks about the sale"
    }
  },
  displayProperty: "date",
  featuredProperties: ["date", "price", "type"]
});
var MarketValueSchema = coda5.makeObjectSchema({
  properties: {
    year: {
      type: coda5.ValueType.Number,
      description: "Assessment year"
    },
    marketValue: {
      type: coda5.ValueType.Number,
      description: "Market value",
      codaType: coda5.ValueHintType.Currency
    },
    assessedValue: {
      type: coda5.ValueType.Number,
      description: "Assessed value",
      codaType: coda5.ValueHintType.Currency
    },
    changePercent: {
      type: coda5.ValueType.Number,
      description: "Percentage change from previous year",
      codaType: coda5.ValueHintType.Percent
    }
  },
  displayProperty: "year"
});
var SalesHistorySchema = coda5.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda5.ValueType.String,
      description: "Parcel identifier"
    },
    salesHistory: {
      type: coda5.ValueType.Array,
      items: SaleTransactionSchema,
      description: "History of sales transactions"
    },
    marketValueHistory: {
      type: coda5.ValueType.Array,
      items: MarketValueSchema,
      description: "History of market values"
    },
    summary: {
      type: coda5.ValueType.Object,
      properties: {
        lastSaleDate: {
          type: coda5.ValueType.String,
          description: "Date of most recent sale",
          codaType: coda5.ValueHintType.DateTime
        },
        lastSalePrice: {
          type: coda5.ValueType.Number,
          description: "Price of most recent sale",
          codaType: coda5.ValueHintType.Currency
        },
        averageSalePrice: {
          type: coda5.ValueType.Number,
          description: "Average sale price",
          codaType: coda5.ValueHintType.Currency
        },
        totalTransactions: {
          type: coda5.ValueType.Number,
          description: "Total number of sales transactions"
        },
        currentMarketValue: {
          type: coda5.ValueType.Number,
          description: "Current market value",
          codaType: coda5.ValueHintType.Currency
        },
        valueChangeLastYear: {
          type: coda5.ValueType.Number,
          description: "Value change from previous year",
          codaType: coda5.ValueHintType.Percent
        }
      }
    },
    metadata: {
      type: coda5.ValueType.Object,
      properties: {
        lastUpdated: {
          type: coda5.ValueType.String,
          description: "Last data update timestamp",
          codaType: coda5.ValueHintType.DateTime
        },
        source: {
          type: coda5.ValueType.String,
          description: "Data source"
        },
        description: {
          type: coda5.ValueType.String,
          description: "Description of the sales history"
        }
      }
    }
  },
  displayProperty: "parcelId",
  titleProperty: "parcelId",
  subtitleProperties: ["summary.lastSalePrice", "summary.currentMarketValue"],
  snippetProperty: "metadata.description",
  featuredProperties: [
    "parcelId",
    "summary.lastSalePrice",
    "summary.currentMarketValue"
  ],
  idProperty: "parcelId"
});

// src/cards/SalesHistoryCard.ts
var SalesHistoryCard = coda6.makeFormula({
  name: "SalesHistory",
  description: "Get detailed sales history for a parcel",
  parameters: [
    coda6.makeParameter({
      type: coda6.ParameterType.String,
      name: "parcelId",
      description: "The unique identifier for the parcel"
    }),
    coda6.makeParameter({
      type: coda6.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL"
    })
  ],
  resultType: coda6.ValueType.Object,
  schema: SalesHistorySchema,
  execute: async function([parcelId, provider], context) {
    return {
      parcelId,
      salesHistory: [],
      summary: {},
      metadata: {}
    };
  }
});

// src/formulas/LookupParcel.ts
init_crypto_shim();
var coda7 = __toESM(require_dist());
async function getProviders2(context, search) {
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: "https://www.arcgis.com/sharing/rest/portals/self",
      cacheTtlSecs: 300
    });
    const orgId = response.body.id;
    const providersResponse = await context.fetcher.fetch({
      method: "GET",
      url: coda7.withQueryParams(`https://www.arcgis.com/sharing/rest/search`, {
        q: `orgid:${orgId} AND (type:("Feature Service" OR "Map Service"))`,
        f: "json",
        num: 100
      }),
      cacheTtlSecs: 300
    });
    const providers = (providersResponse.body.results || []).map(
      (item) => ({
        name: item.title,
        url: item.url
      })
    );
    if (search) {
      return providers.filter(
        (provider) => provider.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return providers;
  } catch (error) {
    console.error("Error fetching providers:", error);
    return [];
  }
}
__name(getProviders2, "getProviders");
var LookupParcelSchema = coda7.makeObjectSchema({
  properties: {
    parcelId: {
      type: coda7.ValueType.String,
      description: "The unique identifier for the parcel"
    },
    apn: {
      type: coda7.ValueType.String,
      description: "The Assessor's Parcel Number"
    },
    address: {
      type: coda7.ValueType.String,
      description: "The street address of the parcel"
    },
    owner: {
      type: coda7.ValueType.String,
      description: "The name of the parcel owner"
    },
    landValue: {
      type: coda7.ValueType.Number,
      description: "The assessed value of the land",
      codaType: coda7.ValueHintType.Currency
    },
    improvementValue: {
      type: coda7.ValueType.Number,
      description: "The assessed value of the improvements on the land",
      codaType: coda7.ValueHintType.Currency
    },
    totalValue: {
      type: coda7.ValueType.Number,
      description: "The total assessed value of the parcel",
      codaType: coda7.ValueHintType.Currency
    },
    landUse: {
      type: coda7.ValueType.String,
      description: "The land use designation of the parcel"
    },
    zoning: {
      type: coda7.ValueType.String,
      description: "The zoning designation of the parcel"
    },
    acres: {
      type: coda7.ValueType.Number,
      description: "The size of the parcel in acres"
    },
    lastSaleDate: {
      type: coda7.ValueType.String,
      description: "The date of the last sale of the parcel",
      codaType: coda7.ValueHintType.Date
    },
    lastSalePrice: {
      type: coda7.ValueType.Number,
      description: "The price of the last sale of the parcel",
      codaType: coda7.ValueHintType.Currency
    },
    taxInfo: {
      type: coda7.ValueType.Object,
      description: "Tax information for the parcel",
      properties: {
        year: {
          type: coda7.ValueType.Number,
          description: "The tax year"
        },
        amount: {
          type: coda7.ValueType.Number,
          description: "The tax amount",
          codaType: coda7.ValueHintType.Currency
        }
      }
    },
    buildingInfo: {
      type: coda7.ValueType.Object,
      description: "Building information for the parcel",
      properties: {
        yearBuilt: {
          type: coda7.ValueType.Number,
          description: "The year the building was built"
        },
        squareFeet: {
          type: coda7.ValueType.Number,
          description: "The square footage of the building"
        },
        bedrooms: {
          type: coda7.ValueType.Number,
          description: "The number of bedrooms in the building"
        },
        bathrooms: {
          type: coda7.ValueType.Number,
          description: "The number of bathrooms in the building"
        },
        stories: {
          type: coda7.ValueType.Number,
          description: "The number of stories in the building"
        },
        condition: {
          type: coda7.ValueType.String,
          description: "The condition of the building"
        },
        improvements: {
          type: coda7.ValueType.Array,
          items: {
            type: coda7.ValueType.String
          },
          description: "A list of improvements made to the building"
        }
      }
    },
    geometry: {
      type: coda7.ValueType.Object,
      description: "The geometry of the parcel",
      properties: {
        type: {
          type: coda7.ValueType.String,
          description: "The type of geometry (e.g., Polygon)"
        },
        coordinates: {
          type: coda7.ValueType.Array,
          items: {
            type: coda7.ValueType.Array,
            items: {
              type: coda7.ValueType.Array,
              items: {
                type: coda7.ValueType.Number
              }
            }
          },
          description: "The coordinates of the geometry"
        }
      }
    }
  },
  displayProperty: "address",
  idProperty: "parcelId",
  featuredProperties: [
    "apn",
    "owner",
    "landValue",
    "improvementValue",
    "totalValue"
  ]
});
var LookupParcel = {
  name: "LookupParcel",
  description: "Looks up a parcel by various attributes and returns comprehensive parcel information",
  parameters: [
    coda7.makeParameter({
      type: coda7.ParameterType.String,
      name: "query",
      description: "The search query (e.g., APN, address, or owner name)"
    }),
    coda7.makeParameter({
      type: coda7.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL",
      autocomplete: async function(context, search) {
        const providers = await getProviders2(context, search);
        return coda7.autocompleteSearchObjects(search, providers, "name", "url");
      }
    }),
    coda7.makeParameter({
      type: coda7.ParameterType.String,
      name: "searchType",
      description: "The type of search to perform (APN, Address, or Owner)",
      autocomplete: async function(context, search) {
        return coda7.autocompleteSearchObjects(
          search,
          ["APN", "Address", "Owner"],
          "name",
          "name"
        );
      }
    }),
    coda7.makeParameter({
      type: coda7.ParameterType.Boolean,
      name: "includeGeometry",
      description: "Whether to include geometry information",
      optional: true
    })
  ],
  resultType: coda7.ValueType.Object,
  schema: LookupParcelSchema,
  execute: async function([query, provider, searchType, includeGeometry], context) {
    try {
      const validatedUrl = validateArcGISUrl(provider);
      let whereClause;
      switch (searchType.toLowerCase()) {
        case "apn":
          whereClause = `APN = '${query}'`;
          break;
        case "address":
          whereClause = `Address LIKE '%${query}%'`;
          break;
        case "owner":
          whereClause = `Owner LIKE '%${query}%'`;
          break;
        default:
          throw new coda7.UserVisibleError(
            "Invalid search type. Choose from APN, Address, or Owner."
          );
      }
      const queryParams = buildQueryParams({
        where: whereClause,
        outFields: "*",
        returnGeometry: includeGeometry,
        f: "json"
      });
      const response = await context.fetcher.fetch({
        method: "GET",
        url: coda7.withQueryParams(`${validatedUrl}/query`, queryParams)
      });
      if (!response.body.features || response.body.features.length === 0) {
        throw new coda7.UserVisibleError(
          `No parcel found for ${searchType}: ${query}`
        );
      }
      const parcel = response.body.features[0].attributes;
      const geometry = includeGeometry ? response.body.features[0].geometry : null;
      return {
        parcelId: parcel.ParcelID || "",
        apn: parcel.APN || "",
        address: parcel.Address || "",
        owner: parcel.Owner || "",
        landValue: parcel.LandValue || 0,
        improvementValue: parcel.ImprovementValue || 0,
        totalValue: parcel.TotalValue || 0,
        landUse: parcel.LandUse || "",
        zoning: parcel.Zoning || "",
        acres: parcel.Acres || 0,
        lastSaleDate: parcel.SaleDate || "",
        lastSalePrice: parcel.SalePrice || 0,
        taxInfo: {
          year: parcel.TaxYear || 0,
          amount: parcel.TaxAmount || 0
        },
        buildingInfo: {
          yearBuilt: parcel.YearBuilt || 0,
          squareFeet: parcel.SquareFeet || 0,
          bedrooms: parcel.Bedrooms || 0,
          bathrooms: parcel.Bathrooms || 0,
          stories: parcel.Stories || 0,
          condition: parcel.Condition || "",
          improvements: []
        },
        geometry: geometry ? {
          type: geometry.type || "Polygon",
          coordinates: geometry.coordinates || []
        } : null
      };
    } catch (error) {
      return handleArcGISError(error);
    }
  }
};

// src/formulas/Lookups.ts
init_crypto_shim();
var coda8 = __toESM(require_dist());
async function lookupParcelByField(context, provider, fieldName, fieldValue, outFields = ["ParcelID"]) {
  try {
    const validatedUrl = validateArcGISUrl(provider);
    const queryParams = buildQueryParams({
      where: `${fieldName} = '${fieldValue}'`,
      outFields: outFields.join(","),
      returnGeometry: false,
      resultRecordCount: 1
    });
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda8.withQueryParams(`${validatedUrl}/query`, queryParams),
      cacheTtlSecs: 300
      // Cache for 5 minutes
    });
    if (!response.body.features || response.body.features.length === 0) {
      throw new coda8.UserVisibleError(
        `No parcel found with ${fieldName} = '${fieldValue}'`
      );
    }
    return response.body.features[0].attributes;
  } catch (error) {
    if (error instanceof coda8.UserVisibleError) {
      throw error;
    }
    if (error instanceof Error) {
      throw new coda8.UserVisibleError(`Error looking up parcel: ${error.message}`);
    }
    throw new coda8.UserVisibleError("Error looking up parcel");
  }
}
__name(lookupParcelByField, "lookupParcelByField");
async function getProviders3(context, search) {
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: "https://www.arcgis.com/sharing/rest/portals/self",
      cacheTtlSecs: 300
    });
    const orgId = response.body.id;
    const providersResponse = await context.fetcher.fetch({
      method: "GET",
      url: coda8.withQueryParams(`https://www.arcgis.com/sharing/rest/search`, {
        q: `orgid:${orgId} AND (type:("Feature Service" OR "Map Service"))`,
        f: "json",
        num: 100
      }),
      cacheTtlSecs: 300
    });
    const providers = (providersResponse.body.results || []).map(
      (item) => ({
        name: item.title,
        url: item.url
      })
    );
    if (search) {
      return providers.filter(
        (provider) => provider.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return providers;
  } catch (error) {
    console.error("Error fetching providers:", error);
    return [];
  }
}
__name(getProviders3, "getProviders");
var LookupParcelByAPN = {
  name: "LookupParcelByAPN",
  description: "Looks up a parcel by APN",
  parameters: [
    coda8.makeParameter({
      type: coda8.ParameterType.String,
      name: "apn",
      description: "The APN of the parcel"
    }),
    coda8.makeParameter({
      type: coda8.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL",
      autocomplete: async function(context, search) {
        const providers = await getProviders3(context, search);
        return coda8.autocompleteSearchObjects(search, providers, "name", "url");
      }
    }),
    coda8.makeParameter({
      type: coda8.ParameterType.StringArray,
      name: "fields",
      description: "Additional fields to return (comma-separated)",
      optional: true
    })
  ],
  resultType: coda8.ValueType.Object,
  schema: {
    type: coda8.ValueType.Object,
    properties: {
      ParcelID: { type: coda8.ValueType.String },
      APN: { type: coda8.ValueType.String },
      Address: { type: coda8.ValueType.String },
      Owner: { type: coda8.ValueType.String }
      // Add other fields as needed
    }
  },
  execute: async function([apn, provider, fields = []], context) {
    const defaultFields = ["ParcelID", "APN", "Address", "Owner"];
    const allFields = [.../* @__PURE__ */ new Set([...defaultFields, ...fields])];
    return await lookupParcelByField(context, provider, "APN", apn, allFields);
  }
};
var LookupParcelByAddress = {
  name: "LookupParcelByAddress",
  description: "Looks up a parcel by its street address",
  parameters: [
    coda8.makeParameter({
      type: coda8.ParameterType.String,
      name: "address",
      description: "The street address of the parcel"
    }),
    coda8.makeParameter({
      type: coda8.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL",
      autocomplete: async function(context, search) {
        const providers = await getProviders3(context, search);
        return coda8.autocompleteSearchObjects(search, providers, "name", "url");
      }
    }),
    coda8.makeParameter({
      type: coda8.ParameterType.StringArray,
      name: "fields",
      description: "Additional fields to return (comma-separated)",
      optional: true
    })
  ],
  resultType: coda8.ValueType.Object,
  schema: {
    type: coda8.ValueType.Object,
    properties: {
      ParcelID: { type: coda8.ValueType.String },
      APN: { type: coda8.ValueType.String },
      Address: { type: coda8.ValueType.String },
      Owner: { type: coda8.ValueType.String }
      // Add other fields as needed
    }
  },
  execute: async function([address, provider, fields = []], context) {
    const defaultFields = ["ParcelID", "APN", "Address", "Owner"];
    const allFields = [.../* @__PURE__ */ new Set([...defaultFields, ...fields])];
    return lookupParcelByField(
      context,
      provider,
      "Address",
      address,
      allFields
    );
  }
};
var LookupParcelByOwner = {
  name: "LookupParcelByOwner",
  description: "Looks up parcels by owner name",
  parameters: [
    coda8.makeParameter({
      type: coda8.ParameterType.String,
      name: "owner",
      description: "The name of the parcel owner"
    }),
    coda8.makeParameter({
      type: coda8.ParameterType.String,
      name: "provider",
      description: "The GIS service provider URL",
      autocomplete: async function(context, search) {
        const providers = await getProviders3(context, search);
        return coda8.autocompleteSearchObjects(search, providers, "name", "url");
      }
    }),
    coda8.makeParameter({
      type: coda8.ParameterType.StringArray,
      name: "fields",
      description: "Additional fields to return (comma-separated)",
      optional: true
    })
  ],
  resultType: coda8.ValueType.Array,
  items: {
    type: coda8.ValueType.Object,
    properties: {
      ParcelID: { type: coda8.ValueType.String },
      APN: { type: coda8.ValueType.String },
      Address: { type: coda8.ValueType.String },
      Owner: { type: coda8.ValueType.String },
      LandValue: { type: coda8.ValueType.Number },
      ImprovementValue: { type: coda8.ValueType.Number },
      TotalValue: { type: coda8.ValueType.Number },
      LandUse: { type: coda8.ValueType.String },
      Zoning: { type: coda8.ValueType.String },
      Acres: { type: coda8.ValueType.Number }
    },
    required: ["ParcelID", "APN", "Address", "Owner"]
  },
  execute: async function([owner, provider, fields = []], context) {
    try {
      const validatedUrl = validateArcGISUrl(provider);
      const defaultFields = ["ParcelID", "APN", "Address", "Owner"];
      const allFields = [.../* @__PURE__ */ new Set([...defaultFields, ...fields])];
      const queryParams = buildQueryParams({
        where: `Owner LIKE '%${owner}%'`,
        outFields: allFields.join(","),
        returnGeometry: false,
        resultRecordCount: 100
      });
      const response = await context.fetcher.fetch({
        method: "GET",
        url: coda8.withQueryParams(`${validatedUrl}/query`, queryParams)
      });
      if (!response.body.features || response.body.features.length === 0) {
        throw new coda8.UserVisibleError(`No parcels found for owner: ${owner}`);
      }
      return response.body.features.map((feature) => feature.attributes);
    } catch (error) {
      if (error instanceof coda8.UserVisibleError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new coda8.UserVisibleError(`Error looking up parcels: ${error.message}`);
      }
      throw new coda8.UserVisibleError("Error looking up parcels");
    }
  }
};

// src/syncTables/GisFeatureLayerFeatures.ts
init_crypto_shim();
var coda9 = __toESM(require_dist());
var GeometrySchema = coda9.makeObjectSchema({
  properties: {
    type: { type: coda9.ValueType.String },
    coordinates: {
      type: coda9.ValueType.Array,
      items: {
        type: coda9.ValueType.Array,
        items: { type: coda9.ValueType.Number }
      }
    },
    spatialReference: {
      type: coda9.ValueType.Object,
      properties: {
        wkid: { type: coda9.ValueType.Number },
        latestWkid: { type: coda9.ValueType.Number }
      }
    }
  }
});
var AttachmentSchema = coda9.makeObjectSchema({
  properties: {
    id: { type: coda9.ValueType.Number },
    name: { type: coda9.ValueType.String },
    contentType: { type: coda9.ValueType.String },
    size: { type: coda9.ValueType.Number },
    url: {
      type: coda9.ValueType.String,
      codaType: coda9.ValueHintType.Url
    }
  }
});
var GisFeatureLayerFeaturesSchema = coda9.makeObjectSchema({
  properties: {
    objectId: { type: coda9.ValueType.Number },
    globalId: { type: coda9.ValueType.String },
    attributes: {
      type: coda9.ValueType.Object,
      properties: {}
      // Will be populated dynamically based on layer fields
    },
    geometry: GeometrySchema,
    attachments: {
      type: coda9.ValueType.Array,
      items: AttachmentSchema
    },
    metadata: {
      type: coda9.ValueType.Object,
      properties: {
        lastUpdate: {
          type: coda9.ValueType.String,
          codaType: coda9.ValueHintType.DateTime
        },
        editor: { type: coda9.ValueType.String },
        editDate: {
          type: coda9.ValueType.String,
          codaType: coda9.ValueHintType.DateTime
        },
        creationDate: {
          type: coda9.ValueType.String,
          codaType: coda9.ValueHintType.DateTime
        }
      }
    }
  },
  displayProperty: "objectId",
  idProperty: "objectId",
  featuredProperties: ["objectId", "globalId"]
});
var GisFeatureLayerFeatures = {
  name: "GisFeatureLayerFeatures",
  description: "Lists all features from an ArcGIS feature layer",
  identityName: "GisFeatureLayerFeature",
  schema: GisFeatureLayerFeaturesSchema,
  formula: {
    name: "SyncGisFeatureLayerFeatures",
    description: "Syncs ArcGIS feature layer features",
    parameters: [],
    execute: async function([], context) {
      try {
        const response = await context.fetcher.fetch({
          method: "GET",
          url: coda9.withQueryParams("https://services.arcgis.com/v1/services", { f: "json" }),
          cacheTtlSecs: 300
        });
        const layerInfo = response.body;
        if (!layerInfo.fields) {
          throw new coda9.UserVisibleError("Invalid layer: no fields defined.");
        }
        const queryParams = buildQueryParams({
          where: "1=1",
          outFields: "*",
          returnGeometry: true,
          outSR: 4326,
          // WGS84
          f: "json"
        });
        const featuresResponse = await context.fetcher.fetch({
          method: "GET",
          url: coda9.withQueryParams(`${layerInfo.url}/query`, queryParams)
        });
        const features = featuresResponse.body.features || [];
        return {
          result: features.map((feature) => ({
            objectId: feature.attributes.OBJECTID,
            globalId: feature.attributes.GlobalID,
            attributes: feature.attributes,
            geometry: feature.geometry,
            attachments: [],
            metadata: {
              lastUpdate: (/* @__PURE__ */ new Date()).toISOString(),
              editor: feature.attributes.Editor || "",
              editDate: feature.attributes.EditDate ? new Date(feature.attributes.EditDate).toISOString() : "",
              creationDate: feature.attributes.CreationDate ? new Date(feature.attributes.CreationDate).toISOString() : ""
            }
          }))
        };
      } catch (error) {
        return handleArcGISError(error);
      }
    }
  }
};

// src/syncTables/GisFeatureLayerFields.ts
init_crypto_shim();
var coda10 = __toESM(require_dist());
var DomainSchema = coda10.makeObjectSchema({
  properties: {
    type: { type: coda10.ValueType.String },
    name: { type: coda10.ValueType.String },
    description: { type: coda10.ValueType.String },
    codedValues: {
      type: coda10.ValueType.Array,
      items: coda10.makeObjectSchema({
        properties: {
          name: { type: coda10.ValueType.String },
          code: { type: coda10.ValueType.String }
        }
      })
    },
    range: {
      type: coda10.ValueType.Object,
      properties: {
        min: { type: coda10.ValueType.Number },
        max: { type: coda10.ValueType.Number }
      }
    }
  }
});
var GisFeatureLayerFieldsSchema = coda10.makeObjectSchema({
  properties: {
    name: { type: coda10.ValueType.String },
    alias: { type: coda10.ValueType.String },
    type: { type: coda10.ValueType.String },
    length: { type: coda10.ValueType.Number },
    nullable: { type: coda10.ValueType.Boolean },
    editable: { type: coda10.ValueType.Boolean },
    required: { type: coda10.ValueType.Boolean },
    defaultValue: { type: coda10.ValueType.String },
    domain: DomainSchema,
    description: { type: coda10.ValueType.String },
    precision: { type: coda10.ValueType.Number },
    scale: { type: coda10.ValueType.Number },
    metadata: {
      type: coda10.ValueType.Object,
      properties: {
        isSystemField: { type: coda10.ValueType.Boolean },
        isSearchable: { type: coda10.ValueType.Boolean },
        isIndexed: { type: coda10.ValueType.Boolean },
        lastUpdate: {
          type: coda10.ValueType.String,
          codaType: coda10.ValueHintType.DateTime
        }
      }
    }
  },
  displayProperty: "name",
  idProperty: "name",
  featuredProperties: ["name", "alias", "type", "nullable"]
});
var GisFeatureLayerFields = {
  name: "GisFeatureLayerFields",
  description: "Lists all fields from an ArcGIS feature layer",
  identityName: "GisFeatureLayerField",
  schema: GisFeatureLayerFieldsSchema,
  formula: {
    name: "SyncGisFeatureLayerFields",
    description: "Syncs ArcGIS feature layer fields",
    parameters: [],
    execute: async function([], context) {
      try {
        const response = await context.fetcher.fetch({
          method: "GET",
          url: coda10.withQueryParams("https://services.arcgis.com/v1/services", { f: "json" }),
          cacheTtlSecs: 300
        });
        const layerInfo = response.body;
        if (!layerInfo.fields) {
          throw new coda10.UserVisibleError("No fields found in this layer.");
        }
        return {
          result: layerInfo.fields.map((field) => ({
            name: field.name,
            alias: field.alias || field.name,
            type: field.type,
            length: field.length,
            nullable: field.nullable,
            editable: field.editable,
            required: !field.nullable,
            defaultValue: field.defaultValue?.toString() || "",
            domain: field.domain ? {
              type: field.domain.type,
              name: field.domain.name || "",
              description: field.domain.description || "",
              codedValues: field.domain.codedValues || [],
              range: field.domain.range || { min: 0, max: 0 }
            } : void 0,
            description: field.description || "",
            precision: field.precision,
            scale: field.scale,
            metadata: {
              isSystemField: field.name.startsWith("OBJECTID") || field.name === "SHAPE",
              isSearchable: field.type === "esriFieldTypeString",
              isIndexed: field.name === "OBJECTID" || field.name === "SHAPE",
              lastUpdate: (/* @__PURE__ */ new Date()).toISOString()
            }
          }))
        };
      } catch (error) {
        return handleArcGISError(error);
      }
    }
  }
};

// src/syncTables/GisFeatureLayers.ts
init_crypto_shim();
var coda11 = __toESM(require_dist());
var GisFeatureLayersSchema = coda11.makeObjectSchema({
  properties: {
    id: { type: coda11.ValueType.Number },
    name: { type: coda11.ValueType.String },
    type: { type: coda11.ValueType.String },
    url: {
      type: coda11.ValueType.String,
      codaType: coda11.ValueHintType.Url
    },
    geometryType: { type: coda11.ValueType.String },
    description: { type: coda11.ValueType.String },
    displayField: { type: coda11.ValueType.String },
    typeIdField: { type: coda11.ValueType.String },
    capabilities: { type: coda11.ValueType.String },
    maxRecordCount: { type: coda11.ValueType.Number },
    supportedQueryFormats: { type: coda11.ValueType.String },
    hasAttachments: { type: coda11.ValueType.Boolean },
    hasZ: { type: coda11.ValueType.Boolean },
    hasM: { type: coda11.ValueType.Boolean },
    extent: {
      type: coda11.ValueType.Object,
      properties: {
        xmin: { type: coda11.ValueType.Number },
        ymin: { type: coda11.ValueType.Number },
        xmax: { type: coda11.ValueType.Number },
        ymax: { type: coda11.ValueType.Number }
      }
    },
    metadata: {
      type: coda11.ValueType.Object,
      properties: {
        lastUpdate: {
          type: coda11.ValueType.String,
          codaType: coda11.ValueHintType.DateTime
        },
        totalFeatures: { type: coda11.ValueType.Number },
        status: { type: coda11.ValueType.Number }
      }
    }
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: ["name", "type", "geometryType", "capabilities"]
});
var GisFeatureLayers = {
  name: "GisFeatureLayers",
  description: "Lists all feature layers from an ArcGIS REST service",
  identityName: "GisFeatureLayer",
  schema: GisFeatureLayersSchema,
  formula: {
    name: "SyncGisFeatureLayers",
    description: "Syncs ArcGIS feature layers",
    parameters: [],
    execute: async function([], context) {
      try {
        const response = await context.fetcher.fetch({
          method: "GET",
          url: coda11.withQueryParams("https://services.arcgis.com/v1/services", { f: "json" }),
          cacheTtlSecs: 300
        });
        const serviceInfo = response.body;
        if (!serviceInfo.layers) {
          throw new coda11.UserVisibleError("No layers found in this service.");
        }
        const layerPromises = serviceInfo.layers.map(async (layer) => {
          const layerUrl = `${layer.url}`;
          const layerResponse = await context.fetcher.fetch({
            method: "GET",
            url: coda11.withQueryParams(layerUrl, { f: "json" }),
            cacheTtlSecs: 300
          });
          const layerInfo = layerResponse.body;
          return {
            id: layer.id,
            name: layer.name,
            type: layer.type,
            url: layerUrl,
            geometryType: layerInfo.geometryType || "Unknown",
            description: layerInfo.description || "",
            displayField: layerInfo.displayField || "",
            typeIdField: layerInfo.typeIdField || "",
            capabilities: layerInfo.capabilities || "",
            maxRecordCount: layerInfo.maxRecordCount || 1e3,
            supportedQueryFormats: layerInfo.supportedQueryFormats || "",
            hasAttachments: layerInfo.hasAttachments || false,
            hasZ: layerInfo.hasZ || false,
            hasM: layerInfo.hasM || false,
            extent: layerInfo.extent || {
              xmin: 0,
              ymin: 0,
              xmax: 0,
              ymax: 0
            },
            metadata: {
              lastUpdate: (/* @__PURE__ */ new Date()).toISOString(),
              totalFeatures: layerInfo.totalFeatures || 0,
              status: layerInfo.status || 0
            }
          };
        });
        const layers = await Promise.all(layerPromises);
        return {
          result: layers
        };
      } catch (error) {
        return handleArcGISError(error);
      }
    }
  }
};

// src/pack.ts
var pack = coda12.newPack();
pack.addNetworkDomain("arcgis.com");
pack.addFormula({
  name: ParcelCard.name,
  description: ParcelCard.description,
  parameters: ParcelCard.parameters,
  resultType: coda12.ValueType.Object,
  schema: ParcelCard.schema,
  execute: ParcelCard.execute
});
pack.addFormula({
  name: ParcelTaxHistoryCard.name,
  description: ParcelTaxHistoryCard.description,
  parameters: ParcelTaxHistoryCard.parameters,
  resultType: coda12.ValueType.Object,
  schema: ParcelTaxHistoryCard.schema,
  execute: ParcelTaxHistoryCard.execute
});
pack.addFormula({
  name: SalesHistoryCard.name,
  description: SalesHistoryCard.description,
  parameters: SalesHistoryCard.parameters,
  resultType: coda12.ValueType.Object,
  schema: SalesHistoryCard.schema,
  execute: SalesHistoryCard.execute
});
pack.addFormula({
  name: LookupParcel.name,
  description: LookupParcel.description,
  parameters: LookupParcel.parameters,
  resultType: coda12.ValueType.Object,
  schema: LookupParcel.schema,
  execute: LookupParcel.execute
});
pack.addFormula({
  name: LookupParcelByAPN.name,
  description: LookupParcelByAPN.description,
  parameters: LookupParcelByAPN.parameters,
  resultType: coda12.ValueType.Object,
  schema: LookupParcelByAPN.schema,
  execute: LookupParcelByAPN.execute
});
pack.addFormula({
  name: LookupParcelByAddress.name,
  description: LookupParcelByAddress.description,
  parameters: LookupParcelByAddress.parameters,
  resultType: coda12.ValueType.Object,
  schema: LookupParcelByAddress.schema,
  execute: LookupParcelByAddress.execute
});
pack.addFormula({
  name: LookupParcelByOwner.name,
  description: LookupParcelByOwner.description,
  parameters: LookupParcelByOwner.parameters,
  resultType: coda12.ValueType.Array,
  items: LookupParcelByOwner.items,
  execute: LookupParcelByOwner.execute
});
pack.addSyncTable({
  ...GisFeatureLayers,
  formula: {
    ...GisFeatureLayers.formula,
    parameters: []
  }
});
pack.addSyncTable({
  ...GisFeatureLayerFields,
  formula: {
    ...GisFeatureLayerFields.formula,
    parameters: []
  }
});
pack.addSyncTable({
  ...GisFeatureLayerFeatures,
  formula: {
    ...GisFeatureLayerFeatures.formula,
    parameters: []
  }
});
pack.addColumnFormat({
  name: "ParcelCard",
  formulaName: "ParcelCard",
  matchers: [
    new RegExp("https://gis\\..*\\.gov/arcgis/rest/services/.*Parcel.*")
  ]
});
pack.addColumnFormat({
  name: "ParcelTaxHistory",
  formulaName: "ParcelTaxHistory",
  matchers: [
    new RegExp("https://gis\\..*\\.gov/arcgis/rest/services/.*Tax.*")
  ]
});
pack.addColumnFormat({
  name: "SalesHistory",
  formulaName: "SalesHistory",
  matchers: [
    new RegExp("https://gis\\..*\\.gov/arcgis/rest/services/.*Sales.*")
  ]
});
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL21lcnNlbm5lLXR3aXN0ZXIvc3JjL21lcnNlbm5lLXR3aXN0ZXIuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvdGVzdGluZy9pbmplY3Rpb25zL2NyeXB0b19zaGltLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L3R5cGVzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2FwaV90eXBlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL2Vuc3VyZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL29iamVjdF91dGlscy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL21pZ3JhdGlvbi5qcyIsICIuLi9ub2RlX21vZHVsZXMvcGFzY2FsY2FzZS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9zY2hlbWEuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nsb25lL2Nsb25lLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdHlwZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvb2JqZWN0LWluc3BlY3QvdXRpbC5pbnNwZWN0LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9vYmplY3QtaW5zcGVjdC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lkZS1jaGFubmVsLWxpc3QvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2VzLW9iamVjdC1hdG9tcy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvZXZhbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXMtZXJyb3JzL3JhbmdlLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvcmVmLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvc3ludGF4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdXJpLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9tYXRoLWludHJpbnNpY3MvYWJzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9tYXRoLWludHJpbnNpY3MvZmxvb3IuanMiLCAiLi4vbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9tYXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9taW4uanMiLCAiLi4vbm9kZV9tb2R1bGVzL21hdGgtaW50cmluc2ljcy9wb3cuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2dvcGQvZ09QRC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZ29wZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZXMtZGVmaW5lLXByb3BlcnR5L2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9oYXMtc3ltYm9scy9zaGFtcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvaGFzLXN5bWJvbHMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Z1bmN0aW9uLWJpbmQvaW1wbGVtZW50YXRpb24uanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Z1bmN0aW9uLWJpbmQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2NhbGwtYmluZC1hcHBseS1oZWxwZXJzL2Z1bmN0aW9uQ2FsbC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvZnVuY3Rpb25BcHBseS5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvcmVmbGVjdEFwcGx5LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9jYWxsLWJpbmQtYXBwbHktaGVscGVycy9hY3R1YWxBcHBseS5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kLWFwcGx5LWhlbHBlcnMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2R1bmRlci1wcm90by9nZXQuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2hhc293bi9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZ2V0LWludHJpbnNpYy9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1ib3VuZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lkZS1jaGFubmVsLW1hcC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lkZS1jaGFubmVsLXdlYWttYXAvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NpZGUtY2hhbm5lbC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvbm9kZV9tb2R1bGVzL3FzL2xpYi9mb3JtYXRzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9ub2RlX21vZHVsZXMvcXMvbGliL3V0aWxzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9ub2RlX21vZHVsZXMvcXMvbGliL3N0cmluZ2lmeS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvbm9kZV9tb2R1bGVzL3FzL2xpYi9wYXJzZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvbm9kZV9tb2R1bGVzL3FzL2xpYi9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvcmVxdWlyZXMtcG9ydC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvcXVlcnlzdHJpbmdpZnkvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3VybC1wYXJzZS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3VybC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oYW5kbGVyX3RlbXBsYXRlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9hcGkuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvYnVpbGRlci5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3NjaGVtYS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3N2Zy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9pbmRleC5qcyIsICIuLi9zcmMvcGFjay50cyIsICIuLi9zcmMvY2FyZHMvUGFyY2VsQ2FyZC50cyIsICIuLi9zcmMvaGVscGVycy50cyIsICIuLi9zcmMvY2FyZHMvUGFyY2VsVGF4SGlzdG9yeUNhcmQudHMiLCAiLi4vc3JjL3NjaGVtYXMvUGFyY2VsVGF4SGlzdG9yeVNjaGVtYS50cyIsICIuLi9zcmMvY2FyZHMvU2FsZXNIaXN0b3J5Q2FyZC50cyIsICIuLi9zcmMvc2NoZW1hcy9TYWxlc0hpc3RvcnlTY2hlbWEudHMiLCAiLi4vc3JjL2Zvcm11bGFzL0xvb2t1cFBhcmNlbC50cyIsICIuLi9zcmMvZm9ybXVsYXMvTG9va3Vwcy50cyIsICIuLi9zcmMvc3luY1RhYmxlcy9HaXNGZWF0dXJlTGF5ZXJGZWF0dXJlcy50cyIsICIuLi9zcmMvc3luY1RhYmxlcy9HaXNGZWF0dXJlTGF5ZXJGaWVsZHMudHMiLCAiLi4vc3JjL3N5bmNUYWJsZXMvR2lzRmVhdHVyZUxheWVycy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLypcbiAgaHR0cHM6Ly9naXRodWIuY29tL2JhbmtzZWFuIHdyYXBwZWQgTWFrb3RvIE1hdHN1bW90byBhbmQgVGFrdWppIE5pc2hpbXVyYSdzIGNvZGUgaW4gYSBuYW1lc3BhY2VcbiAgc28gaXQncyBiZXR0ZXIgZW5jYXBzdWxhdGVkLiBOb3cgeW91IGNhbiBoYXZlIG11bHRpcGxlIHJhbmRvbSBudW1iZXIgZ2VuZXJhdG9yc1xuICBhbmQgdGhleSB3b24ndCBzdG9tcCBhbGwgb3ZlciBlYWNob3RoZXIncyBzdGF0ZS5cblxuICBJZiB5b3Ugd2FudCB0byB1c2UgdGhpcyBhcyBhIHN1YnN0aXR1dGUgZm9yIE1hdGgucmFuZG9tKCksIHVzZSB0aGUgcmFuZG9tKClcbiAgbWV0aG9kIGxpa2Ugc286XG5cbiAgdmFyIG0gPSBuZXcgTWVyc2VubmVUd2lzdGVyKCk7XG4gIHZhciByYW5kb21OdW1iZXIgPSBtLnJhbmRvbSgpO1xuXG4gIFlvdSBjYW4gYWxzbyBjYWxsIHRoZSBvdGhlciBnZW5yYW5kX3tmb299KCkgbWV0aG9kcyBvbiB0aGUgaW5zdGFuY2UuXG5cbiAgSWYgeW91IHdhbnQgdG8gdXNlIGEgc3BlY2lmaWMgc2VlZCBpbiBvcmRlciB0byBnZXQgYSByZXBlYXRhYmxlIHJhbmRvbVxuICBzZXF1ZW5jZSwgcGFzcyBhbiBpbnRlZ2VyIGludG8gdGhlIGNvbnN0cnVjdG9yOlxuXG4gIHZhciBtID0gbmV3IE1lcnNlbm5lVHdpc3RlcigxMjMpO1xuXG4gIGFuZCB0aGF0IHdpbGwgYWx3YXlzIHByb2R1Y2UgdGhlIHNhbWUgcmFuZG9tIHNlcXVlbmNlLlxuXG4gIFNlYW4gTWNDdWxsb3VnaCAoYmFua3NlYW5AZ21haWwuY29tKVxuKi9cblxuLypcbiAgIEEgQy1wcm9ncmFtIGZvciBNVDE5OTM3LCB3aXRoIGluaXRpYWxpemF0aW9uIGltcHJvdmVkIDIwMDIvMS8yNi5cbiAgIENvZGVkIGJ5IFRha3VqaSBOaXNoaW11cmEgYW5kIE1ha290byBNYXRzdW1vdG8uXG5cbiAgIEJlZm9yZSB1c2luZywgaW5pdGlhbGl6ZSB0aGUgc3RhdGUgYnkgdXNpbmcgaW5pdF9zZWVkKHNlZWQpXG4gICBvciBpbml0X2J5X2FycmF5KGluaXRfa2V5LCBrZXlfbGVuZ3RoKS5cblxuICAgQ29weXJpZ2h0IChDKSAxOTk3IC0gMjAwMiwgTWFrb3RvIE1hdHN1bW90byBhbmQgVGFrdWppIE5pc2hpbXVyYSxcbiAgIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG5cbiAgIFJlZGlzdHJpYnV0aW9uIGFuZCB1c2UgaW4gc291cmNlIGFuZCBiaW5hcnkgZm9ybXMsIHdpdGggb3Igd2l0aG91dFxuICAgbW9kaWZpY2F0aW9uLCBhcmUgcGVybWl0dGVkIHByb3ZpZGVkIHRoYXQgdGhlIGZvbGxvd2luZyBjb25kaXRpb25zXG4gICBhcmUgbWV0OlxuXG4gICAgIDEuIFJlZGlzdHJpYnV0aW9ucyBvZiBzb3VyY2UgY29kZSBtdXN0IHJldGFpbiB0aGUgYWJvdmUgY29weXJpZ2h0XG4gICAgICAgIG5vdGljZSwgdGhpcyBsaXN0IG9mIGNvbmRpdGlvbnMgYW5kIHRoZSBmb2xsb3dpbmcgZGlzY2xhaW1lci5cblxuICAgICAyLiBSZWRpc3RyaWJ1dGlvbnMgaW4gYmluYXJ5IGZvcm0gbXVzdCByZXByb2R1Y2UgdGhlIGFib3ZlIGNvcHlyaWdodFxuICAgICAgICBub3RpY2UsIHRoaXMgbGlzdCBvZiBjb25kaXRpb25zIGFuZCB0aGUgZm9sbG93aW5nIGRpc2NsYWltZXIgaW4gdGhlXG4gICAgICAgIGRvY3VtZW50YXRpb24gYW5kL29yIG90aGVyIG1hdGVyaWFscyBwcm92aWRlZCB3aXRoIHRoZSBkaXN0cmlidXRpb24uXG5cbiAgICAgMy4gVGhlIG5hbWVzIG9mIGl0cyBjb250cmlidXRvcnMgbWF5IG5vdCBiZSB1c2VkIHRvIGVuZG9yc2Ugb3IgcHJvbW90ZVxuICAgICAgICBwcm9kdWN0cyBkZXJpdmVkIGZyb20gdGhpcyBzb2Z0d2FyZSB3aXRob3V0IHNwZWNpZmljIHByaW9yIHdyaXR0ZW5cbiAgICAgICAgcGVybWlzc2lvbi5cblxuICAgVEhJUyBTT0ZUV0FSRSBJUyBQUk9WSURFRCBCWSBUSEUgQ09QWVJJR0hUIEhPTERFUlMgQU5EIENPTlRSSUJVVE9SU1xuICAgXCJBUyBJU1wiIEFORCBBTlkgRVhQUkVTUyBPUiBJTVBMSUVEIFdBUlJBTlRJRVMsIElOQ0xVRElORywgQlVUIE5PVFxuICAgTElNSVRFRCBUTywgVEhFIElNUExJRUQgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFkgQU5EIEZJVE5FU1MgRk9SXG4gICBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBUkUgRElTQ0xBSU1FRC4gIElOIE5PIEVWRU5UIFNIQUxMIFRIRSBDT1BZUklHSFQgT1dORVIgT1JcbiAgIENPTlRSSUJVVE9SUyBCRSBMSUFCTEUgRk9SIEFOWSBESVJFQ1QsIElORElSRUNULCBJTkNJREVOVEFMLCBTUEVDSUFMLFxuICAgRVhFTVBMQVJZLCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgKElOQ0xVRElORywgQlVUIE5PVCBMSU1JVEVEIFRPLFxuICAgUFJPQ1VSRU1FTlQgT0YgU1VCU1RJVFVURSBHT09EUyBPUiBTRVJWSUNFUzsgTE9TUyBPRiBVU0UsIERBVEEsIE9SXG4gICBQUk9GSVRTOyBPUiBCVVNJTkVTUyBJTlRFUlJVUFRJT04pIEhPV0VWRVIgQ0FVU0VEIEFORCBPTiBBTlkgVEhFT1JZIE9GXG4gICBMSUFCSUxJVFksIFdIRVRIRVIgSU4gQ09OVFJBQ1QsIFNUUklDVCBMSUFCSUxJVFksIE9SIFRPUlQgKElOQ0xVRElOR1xuICAgTkVHTElHRU5DRSBPUiBPVEhFUldJU0UpIEFSSVNJTkcgSU4gQU5ZIFdBWSBPVVQgT0YgVEhFIFVTRSBPRiBUSElTXG4gICBTT0ZUV0FSRSwgRVZFTiBJRiBBRFZJU0VEIE9GIFRIRSBQT1NTSUJJTElUWSBPRiBTVUNIIERBTUFHRS5cblxuXG4gICBBbnkgZmVlZGJhY2sgaXMgdmVyeSB3ZWxjb21lLlxuICAgaHR0cDovL3d3dy5tYXRoLnNjaS5oaXJvc2hpbWEtdS5hYy5qcC9+bS1tYXQvTVQvZW10Lmh0bWxcbiAgIGVtYWlsOiBtLW1hdCBAIG1hdGguc2NpLmhpcm9zaGltYS11LmFjLmpwIChyZW1vdmUgc3BhY2UpXG4qL1xuXG52YXIgTWVyc2VubmVUd2lzdGVyID0gZnVuY3Rpb24oc2VlZCkge1xuXHRpZiAoc2VlZCA9PSB1bmRlZmluZWQpIHtcblx0XHRzZWVkID0gbmV3IERhdGUoKS5nZXRUaW1lKCk7XG5cdH1cblxuXHQvKiBQZXJpb2QgcGFyYW1ldGVycyAqL1xuXHR0aGlzLk4gPSA2MjQ7XG5cdHRoaXMuTSA9IDM5Nztcblx0dGhpcy5NQVRSSVhfQSA9IDB4OTkwOGIwZGY7ICAgLyogY29uc3RhbnQgdmVjdG9yIGEgKi9cblx0dGhpcy5VUFBFUl9NQVNLID0gMHg4MDAwMDAwMDsgLyogbW9zdCBzaWduaWZpY2FudCB3LXIgYml0cyAqL1xuXHR0aGlzLkxPV0VSX01BU0sgPSAweDdmZmZmZmZmOyAvKiBsZWFzdCBzaWduaWZpY2FudCByIGJpdHMgKi9cblxuXHR0aGlzLm10ID0gbmV3IEFycmF5KHRoaXMuTik7IC8qIHRoZSBhcnJheSBmb3IgdGhlIHN0YXRlIHZlY3RvciAqL1xuXHR0aGlzLm10aT10aGlzLk4rMTsgLyogbXRpPT1OKzEgbWVhbnMgbXRbTl0gaXMgbm90IGluaXRpYWxpemVkICovXG5cblx0aWYgKHNlZWQuY29uc3RydWN0b3IgPT0gQXJyYXkpIHtcblx0XHR0aGlzLmluaXRfYnlfYXJyYXkoc2VlZCwgc2VlZC5sZW5ndGgpO1xuXHR9XG5cdGVsc2Uge1xuXHRcdHRoaXMuaW5pdF9zZWVkKHNlZWQpO1xuXHR9XG59XG5cbi8qIGluaXRpYWxpemVzIG10W05dIHdpdGggYSBzZWVkICovXG4vKiBvcmlnaW4gbmFtZSBpbml0X2dlbnJhbmQgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUuaW5pdF9zZWVkID0gZnVuY3Rpb24ocykge1xuXHR0aGlzLm10WzBdID0gcyA+Pj4gMDtcblx0Zm9yICh0aGlzLm10aT0xOyB0aGlzLm10aTx0aGlzLk47IHRoaXMubXRpKyspIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbdGhpcy5tdGktMV0gXiAodGhpcy5tdFt0aGlzLm10aS0xXSA+Pj4gMzApO1xuXHRcdHRoaXMubXRbdGhpcy5tdGldID0gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE4MTI0MzMyNTMpIDw8IDE2KSArIChzICYgMHgwMDAwZmZmZikgKiAxODEyNDMzMjUzKVxuXHRcdCsgdGhpcy5tdGk7XG5cdFx0LyogU2VlIEtudXRoIFRBT0NQIFZvbDIuIDNyZCBFZC4gUC4xMDYgZm9yIG11bHRpcGxpZXIuICovXG5cdFx0LyogSW4gdGhlIHByZXZpb3VzIHZlcnNpb25zLCBNU0JzIG9mIHRoZSBzZWVkIGFmZmVjdCAgICovXG5cdFx0Lyogb25seSBNU0JzIG9mIHRoZSBhcnJheSBtdFtdLiAgICAgICAgICAgICAgICAgICAgICAgICovXG5cdFx0LyogMjAwMi8wMS8wOSBtb2RpZmllZCBieSBNYWtvdG8gTWF0c3Vtb3RvICAgICAgICAgICAgICovXG5cdFx0dGhpcy5tdFt0aGlzLm10aV0gPj4+PSAwO1xuXHRcdC8qIGZvciA+MzIgYml0IG1hY2hpbmVzICovXG5cdH1cbn1cblxuLyogaW5pdGlhbGl6ZSBieSBhbiBhcnJheSB3aXRoIGFycmF5LWxlbmd0aCAqL1xuLyogaW5pdF9rZXkgaXMgdGhlIGFycmF5IGZvciBpbml0aWFsaXppbmcga2V5cyAqL1xuLyoga2V5X2xlbmd0aCBpcyBpdHMgbGVuZ3RoICovXG4vKiBzbGlnaHQgY2hhbmdlIGZvciBDKyssIDIwMDQvMi8yNiAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5pbml0X2J5X2FycmF5ID0gZnVuY3Rpb24oaW5pdF9rZXksIGtleV9sZW5ndGgpIHtcblx0dmFyIGksIGosIGs7XG5cdHRoaXMuaW5pdF9zZWVkKDE5NjUwMjE4KTtcblx0aT0xOyBqPTA7XG5cdGsgPSAodGhpcy5OPmtleV9sZW5ndGggPyB0aGlzLk4gOiBrZXlfbGVuZ3RoKTtcblx0Zm9yICg7IGs7IGstLSkge1xuXHRcdHZhciBzID0gdGhpcy5tdFtpLTFdIF4gKHRoaXMubXRbaS0xXSA+Pj4gMzApXG5cdFx0dGhpcy5tdFtpXSA9ICh0aGlzLm10W2ldIF4gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE2NjQ1MjUpIDw8IDE2KSArICgocyAmIDB4MDAwMGZmZmYpICogMTY2NDUyNSkpKVxuXHRcdCsgaW5pdF9rZXlbal0gKyBqOyAvKiBub24gbGluZWFyICovXG5cdFx0dGhpcy5tdFtpXSA+Pj49IDA7IC8qIGZvciBXT1JEU0laRSA+IDMyIG1hY2hpbmVzICovXG5cdFx0aSsrOyBqKys7XG5cdFx0aWYgKGk+PXRoaXMuTikgeyB0aGlzLm10WzBdID0gdGhpcy5tdFt0aGlzLk4tMV07IGk9MTsgfVxuXHRcdGlmIChqPj1rZXlfbGVuZ3RoKSBqPTA7XG5cdH1cblx0Zm9yIChrPXRoaXMuTi0xOyBrOyBrLS0pIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbaS0xXSBeICh0aGlzLm10W2ktMV0gPj4+IDMwKTtcblx0XHR0aGlzLm10W2ldID0gKHRoaXMubXRbaV0gXiAoKCgoKHMgJiAweGZmZmYwMDAwKSA+Pj4gMTYpICogMTU2NjA4Mzk0MSkgPDwgMTYpICsgKHMgJiAweDAwMDBmZmZmKSAqIDE1NjYwODM5NDEpKVxuXHRcdC0gaTsgLyogbm9uIGxpbmVhciAqL1xuXHRcdHRoaXMubXRbaV0gPj4+PSAwOyAvKiBmb3IgV09SRFNJWkUgPiAzMiBtYWNoaW5lcyAqL1xuXHRcdGkrKztcblx0XHRpZiAoaT49dGhpcy5OKSB7IHRoaXMubXRbMF0gPSB0aGlzLm10W3RoaXMuTi0xXTsgaT0xOyB9XG5cdH1cblxuXHR0aGlzLm10WzBdID0gMHg4MDAwMDAwMDsgLyogTVNCIGlzIDE7IGFzc3VyaW5nIG5vbi16ZXJvIGluaXRpYWwgYXJyYXkgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwweGZmZmZmZmZmXS1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9pbnQzMiAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW50ID0gZnVuY3Rpb24oKSB7XG5cdHZhciB5O1xuXHR2YXIgbWFnMDEgPSBuZXcgQXJyYXkoMHgwLCB0aGlzLk1BVFJJWF9BKTtcblx0LyogbWFnMDFbeF0gPSB4ICogTUFUUklYX0EgIGZvciB4PTAsMSAqL1xuXG5cdGlmICh0aGlzLm10aSA+PSB0aGlzLk4pIHsgLyogZ2VuZXJhdGUgTiB3b3JkcyBhdCBvbmUgdGltZSAqL1xuXHRcdHZhciBraztcblxuXHRcdGlmICh0aGlzLm10aSA9PSB0aGlzLk4rMSkgIC8qIGlmIGluaXRfc2VlZCgpIGhhcyBub3QgYmVlbiBjYWxsZWQsICovXG5cdFx0XHR0aGlzLmluaXRfc2VlZCg1NDg5KTsgIC8qIGEgZGVmYXVsdCBpbml0aWFsIHNlZWQgaXMgdXNlZCAqL1xuXG5cdFx0Zm9yIChraz0wO2trPHRoaXMuTi10aGlzLk07a2srKykge1xuXHRcdFx0eSA9ICh0aGlzLm10W2trXSZ0aGlzLlVQUEVSX01BU0spfCh0aGlzLm10W2trKzFdJnRoaXMuTE9XRVJfTUFTSyk7XG5cdFx0XHR0aGlzLm10W2trXSA9IHRoaXMubXRba2srdGhpcy5NXSBeICh5ID4+PiAxKSBeIG1hZzAxW3kgJiAweDFdO1xuXHRcdH1cblx0XHRmb3IgKDtrazx0aGlzLk4tMTtraysrKSB7XG5cdFx0XHR5ID0gKHRoaXMubXRba2tdJnRoaXMuVVBQRVJfTUFTSyl8KHRoaXMubXRba2srMV0mdGhpcy5MT1dFUl9NQVNLKTtcblx0XHRcdHRoaXMubXRba2tdID0gdGhpcy5tdFtraysodGhpcy5NLXRoaXMuTildIF4gKHkgPj4+IDEpIF4gbWFnMDFbeSAmIDB4MV07XG5cdFx0fVxuXHRcdHkgPSAodGhpcy5tdFt0aGlzLk4tMV0mdGhpcy5VUFBFUl9NQVNLKXwodGhpcy5tdFswXSZ0aGlzLkxPV0VSX01BU0spO1xuXHRcdHRoaXMubXRbdGhpcy5OLTFdID0gdGhpcy5tdFt0aGlzLk0tMV0gXiAoeSA+Pj4gMSkgXiBtYWcwMVt5ICYgMHgxXTtcblxuXHRcdHRoaXMubXRpID0gMDtcblx0fVxuXG5cdHkgPSB0aGlzLm10W3RoaXMubXRpKytdO1xuXG5cdC8qIFRlbXBlcmluZyAqL1xuXHR5IF49ICh5ID4+PiAxMSk7XG5cdHkgXj0gKHkgPDwgNykgJiAweDlkMmM1NjgwO1xuXHR5IF49ICh5IDw8IDE1KSAmIDB4ZWZjNjAwMDA7XG5cdHkgXj0gKHkgPj4+IDE4KTtcblxuXHRyZXR1cm4geSA+Pj4gMDtcbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwweDdmZmZmZmZmXS1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9pbnQzMSAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW50MzEgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuICh0aGlzLnJhbmRvbV9pbnQoKT4+PjEpO1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDFdLXJlYWwtaW50ZXJ2YWwgKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfcmVhbDEgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2luY2wgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuIHRoaXMucmFuZG9tX2ludCgpKigxLjAvNDI5NDk2NzI5NS4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyLTEgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwxKS1yZWFsLWludGVydmFsICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbSA9IGZ1bmN0aW9uKCkge1xuXHRyZXR1cm4gdGhpcy5yYW5kb21faW50KCkqKDEuMC80Mjk0OTY3Mjk2LjApO1xuXHQvKiBkaXZpZGVkIGJ5IDJeMzIgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiAoMCwxKS1yZWFsLWludGVydmFsICovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlYWwzICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9leGNsID0gZnVuY3Rpb24oKSB7XG5cdHJldHVybiAodGhpcy5yYW5kb21faW50KCkgKyAwLjUpKigxLjAvNDI5NDk2NzI5Ni4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyICovXG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMSkgd2l0aCA1My1iaXQgcmVzb2x1dGlvbiovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlczUzICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9sb25nID0gZnVuY3Rpb24oKSB7XG5cdHZhciBhPXRoaXMucmFuZG9tX2ludCgpPj4+NSwgYj10aGlzLnJhbmRvbV9pbnQoKT4+PjY7XG5cdHJldHVybihhKjY3MTA4ODY0LjArYikqKDEuMC85MDA3MTk5MjU0NzQwOTkyLjApO1xufVxuXG4vKiBUaGVzZSByZWFsIHZlcnNpb25zIGFyZSBkdWUgdG8gSXNha3UgV2FkYSwgMjAwMi8wMS8wOSBhZGRlZCAqL1xuXG5tb2R1bGUuZXhwb3J0cyA9IE1lcnNlbm5lVHdpc3RlcjtcbiIsICIvLyBpdm0gZG9lbnMndCBoYXZlIGEgY3J5cHRvIGltcGxlbWVudGF0aW9uLiBzaW5jZSB3ZSBicm93c2VyaWZ5IG1vZHVsZXMgYWxyZWFkeSwgdGhpcyBzaGltIGltcGxlbWVudHMgdGhlIGJyb3dzZXIgY3J5cHRvIGludGVyZmFjZS5cbi8vIGluc3BpcmVkIGJ5IGh0dHBzOi8vZ2l0aHViLmNvbS9rdW1hdmlzL3BvbHlmaWxsLWNyeXB0by5nZXRyYW5kb212YWx1ZXMvYmxvYi9tYXN0ZXIvaW5kZXguanNcblxudmFyIE1lcnNlbm5lVHdpc3RlciA9IHJlcXVpcmUoJ21lcnNlbm5lLXR3aXN0ZXInKTtcblxudmFyIHR3aXN0ZXIgPSBuZXcgTWVyc2VubmVUd2lzdGVyKE1hdGgucmFuZG9tKCkgKiBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUik7XG5cbmZ1bmN0aW9uIGdldFJhbmRvbVZhbHVlcyhhYnYpIHtcbiAgdmFyIGwgPSBhYnYubGVuZ3RoO1xuICB3aGlsZSAobC0tKSB7XG4gICAgYWJ2W2xdID0gTWF0aC5mbG9vcihyYW5kb21GbG9hdCgpICogMjU2KTtcbiAgfVxuICByZXR1cm4gYWJ2O1xufVxuXG5mdW5jdGlvbiByYW5kb21GbG9hdCgpIHtcbiAgcmV0dXJuIHR3aXN0ZXIucmFuZG9tKCk7XG59XG5cbmV4cG9ydCBjb25zdCBjcnlwdG8gPSB7XG4gIGdldFJhbmRvbVZhbHVlcyxcbn07XG5cbi8vIGVzYnVpbGQgaXNuJ3QgaW5qZWN0aW5nIHRoZSBzaGltIGV4cG9ydHMgaW50byBnbG9iYWwuIGluIHRoaXMgcGFydGljdWxhciBjYXNlLCBjcnlwdG9cbi8vIGxpYnJhcnkgaXMgdXN1YWxseSB1c2VkIGFzIGdsb2JhbC5jcnlwdG8gd2hpY2ggcmV0dXJucyB1bmRlZmluZWQgb3RoZXJ3aXNlLlxuLy9cbi8vIGFsdGVybmF0aXZlbHkgYSBmZXcgb3RoZXIgYXBwcm9hY2hlcyBhcmUgdHJpZWQ6XG4vLyAtIHNoaW0gZ2xvYmFsOiB3aGljaCBkb2Vzbid0IHdvcmsgd2l0aCBWTSBzb21laG93IHNpbmNlIHRoZSBWTSBtYW5hZ2VzIGNvbnRleHQuZ2xvYmFsIHdoaWNoXG4vLyAgIHNlZW1zIGEgZGlmZmVyZW50IG9iamVjdCBmcm9tIHRoZSBnbG9iYWwgaGVyZS4gY2F1c2luZyBtYW5pZmVzdCB0byBiZSB1bmRlZmluZWQuXG4vLyAtIHVzZSBlc2J1aWxkIGRlZmluZSBnbG9iYWwuY3J5cHRvOiBjcnlwdG8uIGRpZG4ndCB3b3JrLlxuLy8gLSBodHRwczovL2dpdGh1Yi5jb20vZXZhbncvZXNidWlsZC9pc3N1ZXMvMjk2IERpZG4ndCB3b3JrIHNpbmNlIHdlIGJhbm5lZCBldmFsIGluIFZNLlxuLy9cbi8vIExhc3RseSwgd2UgY2FuIG1vdmUgdGhpcyBzaGltIHRvIHRodW5rIGJ1bmRsZSBhbmQgcmVnaXN0ZXIgaXQgaW50byBnbG9iYWwgZnJvbSB0aGUgdGh1bmsgYnVuZGxlLlxuLy8gSXQgaGFzIHRoZSBzYW1lIHNpZGUgZWZmZWN0IG9mIHRoZSBzaGltIHRob3VnaC5cbi8vXG4vLyBwbGVhc2Ugbm90ZSB0aGF0IHRoaXMgY2F1c2VzIGEgZ2xvYmFsIGxlYWsgYW5kIG5lZWRzIGJlIGlnbm9yZWQgaW4gc29tZSBjb25maWdzLlxuLy8gTm9kZSAxOSBoYXMgbmF0aXZlIHN1cHBvcnQgZm9yIHRoZSBjcnlwdG8gbW9kdWxlLlxuaWYgKCFnbG9iYWwuY3J5cHRvPy5nZXRSYW5kb21WYWx1ZXMpIHtcbiAgZ2xvYmFsLmNyeXB0byA9IGNyeXB0bztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuSHR0cFN0YXR1c0NvZGUgPSBleHBvcnRzLlN5bmNJbnRlcnZhbCA9IGV4cG9ydHMuUXVvdGFMaW1pdFR5cGUgPSBleHBvcnRzLkZlYXR1cmVTZXQgPSBleHBvcnRzLlJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyA9IGV4cG9ydHMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSBleHBvcnRzLlBvc3RTZXR1cFR5cGUgPSBleHBvcnRzLkF1dGhlbnRpY2F0aW9uVHlwZSA9IGV4cG9ydHMuUGFja0NhdGVnb3J5ID0gdm9pZCAwO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICovXG52YXIgUGFja0NhdGVnb3J5O1xuKGZ1bmN0aW9uIChQYWNrQ2F0ZWdvcnkpIHtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJDUk1cIl0gPSBcIkNSTVwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkNhbGVuZGFyXCJdID0gXCJDYWxlbmRhclwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkNvbW11bmljYXRpb25cIl0gPSBcIkNvbW11bmljYXRpb25cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJEYXRhU3RvcmFnZVwiXSA9IFwiRGF0YVN0b3JhZ2VcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJEZXNpZ25cIl0gPSBcIkRlc2lnblwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkZpbmFuY2lhbFwiXSA9IFwiRmluYW5jaWFsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiRnVuXCJdID0gXCJGdW5cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJHZW9cIl0gPSBcIkdlb1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIklUXCJdID0gXCJJVFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIk1hdGhlbWF0aWNzXCJdID0gXCJNYXRoZW1hdGljc1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIk9yZ2FuaXphdGlvblwiXSA9IFwiT3JnYW5pemF0aW9uXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiUmVjcnVpdGluZ1wiXSA9IFwiUmVjcnVpdGluZ1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNob3BwaW5nXCJdID0gXCJTaG9wcGluZ1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNvY2lhbFwiXSA9IFwiU29jaWFsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiU3BvcnRzXCJdID0gXCJTcG9ydHNcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJUcmF2ZWxcIl0gPSBcIlRyYXZlbFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIldlYXRoZXJcIl0gPSBcIldlYXRoZXJcIjtcbn0pKFBhY2tDYXRlZ29yeSB8fCAoZXhwb3J0cy5QYWNrQ2F0ZWdvcnkgPSBQYWNrQ2F0ZWdvcnkgPSB7fSkpO1xuLyoqXG4gKiBBdXRoZW50aWNhdGlvbiB0eXBlcyBzdXBwb3J0ZWQgYnkgQ29kYSBQYWNrcy5cbiAqXG4gKiBAc2VlIFtBdXRoZW50aWNhdGluZyB3aXRoIG90aGVyIHNlcnZpY2VzXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9iYXNpY3MvYXV0aGVudGljYXRpb24vKVxuICogQHNlZSBbQXV0aGVudGljYXRpb24gc2FtcGxlc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9zYW1wbGVzL3RvcGljL2F1dGhlbnRpY2F0aW9uLylcbiAqL1xudmFyIEF1dGhlbnRpY2F0aW9uVHlwZTtcbihmdW5jdGlvbiAoQXV0aGVudGljYXRpb25UeXBlKSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoaXMgcGFjayBkb2VzIG5vdCB1c2UgYXV0aGVudGljYXRpb24uIFlvdSBtYXkgYWxzbyBvbWl0IGFuIGF1dGhlbnRpY2F0aW9uIGRlY2xhcmF0aW9uIGVudGlyZWx5LlxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk5vbmVcIl0gPSBcIk5vbmVcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYW4gSFRUUCBoZWFkZXIgb2YgdGhlIGZvcm0gYEF1dGhvcml6YXRpb246IEJlYXJlciA8dG9rZW4+YC5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEhlYWRlckJlYXJlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiSGVhZGVyQmVhcmVyVG9rZW5cIl0gPSBcIkhlYWRlckJlYXJlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGFuIEhUVFAgaGVhZGVyIHdpdGggYSBjdXN0b20gbmFtZSBhbmQgdG9rZW4gcHJlZml4IHRoYXQgeW91IHNwZWNpZnkuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDdXN0b21IZWFkZXJUb2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkN1c3RvbUhlYWRlclRva2VuXCJdID0gXCJDdXN0b21IZWFkZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBtdWx0aXBsZSBIVFRQIGhlYWRlcnMgdGhhdCB5b3Ugc3BlY2lmeS5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIE11bHRpSGVhZGVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJNdWx0aUhlYWRlclRva2VuXCJdID0gXCJNdWx0aUhlYWRlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGEgdG9rZW4gdGhhdCBpcyBwYXNzZWQgYXMgYSBVUkwgcGFyYW1ldGVyIHdpdGggZWFjaCByZXF1ZXN0LCBlLmcuXG4gICAgICogYGh0dHBzOi8vZXhhbXBsZS5jb20vYXBpP3BhcmFtTmFtZT10b2tlbmAuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBRdWVyeVBhcmFtVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJRdWVyeVBhcmFtVG9rZW5cIl0gPSBcIlF1ZXJ5UGFyYW1Ub2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBtdWx0aXBsZSB0b2tlbnMsIGVhY2ggcGFzc2VkIGFzIGEgZGlmZmVyZW50IFVSTCBwYXJhbWV0ZXIsIGUuZy5cbiAgICAgKiBgaHR0cHM6Ly9leGFtcGxlLmNvbS9hcGk/cGFyYW0xPXRva2VuMSZwYXJhbTI9dG9rZW4yYFxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgTXVsdGlRdWVyeVBhcmFtVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJNdWx0aVF1ZXJ5UGFyYW1Ub2tlblwiXSA9IFwiTXVsdGlRdWVyeVBhcmFtVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgT0F1dGgyLiBUaGlzIGlzIHRoZSBtb3N0IGNvbW1vbiB0eXBlIG9mIE9BdXRoMiwgd2hpY2ggaW52b2x2ZXMgdGhlIHVzZXIgYXBwcm92aW5nIGFjY2VzcyB0b1xuICAgICAqIHRoZWlyIGFjY291bnQgYmVmb3JlIGJlaW5nIGdyYW50ZWQgYSB0b2tlbi5cbiAgICAgKiBUaGUgQVBJIG11c3QgdXNlIGEgKGxhcmdlbHkpIHN0YW5kYXJkcy1jb21wbGlhbnQgaW1wbGVtZW50YXRpb24gb2YgT0F1dGgyLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgT0F1dGgyQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiT0F1dGgyXCJdID0gXCJPQXV0aDJcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgT0F1dGgyIGNsaWVudCBjcmVkZW50aWFscy4gVGhpcyBpcyBhIGxlc3MgY29tbW9uIHR5cGUgb2YgT0F1dGgyLFxuICAgICAqIHdoaWNoIGludm9sdmVzIGV4Y2hhbmdpbmcgYSBjbGllbnQgSUQgYW5kIHNlY3JldCBmb3IgYSB0ZW1wb3JhcnkgYWNjZXNzIHRva2VuLlxuICAgICAqXG4gICAgICogQHNlZSBbT0F1dGgyIGNsaWVudCBjcmVkZW50aWFscyBzcGVjXShodHRwczovL29hdXRoLm5ldC8yL2dyYW50LXR5cGVzL2NsaWVudC1jcmVkZW50aWFscy8pXG4gICAgICogQHNlZSB7QGxpbmsgT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHN9XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHNcIl0gPSBcIk9BdXRoMkNsaWVudENyZWRlbnRpYWxzXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIEhUVFAgQmFzaWMgYXV0aG9yaXphdGlvbi4gVGhlIHVzZXIgcHJvdmlkZXMgYSB1c2VybmFtZSBhbmQgcGFzc3dvcmRcbiAgICAgKiAoc29tZXRpbWVzIG9wdGlvbmFsKSB3aGljaCBhcmUgaW5jbHVkZWQgYXMgYW4gSFRUUCBoZWFkZXIgYWNjb3JkaW5nIHRvIHRoZSBCYXNpYyBhdXRoIHN0YW5kYXJkLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgV2ViQmFzaWNBdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJXZWJCYXNpY1wiXSA9IFwiV2ViQmFzaWNcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgaW4gYSBjdXN0b20gd2F5IGJ5IGhhdmluZyBvbmUgb3IgbW9yZSBhcmJpdHJhcnkgc2VjcmV0IHZhbHVlcyBpbnNlcnRlZCBpbnRvIHRoZSByZXF1ZXN0IFVSTCwgYm9keSxcbiAgICAgKiBoZWFkZXJzLCBvciB0aGUgZm9ybSBkYXRhIHVzaW5nIHRlbXBsYXRlIHJlcGxhY2VtZW50LiBBcHByb3ZhbCBmcm9tIENvZGEgaXMgcmVxdWlyZWQuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDdXN0b21BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJDdXN0b21cIl0gPSBcIkN1c3RvbVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB0byBBbWF6b24gV2ViIFNlcnZpY2VzIHVzaW5nIGFuIElBTSBhY2Nlc3Mga2V5IGlkICYgc2VjcmV0IGFjY2VzcyBrZXkgcGFpci5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEFXU0FjY2Vzc0tleUF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkFXU0FjY2Vzc0tleVwiXSA9IFwiQVdTQWNjZXNzS2V5XCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHRvIEFtYXpvbiBXZWIgU2VydmljZXMgYnkgYXNzdW1pbmcgYW4gSUFNIHJvbGUuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBBV1NBc3N1bWVSb2xlQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQVdTQXNzdW1lUm9sZVwiXSA9IFwiQVdTQXNzdW1lUm9sZVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBhIENvZGEgUkVTVCBBUEkgdG9rZW4sIHNlbnQgYXMgYW4gSFRUUCBoZWFkZXIuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDb2RhQXBpQmVhcmVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJDb2RhQXBpSGVhZGVyQmVhcmVyVG9rZW5cIl0gPSBcIkNvZGFBcGlIZWFkZXJCZWFyZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIE9ubHkgZm9yIHVzZSBieSBDb2RhLWF1dGhvcmVkIHBhY2tzLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgR29vZ2xlRG9tYWluV2lkZURlbGVnYXRpb25BdXRoZW50aWNhdGlvbn1cbiAgICAgKiBUT0RPKG5lYWwpOiBVbmhpZGUuXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkdvb2dsZURvbWFpbldpZGVEZWxlZ2F0aW9uXCJdID0gXCJHb29nbGVEb21haW5XaWRlRGVsZWdhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIE9ubHkgZm9yIHVzZSBieSBDb2RhLWF1dGhvcmVkIHBhY2tzLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgR29vZ2xlU2VydmljZUFjY291bnRBdXRoZW50aWNhdGlvbn1cbiAgICAgKiBUT0RPKG5lYWwpOiBVbmhpZGUuXG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkdvb2dsZVNlcnZpY2VBY2NvdW50XCJdID0gXCJHb29nbGVTZXJ2aWNlQWNjb3VudFwiO1xuICAgIC8qKlxuICAgICAqIE9ubHkgZm9yIHVzZSBieSBDb2RhLWF1dGhvcmVkIHBhY2tzLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgVmFyaW91c0F1dGhlbnRpY2F0aW9ufVxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJWYXJpb3VzXCJdID0gXCJWYXJpb3VzXCI7XG59KShBdXRoZW50aWNhdGlvblR5cGUgfHwgKGV4cG9ydHMuQXV0aGVudGljYXRpb25UeXBlID0gQXV0aGVudGljYXRpb25UeXBlID0ge30pKTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgcG9zdC1hY2NvdW50LXNldHVwIHN0ZXAgdHlwZXMuIFNlZSB7QGxpbmsgUG9zdFNldHVwfS5cbiAqL1xudmFyIFBvc3RTZXR1cFR5cGU7XG4oZnVuY3Rpb24gKFBvc3RTZXR1cFR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBTZWUge0BsaW5rIFNldEVuZHBvaW50fS5cbiAgICAgKi9cbiAgICBQb3N0U2V0dXBUeXBlW1wiU2V0RW5kcG9pbnRcIl0gPSBcIlNldEVuZFBvaW50XCI7XG59KShQb3N0U2V0dXBUeXBlIHx8IChleHBvcnRzLlBvc3RTZXR1cFR5cGUgPSBQb3N0U2V0dXBUeXBlID0ge30pKTtcbi8qKlxuICogV2hlcmUgdG8gcGFzcyB0aGUgY2xpZW50IGNyZWRlbnRpYWxzIChjbGllbnQgSUQgYW5kIGNsaWVudCBzZWNyZXQpIHdoZW4gbWFraW5nIHRoZSBPQXV0aDIgdG9rZW5cbiAqIGV4Y2hhbmdlIHJlcXVlc3QuIFVzZWQgaW4ge0BsaW5rIE9BdXRoMkF1dGhlbnRpY2F0aW9uLmNyZWRlbnRpYWxzTG9jYXRpb259LlxuICovXG52YXIgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb247XG4oZnVuY3Rpb24gKFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uKSB7XG4gICAgLyoqXG4gICAgICogQWxsb3cgQ29kYSB0byBkZXRlcm1pbmUgdGhpcyBhdXRvbWF0aWNhbGx5LiBDdXJyZW50bHkgdGhhdCBtZWFucyBDb2RhIHRyaWVzIHBhc3NpbmcgdGhlXG4gICAgICogY3JlZGVudGlhbHMgaW4gdGhlIGJvZHkgZmlyc3QsIGFuZCBpZiB0aGF0IGZhaWxzIHRoZW4gdHJpZXMgcGFzc2luZyB0aGVtIGluIHRoZSBBdXRob3JpemF0aW9uXG4gICAgICogaGVhZGVyLlxuICAgICAqL1xuICAgIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uW1wiQXV0b21hdGljXCJdID0gXCJBdXRvbWF0aWNcIjtcbiAgICAvKipcbiAgICAgKiBUaGUgY3JlZGVudGlhbHMgYXJlIHBhc3NlZCBpbiB0aGUgYm9keSBvZiB0aGUgcmVxdWVzdCwgZW5jb2RlZCBhc1xuICAgICAqIGBhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWRgIGFsb25nIHdpdGggdGhlIG90aGVyIHBhcmFtZXRlcnMuXG4gICAgICovXG4gICAgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25bXCJCb2R5XCJdID0gXCJCb2R5XCI7XG4gICAgLyoqXG4gICAgICogVGhlIGNyZWRlbnRpYWxzIGFyZSBwYXNzZWQgaW4gdGhlIEF1dGhvcml6YXRpb24gaGVhZGVyIHVzaW5nIHRoZSBgQmFzaWNgIHNjaGVtZS5cbiAgICAgKi9cbiAgICBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbltcIkF1dGhvcml6YXRpb25IZWFkZXJcIl0gPSBcIkF1dGhvcml6YXRpb25IZWFkZXJcIjtcbn0pKFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uIHx8IChleHBvcnRzLlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uID0gVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSB7fSkpO1xuLyoqXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXM7XG4oZnVuY3Rpb24gKFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcykge1xuICAgIC8qKlxuICAgICAqIFJlZmVyZW5jZXMgdGhlIGRlZmF1bHQgdXNlciBhdXRoZW50aWNhdGlvbiBvZiB0aGUgcGFjay5cbiAgICAgKi9cbiAgICBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXNbXCJEZWZhdWx0XCJdID0gXCJkZWZhdWx0VXNlckF1dGhlbnRpY2F0aW9uXCI7XG4gICAgLyoqXG4gICAgICogUmVmZXJlbmNlcyB0aGUgc3lzdGVtIGF1dGhlbnRpY2F0aW9uIG9mIHRoZSBwYWNrLlxuICAgICAqL1xuICAgIFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lc1tcIlN5c3RlbVwiXSA9IFwic3lzdGVtQXV0aGVudGljYXRpb25cIjtcbn0pKFJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyB8fCAoZXhwb3J0cy5SZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgPSBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgPSB7fSkpO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICogQGlnbm9yZVxuICovXG52YXIgRmVhdHVyZVNldDtcbihmdW5jdGlvbiAoRmVhdHVyZVNldCkge1xuICAgIEZlYXR1cmVTZXRbXCJCYXNpY1wiXSA9IFwiQmFzaWNcIjtcbiAgICBGZWF0dXJlU2V0W1wiUHJvXCJdID0gXCJQcm9cIjtcbiAgICBGZWF0dXJlU2V0W1wiVGVhbVwiXSA9IFwiVGVhbVwiO1xuICAgIEZlYXR1cmVTZXRbXCJFbnRlcnByaXNlXCJdID0gXCJFbnRlcnByaXNlXCI7XG59KShGZWF0dXJlU2V0IHx8IChleHBvcnRzLkZlYXR1cmVTZXQgPSBGZWF0dXJlU2V0ID0ge30pKTtcbi8qKlxuICogQGlnbm9yZVxuICogQGRlcHJlY2F0ZWRcbiAqL1xudmFyIFF1b3RhTGltaXRUeXBlO1xuKGZ1bmN0aW9uIChRdW90YUxpbWl0VHlwZSkge1xuICAgIFF1b3RhTGltaXRUeXBlW1wiQWN0aW9uXCJdID0gXCJBY3Rpb25cIjtcbiAgICBRdW90YUxpbWl0VHlwZVtcIkdldHRlclwiXSA9IFwiR2V0dGVyXCI7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJTeW5jXCJdID0gXCJTeW5jXCI7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJNZXRhZGF0YVwiXSA9IFwiTWV0YWRhdGFcIjtcbn0pKFF1b3RhTGltaXRUeXBlIHx8IChleHBvcnRzLlF1b3RhTGltaXRUeXBlID0gUXVvdGFMaW1pdFR5cGUgPSB7fSkpO1xuLyoqXG4gKiBAaWdub3JlXG4gKiBAZGVwcmVjYXRlZFxuICovXG52YXIgU3luY0ludGVydmFsO1xuKGZ1bmN0aW9uIChTeW5jSW50ZXJ2YWwpIHtcbiAgICBTeW5jSW50ZXJ2YWxbXCJNYW51YWxcIl0gPSBcIk1hbnVhbFwiO1xuICAgIFN5bmNJbnRlcnZhbFtcIkRhaWx5XCJdID0gXCJEYWlseVwiO1xuICAgIFN5bmNJbnRlcnZhbFtcIkhvdXJseVwiXSA9IFwiSG91cmx5XCI7XG4gICAgU3luY0ludGVydmFsW1wiRXZlcnlUZW5NaW51dGVzXCJdID0gXCJFdmVyeVRlbk1pbnV0ZXNcIjtcbn0pKFN5bmNJbnRlcnZhbCB8fCAoZXhwb3J0cy5TeW5jSW50ZXJ2YWwgPSBTeW5jSW50ZXJ2YWwgPSB7fSkpO1xudmFyIEh0dHBTdGF0dXNDb2RlO1xuKGZ1bmN0aW9uIChIdHRwU3RhdHVzQ29kZSkge1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiT2tcIl0gPSAyMDBdID0gXCJPa1wiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQ3JlYXRlZFwiXSA9IDIwMV0gPSBcIkNyZWF0ZWRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkFjY2VwdGVkXCJdID0gMjAyXSA9IFwiQWNjZXB0ZWRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vQ29udGVudFwiXSA9IDIwNF0gPSBcIk5vQ29udGVudFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTW92ZWRQZXJtYW5lbnRseVwiXSA9IDMwMV0gPSBcIk1vdmVkUGVybWFuZW50bHlcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlJlZGlyZWN0Rm91bmRcIl0gPSAzMDJdID0gXCJSZWRpcmVjdEZvdW5kXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJQZXJtYW5lbnRSZWRpcmVjdFwiXSA9IDMwOF0gPSBcIlBlcm1hbmVudFJlZGlyZWN0XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJCYWRSZXF1ZXN0XCJdID0gNDAwXSA9IFwiQmFkUmVxdWVzdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiVW5hdXRob3JpemVkXCJdID0gNDAxXSA9IFwiVW5hdXRob3JpemVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJQYXltZW50UmVxdWlyZWRcIl0gPSA0MDJdID0gXCJQYXltZW50UmVxdWlyZWRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkZvcmJpZGRlblwiXSA9IDQwM10gPSBcIkZvcmJpZGRlblwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTm90Rm91bmRcIl0gPSA0MDRdID0gXCJOb3RGb3VuZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTm90QWNjZXB0YWJsZVwiXSA9IDQwNl0gPSBcIk5vdEFjY2VwdGFibGVcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkNvbmZsaWN0XCJdID0gNDA5XSA9IFwiQ29uZmxpY3RcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkdvbmVcIl0gPSA0MTBdID0gXCJHb25lXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJQYXlsb2FkVG9vTGFyZ2VcIl0gPSA0MTNdID0gXCJQYXlsb2FkVG9vTGFyZ2VcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlVucHJvY2Vzc2FibGVFbnRpdHlcIl0gPSA0MjJdID0gXCJVbnByb2Nlc3NhYmxlRW50aXR5XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJMb2NrZWRcIl0gPSA0MjNdID0gXCJMb2NrZWRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkNsaWVudENsb3NlZFJlcXVlc3RcIl0gPSA0OTldID0gXCJDbGllbnRDbG9zZWRSZXF1ZXN0XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJOb3RJbXBsZW1lbnRlZFwiXSA9IDUwMV0gPSBcIk5vdEltcGxlbWVudGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJUb29NYW55UmVxdWVzdHNcIl0gPSA0MjldID0gXCJUb29NYW55UmVxdWVzdHNcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkludGVybmFsU2VydmVyXCJdID0gNTAwXSA9IFwiSW50ZXJuYWxTZXJ2ZXJcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkJhZEdhdGV3YXlcIl0gPSA1MDJdID0gXCJCYWRHYXRld2F5XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJTZXJ2aWNlVW5hdmFpbGFibGVcIl0gPSA1MDNdID0gXCJTZXJ2aWNlVW5hdmFpbGFibGVcIjtcbn0pKEh0dHBTdGF0dXNDb2RlIHx8IChleHBvcnRzLkh0dHBTdGF0dXNDb2RlID0gSHR0cFN0YXR1c0NvZGUgPSB7fSkpO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5UYWJsZVJvbGUgPSBleHBvcnRzLk9wdGlvbnNUeXBlID0gZXhwb3J0cy5GdXR1cmVMaXZlRGF0ZXMgPSBleHBvcnRzLlBhc3RMaXZlRGF0ZXMgPSBleHBvcnRzLkFsbFByZWNhbm5lZERhdGVzID0gZXhwb3J0cy5QcmVjYW5uZWREYXRlID0gZXhwb3J0cy5Gcm9tTm93RGF0ZVJhbmdlcyA9IGV4cG9ydHMuUGFzdExpdmVEYXRlUmFuZ2VzID0gZXhwb3J0cy5VbnRpbE5vd0RhdGVSYW5nZXMgPSBleHBvcnRzLlByZWNhbm5lZERhdGVSYW5nZSA9IGV4cG9ydHMuaXNTeW5jRXhlY3V0aW9uQ29udGV4dCA9IGV4cG9ydHMuSW52b2NhdGlvblNvdXJjZSA9IGV4cG9ydHMuSW52b2NhdGlvbkVycm9yVHlwZSA9IGV4cG9ydHMuUGVybWlzc2lvblN5bmNNb2RlID0gZXhwb3J0cy5WYWxpZEZldGNoTWV0aG9kcyA9IGV4cG9ydHMuTmV0d29ya0Nvbm5lY3Rpb24gPSBleHBvcnRzLkNvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGV4cG9ydHMuUGFyYW1ldGVyVHlwZUlucHV0TWFwID0gZXhwb3J0cy5QYXJhbWV0ZXJUeXBlID0gZXhwb3J0cy5maWxlQXJyYXkgPSBleHBvcnRzLmltYWdlQXJyYXkgPSBleHBvcnRzLmh0bWxBcnJheSA9IGV4cG9ydHMuZGF0ZUFycmF5ID0gZXhwb3J0cy5ib29sZWFuQXJyYXkgPSBleHBvcnRzLm51bWJlckFycmF5ID0gZXhwb3J0cy5zdHJpbmdBcnJheSA9IGV4cG9ydHMuaXNBcnJheVR5cGUgPSBleHBvcnRzLlR5cGUgPSB2b2lkIDA7XG4vKipcbiAqIE1hcmtlcnMgdXNlZCBpbnRlcm5hbGx5IHRvIHJlcHJlc2VudCBkYXRhIHR5cGVzIGZvciBwYXJhbWV0ZXJzIGFuZCByZXR1cm4gdmFsdWVzLlxuICogSXQgc2hvdWxkIG5vdCBiZSBuZWNlc3NhcnkgdG8gZXZlciB1c2UgdGhlc2UgdmFsdWVzIGRpcmVjdGx5LlxuICpcbiAqIFdoZW4gZGVmaW5pbmcgYSBwYXJhbWV0ZXIsIHVzZSB7QGxpbmsgUGFyYW1ldGVyVHlwZX0uIFdoZW4gZGVmaW5pbmdcbiAqIGEgZm9ybXVsYSByZXR1cm4gdmFsdWUsIG9yIHByb3BlcnRpZXMgd2l0aGluIGFuIG9iamVjdCByZXR1cm4gdmFsdWUsXG4gKiB1c2Uge0BsaW5rIFZhbHVlVHlwZX0uXG4gKi9cbnZhciBUeXBlO1xuKGZ1bmN0aW9uIChUeXBlKSB7XG4gICAgVHlwZVtUeXBlW1wic3RyaW5nXCJdID0gMF0gPSBcInN0cmluZ1wiO1xuICAgIFR5cGVbVHlwZVtcIm51bWJlclwiXSA9IDFdID0gXCJudW1iZXJcIjtcbiAgICBUeXBlW1R5cGVbXCJvYmplY3RcIl0gPSAyXSA9IFwib2JqZWN0XCI7XG4gICAgVHlwZVtUeXBlW1wiYm9vbGVhblwiXSA9IDNdID0gXCJib29sZWFuXCI7XG4gICAgVHlwZVtUeXBlW1wiZGF0ZVwiXSA9IDRdID0gXCJkYXRlXCI7XG4gICAgVHlwZVtUeXBlW1wiaHRtbFwiXSA9IDVdID0gXCJodG1sXCI7XG4gICAgVHlwZVtUeXBlW1wiaW1hZ2VcIl0gPSA2XSA9IFwiaW1hZ2VcIjtcbiAgICBUeXBlW1R5cGVbXCJmaWxlXCJdID0gN10gPSBcImZpbGVcIjtcbiAgICBUeXBlW1R5cGVbXCJtYXJrZG93blwiXSA9IDhdID0gXCJtYXJrZG93blwiO1xufSkoVHlwZSB8fCAoZXhwb3J0cy5UeXBlID0gVHlwZSA9IHt9KSk7XG5mdW5jdGlvbiBpc0FycmF5VHlwZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai50eXBlID09PSAnYXJyYXknICYmIHR5cGVvZiBvYmouaXRlbXMgPT09ICdudW1iZXInO1xufVxuZXhwb3J0cy5pc0FycmF5VHlwZSA9IGlzQXJyYXlUeXBlO1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLnN0cmluZ0FycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuc3RyaW5nLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5udW1iZXJBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLm51bWJlcixcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuYm9vbGVhbkFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuYm9vbGVhbixcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuZGF0ZUFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuZGF0ZSxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuaHRtbEFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuaHRtbCxcbn07XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuaW1hZ2VBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmltYWdlLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5maWxlQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5maWxlLFxufTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgdHlwZXMgb2YgZm9ybXVsYSBwYXJhbWV0ZXJzLiBUaGVzZSBkZXNjcmliZSBDb2RhIHZhbHVlIHR5cGVzIChhcyBvcHBvc2VkIHRvIEphdmFTY3JpcHQgdmFsdWUgdHlwZXMpLlxuICovXG52YXIgUGFyYW1ldGVyVHlwZTtcbihmdW5jdGlvbiAoUGFyYW1ldGVyVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSB0ZXh0IHZhbHVlLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTdHJpbmdcIl0gPSBcInN0cmluZ1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBudW1iZXIgdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk51bWJlclwiXSA9IFwibnVtYmVyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIGJvb2xlYW4gdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgZGF0ZSB2YWx1ZSAod2hpY2ggaW5jbHVkZXMgdGltZSBhbmQgZGF0ZXRpbWUgdmFsdWVzKS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSByaWNoIHRleHQgdmFsdWUgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIEhUTUwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgaW1hZ2UuIFRoZSBwYWNrIGlzIHBhc3NlZCBhbiBpbWFnZSBVUkwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkltYWdlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBmaWxlLiBUaGUgcGFjayBpcyBwYXNzZWQgYSBmaWxlIFVSTC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRmlsZVwiXSA9IFwiZmlsZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSByaWNoIHRleHQgdmFsdWUgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIE1hcmtkb3duLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSB0ZXh0IHZhbHVlcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3RyaW5nQXJyYXlcIl0gPSBcInN0cmluZ0FycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIFN0cmluZ0FycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZVN0cmluZ0FycmF5XCJdID0gXCJzcGFyc2VTdHJpbmdBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIG51bWJlciB2YWx1ZXMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk51bWJlckFycmF5XCJdID0gXCJudW1iZXJBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBOdW1iZXJBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VOdW1iZXJBcnJheVwiXSA9IFwic3BhcnNlTnVtYmVyQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBib29sZWFuIHZhbHVlcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiQm9vbGVhbkFycmF5XCJdID0gXCJib29sZWFuQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgQm9vbGVhbkFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUJvb2xlYW5BcnJheVwiXSA9IFwic3BhcnNlQm9vbGVhbkFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgZGF0ZSB2YWx1ZXMgKHdoaWNoIGluY2x1ZGVzIHRpbWUgYW5kIGRhdGV0aW1lIHZhbHVlcykuXG4gICAgICpcbiAgICAgKiBDdXJyZW50bHksIHdoZW4gc3VjaCBhIHBhcmFtZXRlciBpcyB1c2VkIHdpdGggYSBzeW5jIHRhYmxlIGZvcm11bGEgb3IgYW4gYWN0aW9uIGZvcm11bGFcbiAgICAgKiAoe0BsaW5rIEJhc2VGb3JtdWxhRGVmLmlzQWN0aW9ufSksIHdoaWNoIHdpbGwgZ2VuZXJhdGUgYSBidWlsZGVyIFVJIGZvciBzZWxlY3RpbmcgcGFyYW1ldGVycywgYSBkYXRlIGFycmF5XG4gICAgICogcGFyYW1ldGVyIHdpbGwgYWx3YXlzIHJlbmRlciBhcyBhIGRhdGUgcmFuZ2Ugc2VsZWN0b3IuIEEgZGF0ZSByYW5nZSB3aWxsIGFsd2F5cyBiZSBwYXNzZWQgdG8gYSBwYWNrIGZvcm11bGFcbiAgICAgKiBhcyBhIGxpc3Qgb2YgdHdvIGVsZW1lbnRzLCB0aGUgYmVnaW5uaW5nIG9mIHRoZSByYW5nZSBhbmQgdGhlIGVuZCBvZiB0aGUgcmFuZ2UuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkRhdGVBcnJheVwiXSA9IFwiZGF0ZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIERhdGVBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VEYXRlQXJyYXlcIl0gPSBcInNwYXJzZURhdGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHJpY2ggdGV4dCB2YWx1ZXMgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIEhUTUwuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkh0bWxBcnJheVwiXSA9IFwiaHRtbEFycmF5YFwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBIdG1sQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlSHRtbEFycmF5XCJdID0gXCJzcGFyc2VIdG1sQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBpbWFnZSB2YWx1ZXMuIFRoZSBwYWNrIGlzIHBhc3NlZCBhIGxpc3Qgb2YgaW1hZ2UgVVJMcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiSW1hZ2VBcnJheVwiXSA9IFwiaW1hZ2VBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBJbWFnZUFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUltYWdlQXJyYXlcIl0gPSBcInNwYXJzZUltYWdlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBmaWxlIHZhbHVlcy4gVGhlIHBhY2sgaXMgcGFzc2VkIGEgbGlzdCBvZiBmaWxlIFVSTHMuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIkZpbGVBcnJheVwiXSA9IFwiZmlsZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIEZpbGVBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VGaWxlQXJyYXlcIl0gPSBcInNwYXJzZUZpbGVBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHJpY2ggdGV4dCB2YWx1ZXMgdGhhdCBzaG91bGQgYmUgcGFzc2VkIHRvIHRoZSBwYWNrIGFzIE1hcmtkb3duLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJNYXJrZG93bkFycmF5XCJdID0gXCJtYXJrZG93bkFycmF5YFwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBNYXJrZG93bkFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZU1hcmtkb3duQXJyYXlcIl0gPSBcInNwYXJzZU1hcmtkb3duQXJyYXlcIjtcbn0pKFBhcmFtZXRlclR5cGUgfHwgKGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IFBhcmFtZXRlclR5cGUgPSB7fSkpO1xuZXhwb3J0cy5QYXJhbWV0ZXJUeXBlSW5wdXRNYXAgPSB7XG4gICAgW1BhcmFtZXRlclR5cGUuU3RyaW5nXTogVHlwZS5zdHJpbmcsXG4gICAgW1BhcmFtZXRlclR5cGUuTnVtYmVyXTogVHlwZS5udW1iZXIsXG4gICAgW1BhcmFtZXRlclR5cGUuQm9vbGVhbl06IFR5cGUuYm9vbGVhbixcbiAgICBbUGFyYW1ldGVyVHlwZS5EYXRlXTogVHlwZS5kYXRlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkh0bWxdOiBUeXBlLmh0bWwsXG4gICAgW1BhcmFtZXRlclR5cGUuSW1hZ2VdOiBUeXBlLmltYWdlLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkZpbGVdOiBUeXBlLmZpbGUsXG4gICAgW1BhcmFtZXRlclR5cGUuTWFya2Rvd25dOiBUeXBlLm1hcmtkb3duLFxuICAgIFtQYXJhbWV0ZXJUeXBlLlN0cmluZ0FycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5zdHJpbmcgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5OdW1iZXJBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubnVtYmVyIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuQm9vbGVhbkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5ib29sZWFuIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuRGF0ZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5kYXRlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuSHRtbEFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5odG1sIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuSW1hZ2VBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaW1hZ2UgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5GaWxlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmZpbGUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5NYXJrZG93bkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5tYXJrZG93biB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZVN0cmluZ0FycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5zdHJpbmcsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VOdW1iZXJBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUubnVtYmVyLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlQm9vbGVhbkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5ib29sZWFuLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlRGF0ZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5kYXRlLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlSHRtbEFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5odG1sLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlSW1hZ2VBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuaW1hZ2UsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VGaWxlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmZpbGUsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VNYXJrZG93bkFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5tYXJrZG93biwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxufTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgcmVxdWlyZW1lbnQgc3RhdGVzIGZvciB3aGV0aGVyIGEgZ2l2ZW4gZm9ybXVsYSBvciBzeW5jIHRhYmxlIHJlcXVpcmVzXG4gKiBhIGNvbm5lY3Rpb24gKGFjY291bnQpIHRvIHVzZS5cbiAqL1xudmFyIENvbm5lY3Rpb25SZXF1aXJlbWVudDtcbihmdW5jdGlvbiAoQ29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoaXMgYnVpbGRpbmcgYmxvY2sgZG9lcyBub3QgbWFrZSB1c2Ugb2YgYW4gYWNjb3VudC5cbiAgICAgKi9cbiAgICBDb25uZWN0aW9uUmVxdWlyZW1lbnRbXCJOb25lXCJdID0gXCJub25lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoYXQgdGhpcyBidWlsZGluZyBibG9jayBjYW4gYmUgdXNlZCB3aXRoIG9yIHdpdGhvdXQgYW4gYWNjb3VudC5cbiAgICAgKlxuICAgICAqIEFuIG9wdGlvbmFsIHBhcmFtZXRlciB3aWxsIGJlIGFkZGVkIHRvIHRoZSBmb3JtdWxhIChvciBzeW5jIGZvcm11bGEpIGZvciB0aGUgY2FsbGluZyB1c2VyXG4gICAgICogdG8gc3BlY2lmeSBhbiBhY2NvdW50IHRvIHVzZS5cbiAgICAgKi9cbiAgICBDb25uZWN0aW9uUmVxdWlyZW1lbnRbXCJPcHRpb25hbFwiXSA9IFwib3B0aW9uYWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhhdCB0aGlzIGJ1aWxkaW5nIGJsb2NrIG11c3QgYmUgdXNlZCB3aXRoIGFuIGFjY291bnQuXG4gICAgICpcbiAgICAgKiBBIHJlcXVpcmVkIHBhcmFtZXRlciB3aWxsIGJlIGFkZGVkIHRvIHRoZSBmb3JtdWxhIChvciBzeW5jIGZvcm11bGEpIGZvciB0aGUgY2FsbGluZyB1c2VyXG4gICAgICogdG8gc3BlY2lmeSBhbiBhY2NvdW50IHRvIHVzZS5cbiAgICAgKi9cbiAgICBDb25uZWN0aW9uUmVxdWlyZW1lbnRbXCJSZXF1aXJlZFwiXSA9IFwicmVxdWlyZWRcIjtcbn0pKENvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCAoZXhwb3J0cy5Db25uZWN0aW9uUmVxdWlyZW1lbnQgPSBDb25uZWN0aW9uUmVxdWlyZW1lbnQgPSB7fSkpO1xuLyoqIEBkZXByZWNhdGVkIHVzZSBgQ29ubmVjdGlvblJlcXVpcmVtZW50YCBpbnN0ZWFkICovXG52YXIgTmV0d29ya0Nvbm5lY3Rpb247XG4oZnVuY3Rpb24gKE5ldHdvcmtDb25uZWN0aW9uKSB7XG4gICAgTmV0d29ya0Nvbm5lY3Rpb25bXCJOb25lXCJdID0gXCJub25lXCI7XG4gICAgTmV0d29ya0Nvbm5lY3Rpb25bXCJPcHRpb25hbFwiXSA9IFwib3B0aW9uYWxcIjtcbiAgICBOZXR3b3JrQ29ubmVjdGlvbltcIlJlcXVpcmVkXCJdID0gXCJyZXF1aXJlZFwiO1xufSkoTmV0d29ya0Nvbm5lY3Rpb24gfHwgKGV4cG9ydHMuTmV0d29ya0Nvbm5lY3Rpb24gPSBOZXR3b3JrQ29ubmVjdGlvbiA9IHt9KSk7XG4vKiogVGhlIEhUVFAgbWV0aG9kcyAodmVyYnMpIHN1cHBvcnRlZCBieSB0aGUgZmV0Y2hlci4gKi9cbmV4cG9ydHMuVmFsaWRGZXRjaE1ldGhvZHMgPSBbJ0dFVCcsICdQQVRDSCcsICdQT1NUJywgJ1BVVCcsICdERUxFVEUnLCAnSEVBRCddO1xuLyoqXG4gKiBUT0RPKHBhdHJpY2spOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgUGVybWlzc2lvblN5bmNNb2RlO1xuKGZ1bmN0aW9uIChQZXJtaXNzaW9uU3luY01vZGUpIHtcbiAgICBQZXJtaXNzaW9uU3luY01vZGVbXCJQZXJzb25hbFwiXSA9IFwiUGVyc29uYWxcIjtcbiAgICBQZXJtaXNzaW9uU3luY01vZGVbXCJQZXJtaXNzaW9uQXdhcmVcIl0gPSBcIlBlcm1pc3Npb25Bd2FyZVwiO1xufSkoUGVybWlzc2lvblN5bmNNb2RlIHx8IChleHBvcnRzLlBlcm1pc3Npb25TeW5jTW9kZSA9IFBlcm1pc3Npb25TeW5jTW9kZSA9IHt9KSk7XG52YXIgSW52b2NhdGlvbkVycm9yVHlwZTtcbihmdW5jdGlvbiAoSW52b2NhdGlvbkVycm9yVHlwZSkge1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJUaW1lb3V0XCJdID0gXCJUaW1lb3V0XCI7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIlJlc3BvbnNlVG9vTGFyZ2VcIl0gPSBcIlJlc3BvbnNlVG9vTGFyZ2VcIjtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiSHR0cFN0YXR1c0Vycm9yXCJdID0gXCJIdHRwU3RhdHVzRXJyb3JcIjtcbiAgICAvKipcbiAgICAgKiBDb3VsZCBtZWFuIDNyZCBwYXJ0eSBBUEkgcmF0ZSBsaW1pdCBvciBhIHJhdGUgbGltaXQgaW1wb3NlZCBieSBDb2RhLlxuICAgICAqL1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJSYXRlTGltaXRFeGNlZWRlZFwiXSA9IFwiUmF0ZUxpbWl0RXhjZWVkZWRcIjtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiVW5rbm93blwiXSA9IFwiVW5rbm93blwiO1xufSkoSW52b2NhdGlvbkVycm9yVHlwZSB8fCAoZXhwb3J0cy5JbnZvY2F0aW9uRXJyb3JUeXBlID0gSW52b2NhdGlvbkVycm9yVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRPRE8ocGF0cmljayk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBJbnZvY2F0aW9uU291cmNlO1xuKGZ1bmN0aW9uIChJbnZvY2F0aW9uU291cmNlKSB7XG4gICAgSW52b2NhdGlvblNvdXJjZVtcIkJyYWluXCJdID0gXCJCcmFpblwiO1xuICAgIEludm9jYXRpb25Tb3VyY2VbXCJEb2NcIl0gPSBcIkRvY1wiO1xuICAgIEludm9jYXRpb25Tb3VyY2VbXCJOYXRpdmVJbnRlZ3JhdGlvblwiXSA9IFwiTmF0aXZlSW50ZWdyYXRpb25cIjtcbn0pKEludm9jYXRpb25Tb3VyY2UgfHwgKGV4cG9ydHMuSW52b2NhdGlvblNvdXJjZSA9IEludm9jYXRpb25Tb3VyY2UgPSB7fSkpO1xuLyoqXG4gKiBBIGZ1bmN0aW9uIHRvIGNoZWNrIGlmIGEgZ2l2ZW4ge0BsaW5rIEV4ZWN1dGlvbkNvbnRleHR9IGlzIGEge0BsaW5rIFN5bmNFeGVjdXRpb25Db250ZXh0fS5cbiAqL1xuZnVuY3Rpb24gaXNTeW5jRXhlY3V0aW9uQ29udGV4dChjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNvbnRleHQuaGFzT3duUHJvcGVydHkoJ3N5bmMnKSAmJiBjb250ZXh0Lmhhc093blByb3BlcnR5KCdzeW5jU3RhdGVTZXJ2aWNlJyk7XG59XG5leHBvcnRzLmlzU3luY0V4ZWN1dGlvbkNvbnRleHQgPSBpc1N5bmNFeGVjdXRpb25Db250ZXh0O1xuLy8gQSBtYXBwaW5nIGV4aXN0cyBpbiBjb2RhIHRoYXQgYWxsb3dzIHRoZXNlIHRvIHNob3cgdXAgaW4gdGhlIFVJLlxuLy8gSWYgYWRkaW5nIG5ldyB2YWx1ZXMgaGVyZSwgYWRkIHRoZW0gdG8gdGhhdCBtYXBwaW5nIGFuZCB2aWNlIHZlcnNhLlxuLyoqXG4gKiBTcGVjaWFsIFwibGl2ZVwiIGRhdGUgcmFuZ2UgdmFsdWVzIHRoYXQgY2FuIGJlIHVzZWQgYXMgdGhlIHtAbGluayBQYXJhbURlZi5zdWdnZXN0ZWRWYWx1ZX1cbiAqIGZvciBhIGRhdGUgYXJyYXkgcGFyYW1ldGVyLlxuICpcbiAqIERhdGUgYXJyYXkgcGFyYW1ldGVycyBhcmUgbWVhbnQgdG8gcmVwcmVzZW50IGRhdGUgcmFuZ2VzLiBBIGRhdGUgcmFuZ2UgY2FuXG4gKiBiZSBhIGZpeGVkIHJhbmdlLCBlLmcuIEFwcmlsIDEsIDIwMjAgLSBNYXkgMTUsIDIwMjAsIG9yIGl0IGNhbiBiZSBhIFwibGl2ZVwiXG4gKiByYW5nZSwgbGlrZSBcImxhc3QgMzAgZGF5c1wiLlxuICpcbiAqIEF0IGV4ZWN1dGlvbiB0aW1lLCBhIGRhdGUgcmFuZ2Ugd2lsbCBhbHdheXMgYmUgcGFzc2VkIHRvIGEgcGFjayBhcyBhblxuICogYXJyYXkgb2YgdHdvIHNwZWNpZmljIGRhdGVzLCBidXQgZm9yIG1hbnkgdXNlIGNhc2VzLCBpdCBpcyBuZWNlc3NhcnlcbiAqIHRvIHByb3ZpZGUgYSBkZWZhdWx0IHZhbHVlIHRoYXQgaXMgYSBcImxpdmVcIiByYW5nZSByYXRoZXIgdGhhbiBoYXJkY29kZWRcbiAqIG9uZS4gRm9yIGV4YW1wbGUsIGlmIHlvdXIgcGFjayBoYXMgYSB0YWJsZSB0aGF0IHN5bmNzIHJlY2VudCBlbWFpbHMsXG4gKiB5b3UgbWlnaHQgd2FudCB0byBoYXZlIGEgZGF0ZSByYW5nZSBwYXJhbWV0ZXIgdGhhdCBkZWZhdWx0IHRvXG4gKiBcImxhc3QgNyBkYXlzXCIuIERlZmF1bHRpbmcgdG8gYSBoYXJkY29kZWQgZGF0ZSByYW5nZSB3b3VsZCBub3QgYmUgdXNlZnVsXG4gKiBhbmQgcmVxdWlyaW5nIHRoZSB1c2VyIHRvIGFsd2F5cyBzcGVjaWZ5IGEgZGF0ZSByYW5nZSBtYXkgYmUgaW5jb252ZW5pZW50LlxuICovXG52YXIgUHJlY2FubmVkRGF0ZVJhbmdlO1xuKGZ1bmN0aW9uIChQcmVjYW5uZWREYXRlUmFuZ2UpIHtcbiAgICAvLyBQYXN0XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiWWVzdGVyZGF5XCJdID0gXCJ5ZXN0ZXJkYXlcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0N0RheXNcIl0gPSBcImxhc3RfN19kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDMwRGF5c1wiXSA9IFwibGFzdF8zMF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDkwRGF5c1wiXSA9IFwibGFzdF85MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDE4MERheXNcIl0gPSBcImxhc3RfMTgwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0MzY1RGF5c1wiXSA9IFwibGFzdF8zNjVfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3RXZWVrXCJdID0gXCJsYXN0X3dlZWtcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0TW9udGhcIl0gPSBcImxhc3RfbW9udGhcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0M01vbnRoc1wiXSA9IFwibGFzdF8zX21vbnRoc1wiO1xuICAgIC8qKiBAZGVwcmVjYXRlZCAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q2TW9udGhzXCJdID0gXCJsYXN0XzZfbW9udGhzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdFllYXJcIl0gPSBcImxhc3RfeWVhclwiO1xuICAgIC8vIFByZXNlbnRcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUb2RheVwiXSA9IFwidG9kYXlcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUaGlzV2Vla1wiXSA9IFwidGhpc193ZWVrXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVGhpc01vbnRoXCJdID0gXCJ0aGlzX21vbnRoXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiWWVhclRvRGF0ZVwiXSA9IFwieWVhcl90b19kYXRlXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVGhpc1llYXJcIl0gPSBcInRoaXNfeWVhclwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q3QW5kTmV4dDdEYXlzXCJdID0gXCJsYXN0XzdfYW5kX25leHRfN19kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDMwQW5kTmV4dDMwRGF5c1wiXSA9IFwibGFzdF8zMF9hbmRfbmV4dF8zMF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDkwQW5kTmV4dDkwRGF5c1wiXSA9IFwibGFzdF85MF9hbmRfbmV4dF85MF9kYXlzXCI7XG4gICAgLy8gRnV0dXJlXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiVG9tb3Jyb3dcIl0gPSBcInRvbW9ycm93XCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDdEYXlzXCJdID0gXCJuZXh0XzdfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQzMERheXNcIl0gPSBcIm5leHRfMzBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQ5MERheXNcIl0gPSBcIm5leHRfOTBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQxODBEYXlzXCJdID0gXCJuZXh0XzE4MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDM2NURheXNcIl0gPSBcIm5leHRfMzY1X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0V2Vla1wiXSA9IFwibmV4dF93ZWVrXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dE1vbnRoXCJdID0gXCJuZXh0X21vbnRoXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDNNb250aHNcIl0gPSBcIm5leHRfM19tb250aHNcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0Nk1vbnRoc1wiXSA9IFwibmV4dF82X21vbnRoc1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHRZZWFyXCJdID0gXCJuZXh0X3llYXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBkYXRlIHJhbmdlIGJlZ2lubmluZyBpbiB0aGUgdmVyeSBkaXN0YW50IHBhc3QgKGUuZy4gMS8xLzEsIGFrYSAxIEEuRC4pXG4gICAgICogYW5kIGVuZGluZyBpbiB0aGUgZGlzdGFudCBmdXR1cmUgKGUuZy4gMTIvMzEvMzk5OSkuIEV4YWN0IGRhdGVzIGFyZSBzdWJqZWN0IHRvIGNoYW5nZS5cbiAgICAgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJFdmVyeXRoaW5nXCJdID0gXCJldmVyeXRoaW5nXCI7XG59KShQcmVjYW5uZWREYXRlUmFuZ2UgfHwgKGV4cG9ydHMuUHJlY2FubmVkRGF0ZVJhbmdlID0gUHJlY2FubmVkRGF0ZVJhbmdlID0ge30pKTtcbi8qKlxuICogVGhlIHNldCBvZiBkYXRlIHJhbmdlcyB3aG9zZSBlbmQgZGF0ZXMgYXJlIHRvZGF5LlxuICovXG5leHBvcnRzLlVudGlsTm93RGF0ZVJhbmdlcyA9IFtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuVG9kYXksXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3Q3RGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTGFzdDMwRGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTGFzdDkwRGF5cyxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTGFzdDE4MERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3QzNjVEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5ZZWFyVG9EYXRlLFxuXTtcbi8qKlxuICogVGhlIHNldCBvZiBkYXRlIHJhbmdlcyB0aGF0IGFyZSB1c2VmdWwgZm9yIGZpbHRlcmluZyBkYXRhc2V0cyB0aGF0IGRvbid0IGluY2x1ZGVcbiAqIGZ1dHVyZSBkYXRlcy5cbiAqL1xuZXhwb3J0cy5QYXN0TGl2ZURhdGVSYW5nZXMgPSBbXG4gICAgLi4uZXhwb3J0cy5VbnRpbE5vd0RhdGVSYW5nZXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLlllc3RlcmRheSxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTGFzdFdlZWssXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLkxhc3RNb250aCxcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2UuTGFzdFllYXIsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLlRoaXNXZWVrLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5UaGlzTW9udGgsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLlRoaXNZZWFyLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5FdmVyeXRoaW5nLFxuXTtcbi8qKlxuICogVGhlIHNldCBvZiBkYXRlIHJhbmdlcyB3aG9zZSBzdGFydCBkYXRlcyBhcmUgdG9kYXkuXG4gKi9cbmV4cG9ydHMuRnJvbU5vd0RhdGVSYW5nZXMgPSBbXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLlRvZGF5LFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0N0RheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLk5leHQzMERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLk5leHQ5MERheXMsXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlLk5leHQxODBEYXlzLFxuICAgIFByZWNhbm5lZERhdGVSYW5nZS5OZXh0MzY1RGF5cyxcbl07XG4vKipcbiAqIFNvbWUgQVBJcyByZXF1aXJlIHJlbGF0aXZlIGRhdGVzIG9ubHksIGFzc3VtaW5nIFwibm93XCIgYXMgZWl0aGVyIHRoZSBzdGFydCBvciBlbmQgb2YgdGhlIGVmZmVjdGl2ZSByYW5nZS5cbiAqIEJlZm9yZSB3ZSBzdXBwb3J0ZWQge0BsaW5rIFBhcmFtRGVmLmFsbG93ZWRQcmVzZXRWYWx1ZXN9LCBzb21lIHBhY2tzIGRlY2lkZWQgdG8gdXNlIGEgRGF0ZSBwYXJhbWV0ZXJcbiAqIGZvciBhbiBpbnB1dCBsaWtlIHRoaXMsIGJlY2F1c2Ugbm90IGFsbCB7QGxpbmsgUHJlY2FubmVkRGF0ZVJhbmdlfSB2YWx1ZXMgd2VyZSB2YWxpZC5cbiAqXG4gKiBXZSB3YW50IHN1Y2ggcGFja3MgdG8gYmUgYWJsZSB0byB1c2UgcmVsYXRpdmUgZGF0ZSByYW5nZXMgd2l0aG91dCBuZWVkaW5nIHRvIGNoYW5nZSB0aGVpclxuICogcGFyYW1ldGVyIHR5cGUsIHRvIG1haW50YWluIGJhY2t3YXJkcyBjb21wYXRpYmlsaXR5LlxuICovXG52YXIgUHJlY2FubmVkRGF0ZTtcbihmdW5jdGlvbiAoUHJlY2FubmVkRGF0ZSkge1xuICAgIFByZWNhbm5lZERhdGVbXCJUb2RheVwiXSA9IFwidG9kYXlcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiWWVzdGVyZGF5XCJdID0gXCJ5ZXN0ZXJkYXlcIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiVG9tb3Jyb3dcIl0gPSBcInRvbW9ycm93XCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBZ283XCJdID0gXCI3X2RheXNfYWdvXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBZ28zMFwiXSA9IFwiMzBfZGF5c19hZ29cIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FnbzkwXCJdID0gXCI5MF9kYXlzX2Fnb1wiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWdvMTgwXCJdID0gXCIxODBfZGF5c19hZ29cIjtcbiAgICBQcmVjYW5uZWREYXRlW1wiRGF5c0FnbzM2NVwiXSA9IFwiMzY1X2RheXNfYWdvXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBaGVhZDdcIl0gPSBcIjdfZGF5c19haGVhZFwiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQzMFwiXSA9IFwiMzBfZGF5c19haGVhZFwiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQ5MFwiXSA9IFwiOTBfZGF5c19haGVhZFwiO1xuICAgIFByZWNhbm5lZERhdGVbXCJEYXlzQWhlYWQxODBcIl0gPSBcIjE4MF9kYXlzX2FoZWFkXCI7XG4gICAgUHJlY2FubmVkRGF0ZVtcIkRheXNBaGVhZDM2NVwiXSA9IFwiMzY1X2RheXNfYWhlYWRcIjtcbn0pKFByZWNhbm5lZERhdGUgfHwgKGV4cG9ydHMuUHJlY2FubmVkRGF0ZSA9IFByZWNhbm5lZERhdGUgPSB7fSkpO1xuZXhwb3J0cy5BbGxQcmVjYW5uZWREYXRlcyA9IE9iamVjdC52YWx1ZXMoUHJlY2FubmVkRGF0ZSk7XG4vKipcbiAqIFRoZSBzZXQgb2YgbGl2ZS9wcmVjYW5uZWQgZGF0ZXMgdGhhdCBhcmUgdG9kYXkgb3IgZWFybGllci5cbiAqL1xuZXhwb3J0cy5QYXN0TGl2ZURhdGVzID0gW1xuICAgIFByZWNhbm5lZERhdGUuVG9kYXksXG4gICAgUHJlY2FubmVkRGF0ZS5ZZXN0ZXJkYXksXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvNyxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBZ28zMCxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBZ285MCxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBZ28xODAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWdvMzY1LFxuXTtcbi8qKlxuICogVGhlIHNldCBvZiBsaXZlL3ByZWNhbm5lZCBkYXRlcyB0aGF0IGFyZSB0b2RheSBvciBsYXRlci5cbiAqL1xuZXhwb3J0cy5GdXR1cmVMaXZlRGF0ZXMgPSBbXG4gICAgUHJlY2FubmVkRGF0ZS5Ub2RheSxcbiAgICBQcmVjYW5uZWREYXRlLlRvbW9ycm93LFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FoZWFkNyxcbiAgICBQcmVjYW5uZWREYXRlLkRheXNBaGVhZDMwLFxuICAgIFByZWNhbm5lZERhdGUuRGF5c0FoZWFkOTAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWhlYWQxODAsXG4gICAgUHJlY2FubmVkRGF0ZS5EYXlzQWhlYWQzNjUsXG5dO1xuLyoqXG4gKiBBbiBlbnVtIGRlZmluaW5nIHNwZWNpYWwgdHlwZXMgb3B0aW9ucyBoYW5kbGluZyBmb3IgcHJvcGVydGllcy5cbiAqL1xudmFyIE9wdGlvbnNUeXBlO1xuKGZ1bmN0aW9uIChPcHRpb25zVHlwZSkge1xuICAgIC8vIFRoZXNlIGFyZSBzcGVjaWFsIHNlbnRpbmVsIHZhbHVlcyBmb3IgcHJvcGVydHkgb3B0aW9ucyBmdW5jdGlvbnMgdGhhdCBhcmVuJ3QgbmFtZWRcbiAgICAvLyBhZnRlciB1c2VyLWRlZmluZWQgc2NoZW1hIHByb3BlcnRpZXMuIE1ha2Ugc3VyZSB0aGUgdmFsdWVzIGFyZW4ndCBsaWtlbHkgdG8gY29sbGlkZSB3aXRoXG4gICAgLy8gdXNlci1kZWZpbmVkIHByb3BlcnRpZXMuXG4gICAgLyoqXG4gICAgICogVGhlIHByb3BlcnR5J3Mgb3B0aW9ucyBzaG91bGQgYmUgZ2VuZXJhdGVkIGJ5IHRoZSBzeW5jIHRhYmxlJ3NcbiAgICAgKiB7QGxpbmsgRHluYW1pY1N5bmNUYWJsZU9wdGlvbnMucHJvcGVydHlPcHRpb25zfSBmdW5jdGlvbi5cbiAgICAgKi9cbiAgICBPcHRpb25zVHlwZVtcIkR5bmFtaWNcIl0gPSBcIl9fY29kYV9keW5hbWljX19cIjtcbn0pKE9wdGlvbnNUeXBlIHx8IChleHBvcnRzLk9wdGlvbnNUeXBlID0gT3B0aW9uc1R5cGUgPSB7fSkpO1xudmFyIFRhYmxlUm9sZTtcbihmdW5jdGlvbiAoVGFibGVSb2xlKSB7XG4gICAgVGFibGVSb2xlW1wiVXNlcnNcIl0gPSBcInVzZXJzXCI7XG4gICAgVGFibGVSb2xlW1wiR3JvdXBNZW1iZXJzXCJdID0gXCJncm91cE1lbWJlcnNcIjtcbn0pKFRhYmxlUm9sZSB8fCAoZXhwb3J0cy5UYWJsZVJvbGUgPSBUYWJsZVJvbGUgPSB7fSkpO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5lbnN1cmVOZXZlciA9IGV4cG9ydHMuYXNzZXJ0Q29uZGl0aW9uID0gZXhwb3J0cy5lbnN1cmVFeGlzdHMgPSBleHBvcnRzLmVuc3VyZU5vbkVtcHR5U3RyaW5nID0gZXhwb3J0cy5lbnN1cmVVbnJlYWNoYWJsZSA9IHZvaWQgMDtcbmNvbnN0IGFwaV8xID0gcmVxdWlyZShcIi4uL2FwaVwiKTtcbi8qKlxuICogSGVscGVyIGZvciBUeXBlU2NyaXB0IHRvIG1ha2Ugc3VyZSB0aGF0IGhhbmRsaW5nIG9mIGNvZGUgZm9ya3MgaXMgZXhoYXVzdGl2ZSxcbiAqIG1vc3QgY29tbW9ubHkgd2l0aCBhIGBzd2l0Y2hgIHN0YXRlbWVudC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBlbnVtIE15RW51bSB7XG4gKiAgIEZvbyA9ICdGb28nLFxuICogICBCYXIgPSAnQmFyJyxcbiAqIH1cbiAqXG4gKiBmdW5jdGlvbiBoYW5kbGVFbnVtKHZhbHVlOiBNeUVudW0pIHtcbiAqICAgc3dpdGNoKHZhbHVlKSB7XG4gKiAgICAgY2FzZSBNeUVudW0uRm9vOlxuICogICAgICAgcmV0dXJuICdmb28nO1xuICogICAgIGNhc2UgTXlFbnVtLkJhcjpcbiAqICAgICAgIHJldHVybiAnYmFyJztcbiAqICAgICBkZWZhdWx0OlxuICogICAgICAgLy8gVGhpcyBjb2RlIGlzIHVucmVhY2hhYmxlIHNpbmNlIHRoZSB0d28gY2FzZXMgYWJvdmUgYXJlIGV4aGF1c3RpdmUuXG4gKiAgICAgICAvLyBIb3dldmVyLCBpZiBhIHRoaXJkIHZhbHVlIHdlcmUgYWRkZWQgdG8gTXlFbnVtLCBUeXBlU2NyaXB0IHdvdWxkIGZsYWdcbiAqICAgICAgIC8vIGFuIGVycm9yIGF0IHRoaXMgbGluZSwgaW5mb3JtaW5nIHlvdSB0aGF0IHlvdSBuZWVkIHRvIHVwZGF0ZSB0aGlzIHBpZWNlIG9mIGNvZGUuXG4gKiAgICAgICByZXR1cm4gZW5zdXJlVW5yZWFjaGFibGUodmFsdWUpO1xuICogICB9XG4gKiB9XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gZW5zdXJlVW5yZWFjaGFibGUodmFsdWUsIG1lc3NhZ2UpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IobWVzc2FnZSB8fCBgVW5yZWFjaGFibGUgY29kZSBoaXQgd2l0aCB2YWx1ZSAke1N0cmluZyh2YWx1ZSl9YCk7XG59XG5leHBvcnRzLmVuc3VyZVVucmVhY2hhYmxlID0gZW5zdXJlVW5yZWFjaGFibGU7XG4vKipcbiAqIEhlbHBlciB0byBjaGVjayB0aGF0IGEgZ2l2ZW4gdmFsdWUgaXMgYSBzdHJpbmcsIGFuZCBpcyBub3QgdGhlIGVtcHR5IHN0cmluZy5cbiAqIElmIHRoZSB2YWx1ZSBpcyBub3QgYSBzdHJpbmcgb3IgaXMgZW1wdHksIGFuIGVycm9yIHdpbGwgYmUgcmFpc2VkIGF0IHJ1bnRpbWUuXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZU5vbkVtcHR5U3RyaW5nKHZhbHVlLCBtZXNzYWdlKSB7XG4gICAgaWYgKHR5cGVvZiB2YWx1ZSAhPT0gJ3N0cmluZycgfHwgdmFsdWUubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRocm93IG5ldyAoZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSkobWVzc2FnZSB8fCBgRXhwZWN0ZWQgbm9uLWVtcHR5IHN0cmluZyBmb3IgJHtTdHJpbmcodmFsdWUpfWApO1xuICAgIH1cbiAgICByZXR1cm4gdmFsdWU7XG59XG5leHBvcnRzLmVuc3VyZU5vbkVtcHR5U3RyaW5nID0gZW5zdXJlTm9uRW1wdHlTdHJpbmc7XG4vKipcbiAqIEhlbHBlciB0byBjaGVjayB0aGF0IGEgZ2l2ZW4gdmFsdWUgaXMgZGVmaW5lZCwgdGhhdCBpcywgaXMgbmVpdGhlciBgdW5kZWZpbmVkYCBub3IgYG51bGxgLlxuICogSWYgdGhlIHZhbHVlIGlzIGB1bmRlZmluZWRgIG9yIGBudWxsYCwgYW4gZXJyb3Igd2lsbCBiZSByYWlzZWQgYXQgcnVudGltZS5cbiAqXG4gKiBUaGlzIGlzIHR5cGljYWxseSB1c2VkIHRvIGluZm9ybSBUeXBlU2NyaXB0IHRoYXQgeW91IGV4cGVjdCBhIGdpdmVuIHZhbHVlIHRvIGFsd2F5cyBleGlzdC5cbiAqIENhbGxpbmcgdGhpcyBmdW5jdGlvbiByZWZpbmVzIGEgdHlwZSB0aGF0IGNhbiBvdGhlcndpc2UgYmUgbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZUV4aXN0cyh2YWx1ZSwgbWVzc2FnZSkge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICd1bmRlZmluZWQnIHx8IHZhbHVlID09PSBudWxsKSB7XG4gICAgICAgIHRocm93IG5ldyAoZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSkobWVzc2FnZSB8fCBgRXhwZWN0ZWQgdmFsdWUgZm9yICR7U3RyaW5nKHZhbHVlKX1gKTtcbiAgICB9XG4gICAgcmV0dXJuIHZhbHVlO1xufVxuZXhwb3J0cy5lbnN1cmVFeGlzdHMgPSBlbnN1cmVFeGlzdHM7XG5mdW5jdGlvbiBnZXRFcnJvckNvbnN0cnVjdG9yKG1lc3NhZ2UpIHtcbiAgICByZXR1cm4gbWVzc2FnZSA/IGFwaV8xLlVzZXJWaXNpYmxlRXJyb3IgOiBFcnJvcjtcbn1cbi8qKlxuICogSGVscGVyIHRvIGFwcGx5IGEgVHlwZVNjcmlwdCBhc3NlcnRpb24gdG8gc3Vic2VxdWVudCBjb2RlLiBUeXBlU2NyaXB0IGNhbiBpbmZlclxuICogdHlwZSBpbmZvcm1hdGlvbiBmcm9tIG1hbnkgZXhwcmVzc2lvbnMsIGFuZCB0aGlzIGhlbHBlciBhcHBsaWVzIHRob3NlIGluZmVyZW5jZXNcbiAqIHRvIGFsbCBjb2RlIHRoYXQgZm9sbG93cyBjYWxsIHRvIHRoaXMgZnVuY3Rpb24uXG4gKlxuICogU2VlIGh0dHBzOi8vd3d3LnR5cGVzY3JpcHRsYW5nLm9yZy9kb2NzL2hhbmRib29rL3JlbGVhc2Utbm90ZXMvdHlwZXNjcmlwdC0zLTcuaHRtbCNhc3NlcnRpb24tZnVuY3Rpb25zXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZnVuY3Rpb24gZm9vKHZhbHVlOiBzdHJpbmcgfCBudW1iZXIpIHtcbiAqICAgYXNzZXJ0Q29uZHRpb24odHlwZW9mIHZhbHVlID09PSAnc3RyaW5nJyk7XG4gKiAgIC8vIFR5cGVTY3JpcHQgd291bGQgb3RoZXJ3aXNlIGNvbXBhbGluLCBiZWNhdXNlIGB2YWx1ZWAgY291bGQgaGF2ZSBiZWVuIG51bWJlcixcbiAqICAgLy8gYnV0IHRoZSBhYm92ZSBhc3NlcnRpb24gcmVmaW5lcyB0aGUgdHlwZSBiYXNlZCBvbiB0aGUgYHR5cGVvZmAgZXhwcmVzc2lvbi5cbiAqICAgcmV0dXJuIHZhbHVlLnRvVXBwZXJDYXNlKCk7XG4gKiB9XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gYXNzZXJ0Q29uZGl0aW9uKGNvbmRpdGlvbiwgbWVzc2FnZSkge1xuICAgIGlmICghY29uZGl0aW9uKSB7XG4gICAgICAgIHRocm93IG5ldyAoZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSkobWVzc2FnZSB8fCAnQXNzZXJ0aW9uIGZhaWxlZCcpO1xuICAgIH1cbn1cbmV4cG9ydHMuYXNzZXJ0Q29uZGl0aW9uID0gYXNzZXJ0Q29uZGl0aW9uO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHR5cGUgaXMgZW1wdHkvbmV2ZXIgYXQgY29tcGlsZSB0aW1lLlxuICogSW4gcGFydGljdWxhciwgdXNlZnVsIHRvIGNoZWNrIHdoZXRoZXIgYSBnaXZlbiBhIG9iamVjdCBpcyBlbXB0eSB2aWEgYGVuc3VyZU5ldmVyPGtleW9mIHR5cGVvZiBvYmo+KClgLlxuICovXG5mdW5jdGlvbiBlbnN1cmVOZXZlcihfKSB7IH1cbmV4cG9ydHMuZW5zdXJlTmV2ZXIgPSBlbnN1cmVOZXZlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuaXNQcm9taXNlID0gZXhwb3J0cy5kZWVwQ29weSA9IGV4cG9ydHMuaXNOaWwgPSBleHBvcnRzLmlzRGVmaW5lZCA9IGV4cG9ydHMuZGVlcEZyZWV6ZSA9IHZvaWQgMDtcbmZ1bmN0aW9uIGRlZXBGcmVlemUob2JqKSB7XG4gICAgT2JqZWN0LmZyZWV6ZShvYmopO1xuICAgIGZvciAoY29uc3QgayBvZiBPYmplY3Qua2V5cyhvYmopKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IGs7XG4gICAgICAgIGNvbnN0IHZhbHVlID0gb2JqW2tleV07XG4gICAgICAgIGlmICh2YWx1ZSAhPT0gbnVsbCAmJiAodHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyB8fCB0eXBlb2YgdmFsdWUgPT09ICdmdW5jdGlvbicpICYmICFPYmplY3QuaXNGcm96ZW4odmFsdWUpKSB7XG4gICAgICAgICAgICBkZWVwRnJlZXplKHZhbHVlKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gb2JqO1xufVxuZXhwb3J0cy5kZWVwRnJlZXplID0gZGVlcEZyZWV6ZTtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBpcyBhY3R1YWxseSBkZWZpbmVkLCBpLmUuIGlzIGFueXRoaW5nIG90aGVyIHRoYW4gbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGlzRGVmaW5lZChvYmopIHtcbiAgICByZXR1cm4gIWlzTmlsKG9iaik7XG59XG5leHBvcnRzLmlzRGVmaW5lZCA9IGlzRGVmaW5lZDtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBoYXMgbm90IGJlZW4gZGVmaW5lZCwgaS5lLiBpcyBudWxsIG9yIHVuZGVmaW5lZC5cbiAqL1xuZnVuY3Rpb24gaXNOaWwob2JqKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBvYmogPT09ICd1bmRlZmluZWQnIHx8IG9iaiA9PT0gbnVsbDtcbn1cbmV4cG9ydHMuaXNOaWwgPSBpc05pbDtcbmZ1bmN0aW9uIGRlZXBDb3B5KG9iaikge1xuICAgIHJldHVybiBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KG9iaikpO1xufVxuZXhwb3J0cy5kZWVwQ29weSA9IGRlZXBDb3B5O1xuLyoqXG4gKiBSZXR1cm5zIHdoZXRoZXIgdGhlIHZhbHVlIGlzIGEgUHJvbWlzZS5cbiAqL1xuZnVuY3Rpb24gaXNQcm9taXNlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgJ3RoZW4nIGluIG9iajtcbn1cbmV4cG9ydHMuaXNQcm9taXNlID0gaXNQcm9taXNlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5wb3N0U2V0dXBNZXRhZGF0YUhlbHBlciA9IGV4cG9ydHMuc2V0RW5kcG9pbnREZWZIZWxwZXIgPSBleHBvcnRzLnNldEVuZHBvaW50SGVscGVyID0gZXhwb3J0cy5wYXJhbURlZkhlbHBlciA9IGV4cG9ydHMub2JqZWN0U2NoZW1hSGVscGVyID0gdm9pZCAwO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfMiA9IHJlcXVpcmUoXCIuLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmZ1bmN0aW9uIG9iamVjdFNjaGVtYUhlbHBlcihzY2hlbWEpIHtcbiAgICByZXR1cm4gbmV3IE9iamVjdFNjaGVtYUhlbHBlcihzY2hlbWEpO1xufVxuZXhwb3J0cy5vYmplY3RTY2hlbWFIZWxwZXIgPSBvYmplY3RTY2hlbWFIZWxwZXI7XG5jbGFzcyBPYmplY3RTY2hlbWFIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKHNjaGVtYSkge1xuICAgICAgICB0aGlzLl9zY2hlbWEgPSBzY2hlbWE7XG4gICAgICAgIHRoaXMuX2NoZWNrQWdhaW5zdEFsbFByb3BlcnRpZXMoc2NoZW1hKTtcbiAgICB9XG4gICAgLy8gVGhpcyBtZXRob2QgZG9lc24ndCBkbyBhbnl0aGluZywgYnV0IGl0IGdpdmVzIGRldmVsb3BlcnMgYSBjaGFuY2UgdG8gZG91YmxlLWNoZWNrIGlmIHRoZXkndmUgZm9yZ290dGVuXG4gICAgLy8gdG8gdXBkYXRlIGEgY2xpZW50IG9mIE9iamVjdFNjaGVtYUhlbHBlciB3aGVuIHRoZXkgYWRkIGEgbmV3IHByb3BlcnR5IHRvIE9iamVjdFNjaGVtYURlZmluaXRpb24uXG4gICAgLy8gRm9yIGV4YW1wbGUsIGNvZGEubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEoKSBkZXBlbmRzIG9uIE9iamVjdFNjaGVtYUhlbHBlciBzbyBpZiB5b3VcbiAgICAvLyBhZGQgYSBuZXcgc2NoZW1hIG9wdGlvbiByZWxhdGVkIHRvIHByb3BlcnR5IG9wdGlvbnMgeW91IHdvdWxkIGxpa2VseSBuZWVkIHRvIGFkZCBpdCB0byBPYmplY3RTY2hlbWFIZWxwZXJcbiAgICAvLyBhbmQgcHJvcGFnYXRlIGl0IHRocm91Z2ggY29kYS5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSgpIGFsc28uXG4gICAgX2NoZWNrQWdhaW5zdEFsbFByb3BlcnRpZXMoc2NoZW1hKSB7XG4gICAgICAgIGNvbnN0IHsgXG4gICAgICAgIC8vIFByb3BlcnRpZXMgbmVlZGVkIGJ5IE9iamVjdFNjaGVtYUhlbHBlciBjbGllbnRzLlxuICAgICAgICBpZCwgaWRQcm9wZXJ0eSwgcHJpbWFyeSwgZGlzcGxheVByb3BlcnR5LCBmZWF0dXJlZFByb3BlcnRpZXMsIGZlYXR1cmVkLCBpZGVudGl0eSwgb3B0aW9ucywgcHJvcGVydGllcywgdHlwZSwgYXR0cmlidXRpb24sIGNvZGFUeXBlLCByZXF1aXJlRm9yVXBkYXRlcywgXG4gICAgICAgIC8vIFByb3BlcnRpZXMgbm90IG5lZWRlZCBieSBPYmplY3RTY2hlbWFIZWxwZXIgY2xpZW50cy5cbiAgICAgICAgaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzLCB0aXRsZVByb3BlcnR5LCBsaW5rUHJvcGVydHksIHN1YnRpdGxlUHJvcGVydGllcywgc25pcHBldFByb3BlcnR5LCBpbWFnZVByb3BlcnR5LCBkZXNjcmlwdGlvbiwgY3JlYXRlZEF0UHJvcGVydHksIGNyZWF0ZWRCeVByb3BlcnR5LCBtb2RpZmllZEF0UHJvcGVydHksIG1vZGlmaWVkQnlQcm9wZXJ0eSwgdXNlckVtYWlsUHJvcGVydHksIHVzZXJJZFByb3BlcnR5LCBncm91cElkUHJvcGVydHksIG1lbWJlckdyb3VwSWRQcm9wZXJ0eSwgYm9keVRleHRQcm9wZXJ0eSwgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgcGFyZW50SWRQcm9wZXJ0eSwgdmVyc2lvblByb3BlcnR5LCBpbmRleCwgLi4ucmVzdCB9ID0gc2NoZW1hO1xuICAgICAgICAoMCwgZW5zdXJlXzIuZW5zdXJlTmV2ZXIpKCk7XG4gICAgfVxuICAgIGdldCBpZCgpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKF9hID0gdGhpcy5fc2NoZW1hLmlkUHJvcGVydHkpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3NjaGVtYS5pZDtcbiAgICB9XG4gICAgZ2V0IHByaW1hcnkoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5kaXNwbGF5UHJvcGVydHkpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3NjaGVtYS5wcmltYXJ5O1xuICAgIH1cbiAgICBnZXQgZmVhdHVyZWQoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5mZWF0dXJlZFByb3BlcnRpZXMpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3NjaGVtYS5mZWF0dXJlZDtcbiAgICB9XG4gICAgZ2V0IGlkZW50aXR5KCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fc2NoZW1hLmlkZW50aXR5O1xuICAgIH1cbiAgICBnZXQgb3B0aW9ucygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5vcHRpb25zO1xuICAgIH1cbiAgICBnZXQgcHJvcGVydGllcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5wcm9wZXJ0aWVzO1xuICAgIH1cbiAgICBnZXQgdHlwZSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS50eXBlO1xuICAgIH1cbiAgICBnZXQgYXR0cmlidXRpb24oKSB7XG4gICAgICAgIHZhciBfYSwgX2I7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuYXR0cmlidXRpb24pICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IChfYiA9IHRoaXMuX3NjaGVtYS5pZGVudGl0eSkgPT09IG51bGwgfHwgX2IgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9iLmF0dHJpYnV0aW9uO1xuICAgIH1cbiAgICBnZXQgY29kYVR5cGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEuY29kYVR5cGU7XG4gICAgfVxuICAgIGdldCByZXF1aXJlRm9yVXBkYXRlcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5yZXF1aXJlRm9yVXBkYXRlcztcbiAgICB9XG59XG5mdW5jdGlvbiBwYXJhbURlZkhlbHBlcihkZWYpIHtcbiAgICByZXR1cm4gbmV3IFBhcmFtRGVmSGVscGVyKGRlZik7XG59XG5leHBvcnRzLnBhcmFtRGVmSGVscGVyID0gcGFyYW1EZWZIZWxwZXI7XG5jbGFzcyBQYXJhbURlZkhlbHBlciB7XG4gICAgY29uc3RydWN0b3IoZGVmKSB7XG4gICAgICAgIHRoaXMuX2RlZiA9IGRlZjtcbiAgICB9XG4gICAgZ2V0IGRlZmF1bHRWYWx1ZSgpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKF9hID0gdGhpcy5fZGVmLnN1Z2dlc3RlZFZhbHVlKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9kZWYuZGVmYXVsdFZhbHVlO1xuICAgIH1cbn1cbmZ1bmN0aW9uIHNldEVuZHBvaW50SGVscGVyKHN0ZXApIHtcbiAgICByZXR1cm4gbmV3IFNldEVuZHBvaW50SGVscGVyKHN0ZXApO1xufVxuZXhwb3J0cy5zZXRFbmRwb2ludEhlbHBlciA9IHNldEVuZHBvaW50SGVscGVyO1xuY2xhc3MgU2V0RW5kcG9pbnRIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKHN0ZXApIHtcbiAgICAgICAgdGhpcy5fc3RlcCA9IHN0ZXA7XG4gICAgfVxuICAgIGdldCBnZXRPcHRpb25zKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKSgoX2EgPSB0aGlzLl9zdGVwLmdldE9wdGlvbnMpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3N0ZXAuZ2V0T3B0aW9uc0Zvcm11bGEpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIHNldEVuZHBvaW50RGVmSGVscGVyKHN0ZXApIHtcbiAgICByZXR1cm4gbmV3IFNldEVuZHBvaW50RGVmSGVscGVyKHN0ZXApO1xufVxuZXhwb3J0cy5zZXRFbmRwb2ludERlZkhlbHBlciA9IHNldEVuZHBvaW50RGVmSGVscGVyO1xuY2xhc3MgU2V0RW5kcG9pbnREZWZIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKHN0ZXApIHtcbiAgICAgICAgdGhpcy5fc3RlcCA9IHN0ZXA7XG4gICAgfVxuICAgIGdldCBnZXRPcHRpb25zKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKSgoX2EgPSB0aGlzLl9zdGVwLmdldE9wdGlvbnMpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX3N0ZXAuZ2V0T3B0aW9uc0Zvcm11bGEpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIHBvc3RTZXR1cE1ldGFkYXRhSGVscGVyKG1ldGFkYXRhKSB7XG4gICAgcmV0dXJuIG5ldyBQb3N0U2V0dXBNZXRhZGF0YUhlbHBlcihtZXRhZGF0YSk7XG59XG5leHBvcnRzLnBvc3RTZXR1cE1ldGFkYXRhSGVscGVyID0gcG9zdFNldHVwTWV0YWRhdGFIZWxwZXI7XG5jbGFzcyBQb3N0U2V0dXBNZXRhZGF0YUhlbHBlciB7XG4gICAgY29uc3RydWN0b3IobWV0YWRhdGEpIHtcbiAgICAgICAgdGhpcy5fbWV0YWRhdGEgPSBtZXRhZGF0YTtcbiAgICB9XG4gICAgZ2V0IGdldE9wdGlvbnMoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKChfYSA9IHRoaXMuX21ldGFkYXRhLmdldE9wdGlvbnMpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IHRoaXMuX21ldGFkYXRhLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG4iLCAiLyohXG4gKiBwYXNjYWxjYXNlIDxodHRwczovL2dpdGh1Yi5jb20vam9uc2NobGlua2VydC9wYXNjYWxjYXNlPlxuICpcbiAqIENvcHlyaWdodCAoYykgMjAxNS1wcmVzZW50LCBKb24gKFwiU2NobGlua1wiKSBTY2hsaW5rZXJ0LlxuICogTGljZW5zZWQgdW5kZXIgdGhlIE1JVCBMaWNlbnNlLlxuICovXG5cbmNvbnN0IHRpdGxlY2FzZSA9IGlucHV0ID0+IGlucHV0WzBdLnRvTG9jYWxlVXBwZXJDYXNlKCkgKyBpbnB1dC5zbGljZSgxKTtcblxubW9kdWxlLmV4cG9ydHMgPSB2YWx1ZSA9PiB7XG4gIGlmICh2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdm9pZCAwKSByZXR1cm4gJyc7XG4gIGlmICh0eXBlb2YgdmFsdWUudG9TdHJpbmcgIT09ICdmdW5jdGlvbicpIHJldHVybiAnJztcblxuICBsZXQgaW5wdXQgPSB2YWx1ZS50b1N0cmluZygpLnRyaW0oKTtcbiAgaWYgKGlucHV0ID09PSAnJykgcmV0dXJuICcnO1xuICBpZiAoaW5wdXQubGVuZ3RoID09PSAxKSByZXR1cm4gaW5wdXQudG9Mb2NhbGVVcHBlckNhc2UoKTtcblxuICBsZXQgbWF0Y2ggPSBpbnB1dC5tYXRjaCgvW2EtekEtWjAtOV0rL2cpO1xuICBpZiAobWF0Y2gpIHtcbiAgICByZXR1cm4gbWF0Y2gubWFwKG0gPT4gdGl0bGVjYXNlKG0pKS5qb2luKCcnKTtcbiAgfVxuXG4gIHJldHVybiBpbnB1dDtcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLnRocm93T25EeW5hbWljU2NoZW1hV2l0aEpzT3B0aW9uc0Z1bmN0aW9uID0gZXhwb3J0cy53aXRoSWRlbnRpdHkgPSBleHBvcnRzLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5ub3JtYWxpemVPYmplY3RTY2hlbWEgPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYSA9IGV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlWYWx1ZVBhdGhJbnRvU2NoZW1hUGF0aCA9IGV4cG9ydHMubm9ybWFsaXplU2NoZW1hS2V5UGF0aCA9IGV4cG9ydHMubm9ybWFsaXplU2NoZW1hS2V5ID0gZXhwb3J0cy5tYWtlT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5tYWtlU2NoZW1hID0gZXhwb3J0cy5nZW5lcmF0ZVNjaGVtYSA9IGV4cG9ydHMubWF5YmVVbndyYXBBcnJheVNjaGVtYSA9IGV4cG9ydHMubWF5YmVTY2hlbWFPcHRpb25zVmFsdWUgPSBleHBvcnRzLnVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyA9IGV4cG9ydHMuaXNBcnJheSA9IGV4cG9ydHMuaXNPYmplY3QgPSBleHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBleHBvcnRzLkF0dHJpYnV0aW9uTm9kZVR5cGUgPSBleHBvcnRzLlBlcm1pc3Npb25UeXBlID0gZXhwb3J0cy5QcmluY2lwYWxUeXBlID0gZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gZXhwb3J0cy5Qcm9wZXJ0eUxhYmVsVmFsdWVUZW1wbGF0ZSA9IGV4cG9ydHMuU2ltcGxlU3RyaW5nSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLkR1cmF0aW9uVW5pdCA9IGV4cG9ydHMuSW1hZ2VTaGFwZVN0eWxlID0gZXhwb3J0cy5JbWFnZUNvcm5lclN0eWxlID0gZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IGV4cG9ydHMuQXV0b2NvbXBsZXRlSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLk9iamVjdEhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5Cb29sZWFuSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLk51bWJlckhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5TdHJpbmdIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuVmFsdWVIaW50VHlwZSA9IGV4cG9ydHMuVmFsdWVUeXBlID0gdm9pZCAwO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IG9iamVjdF91dGlsc18xID0gcmVxdWlyZShcIi4vaGVscGVycy9vYmplY3RfdXRpbHNcIik7XG5jb25zdCBlbnN1cmVfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzMgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGVuc3VyZV80ID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfNSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgbWlncmF0aW9uXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL21pZ3JhdGlvblwiKTtcbmNvbnN0IHBhc2NhbGNhc2VfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwicGFzY2FsY2FzZVwiKSk7XG4vLyBEZWZpbmVzIGEgc3Vic2V0IG9mIHRoZSBKU09OIE9iamVjdCBzY2hlbWEgZm9yIHVzZSBpbiBhbm5vdGF0aW5nIEFQSSByZXN1bHRzLlxuLy8gaHR0cDovL2pzb24tc2NoZW1hLm9yZy9sYXRlc3QvanNvbi1zY2hlbWEtY29yZS5odG1sI3JmYy5zZWN0aW9uLjguMlxuLyoqXG4gKiBUaGUgc2V0IG9mIHByaW1pdGl2ZSB2YWx1ZSB0eXBlcyB0aGF0IGNhbiBiZSB1c2VkIGFzIHJldHVybiB2YWx1ZXMgZm9yIGZvcm11bGFzXG4gKiBvciBpbiBvYmplY3Qgc2NoZW1hcy5cbiAqL1xudmFyIFZhbHVlVHlwZTtcbihmdW5jdGlvbiAoVmFsdWVUeXBlKSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgSmF2YVNjcmlwdCBib29sZWFuICh0cnVlL2ZhbHNlKSBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiQm9vbGVhblwiXSA9IFwiYm9vbGVhblwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgbnVtYmVyIHNob3VsZCBiZSByZXR1cm5lZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJOdW1iZXJcIl0gPSBcIm51bWJlclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgc3RyaW5nIHNob3VsZCBiZSByZXR1cm5lZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJTdHJpbmdcIl0gPSBcInN0cmluZ1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgYXJyYXkgc2hvdWxkIGJlIHJldHVybmVkLiBUaGUgc2NoZW1hIG9mIHRoZSBhcnJheSBpdGVtcyBtdXN0IGFsc28gYmUgc3BlY2lmaWVkLlxuICAgICAqL1xuICAgIFZhbHVlVHlwZVtcIkFycmF5XCJdID0gXCJhcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgb2JqZWN0IHNob3VsZCBiZSByZXR1cm5lZC4gVGhlIHNjaGVtYSBvZiBlYWNoIG9iamVjdCBwcm9wZXJ0eSBtdXN0IGFsc28gYmUgc3BlY2lmaWVkLlxuICAgICAqL1xuICAgIFZhbHVlVHlwZVtcIk9iamVjdFwiXSA9IFwib2JqZWN0XCI7XG59KShWYWx1ZVR5cGUgfHwgKGV4cG9ydHMuVmFsdWVUeXBlID0gVmFsdWVUeXBlID0ge30pKTtcbi8qKlxuICogU3ludGhldGljIHR5cGVzIHRoYXQgaW5zdHJ1Y3QgQ29kYSBob3cgdG8gY29lcmNlIHZhbHVlcyBmcm9tIHByaW1pdGl2ZXMgYXQgaW5nZXN0aW9uIHRpbWUuXG4gKi9cbnZhciBWYWx1ZUhpbnRUeXBlO1xuKGZ1bmN0aW9uIChWYWx1ZUhpbnRUeXBlKSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSBkYXRlIChlLmcuIE1hcmNoIDMsIDIwMjEpLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJEYXRlXCJdID0gXCJkYXRlXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSB0aW1lIChlLmcuIDU6MjRwbSkuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlRpbWVcIl0gPSBcInRpbWVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IHRoZSB2YWx1ZSBhcyBhIGRhdGV0aW1lIChlLmcuIE1hcmNoIDMsIDIwMjEgYXQgNToyNHBtKS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRGF0ZVRpbWVcIl0gPSBcImRhdGV0aW1lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSBkdXJhdGlvbiAoZS5nLiAzIGhvdXJzKS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRHVyYXRpb25cIl0gPSBcImR1cmF0aW9uXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYW4gZW1haWwgYWRkcmVzcyAoZS5nLiBqb2VAZm9vLmNvbSkuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkVtYWlsXCJdID0gXCJlbWFpbFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBDb2RhIHBlcnNvbiByZWZlcmVuY2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmVcbiAgICAgKiBhbiBvYmplY3Qgd2hvc2UgYGlkYCBwcm9wZXJ0eSBpcyBhbiBlbWFpbCBhZGRyZXNzLCB3aGljaCBDb2RhIHdpbGwgdHJ5IHRvIHJlc29sdmUgdG8gYSB1c2VyXG4gICAgICogYW5kIHJlbmRlciBhbiBALXJlZmVyZW5jZSB0byB0aGUgdXNlci5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICogICB0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAqICAgY29kYVR5cGU6IFZhbHVlSGludFR5cGUuUGVyc29uLFxuICAgICAqICAgaWQ6ICdlbWFpbCcsXG4gICAgICogICBwcmltYXJ5OiAnbmFtZScsXG4gICAgICogICBwcm9wZXJ0aWVzOiB7XG4gICAgICogICAgIGVtYWlsOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgICBuYW1lOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUGVyc29uXCJdID0gXCJwZXJzb25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgcGVyY2VudGFnZS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUGVyY2VudFwiXSA9IFwicGVyY2VudFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBjdXJyZW5jeSB2YWx1ZS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiQ3VycmVuY3lcIl0gPSBcImN1cnJlbmN5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhbiBpbWFnZS4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTCB0aGF0XG4gICAgICogcG9pbnRzIHRvIGFuIGltYWdlLiBDb2RhIHdpbGwgaG90bGluayB0byB0aGUgaW1hZ2Ugd2hlbiByZW5kZXJpbmcgaXQgYSBkb2MuXG4gICAgICpcbiAgICAgKiBVc2luZyB7QGxpbmsgSW1hZ2VBdHRhY2htZW50fSBpcyByZWNvbW1lbmRlZCBpbnN0ZWFkLCBzbyB0aGF0IHRoZSBpbWFnZSBpcyBhbHdheXMgYWNjZXNzaWJsZVxuICAgICAqIGFuZCB3b24ndCBhcHBlYXIgYXMgYnJva2VuIGlmIHRoZSBzb3VyY2UgaW1hZ2UgaXMgbGF0ZXIgZGVsZXRlZC5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiSW1hZ2VSZWZlcmVuY2VcIl0gPSBcImltYWdlXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhbiBpbWFnZS4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTCB0aGF0XG4gICAgICogcG9pbnRzIHRvIGFuIGltYWdlLiBDb2RhIHdpbGwgaW5nZXN0IHRoZSBpbWFnZSBhbmQgaG9zdCBpdCBmcm9tIENvZGEgaW5mcmFzdHJ1Y3R1cmUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkltYWdlQXR0YWNobWVudFwiXSA9IFwiaW1hZ2VBdHRhY2htZW50XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhIFVSTCBsaW5rLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJVcmxcIl0gPSBcInVybFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYSB0ZXh0IHZhbHVlIGFzIE1hcmtkb3duLCB3aGljaCB3aWxsIGJlIGNvbnZlcnRlZCBhbmQgcmVuZGVyZWQgYXMgQ29kYSByaWNoIHRleHQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIk1hcmtkb3duXCJdID0gXCJtYXJrZG93blwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYSB0ZXh0IHZhbHVlIGFzIEhUTUwsIHdoaWNoIHdpbGwgYmUgY29udmVydGVkIGFuZCByZW5kZXJlZCBhcyBDb2RhIHJpY2ggdGV4dC5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiSHRtbFwiXSA9IFwiaHRtbFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciBhIHZhbHVlIGFzIGFuIGVtYmVkLiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkIGJlIGEgVVJMIHBvaW50aW5nXG4gICAgICogdG8gYW4gZW1iZWRkYWJsZSB3ZWIgcGFnZS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRW1iZWRcIl0gPSBcImVtYmVkXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhIENvZGEgQC1yZWZlcmVuY2UgdG8gYSB0YWJsZSByb3cuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGRcbiAgICAgKiBiZSBhbiBvYmplY3Qgd2hvc2UgYGlkYCB2YWx1ZSBtYXRjaGVzIHRoZSBpZCBvZiBzb21lIHJvdyBpbiBhIHN5bmMgdGFibGUuIFRoZSBzY2hlbWEgd2hlcmUgdGhpcyBoaW50IHR5cGUgaXNcbiAgICAgKiB1c2VkIG11c3Qgc3BlY2lmeSBhbiBpZGVudGl0eSB0aGF0IHNwZWNpZmllcyB0aGUgZGVzaXJlZCBzeW5jIHRhYmxlLlxuICAgICAqXG4gICAgICogTm9ybWFsbHkgYSByZWZlcmVuY2Ugc2NoZW1hIGlzIGNvbnN0cnVjdGVkIGZyb20gdGhlIHNjaGVtYSBvYmplY3QgYmVpbmcgcmVmZXJlbmNlZCB1c2luZyB0aGUgaGVscGVyXG4gICAgICoge0BsaW5rIG1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hfS5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICogICB0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAqICAgY29kYVR5cGU6IFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLFxuICAgICAqICAgaWRlbnRpdHk6IHtcbiAgICAgKiAgICAgbmFtZTogXCJTb21lU3luY1RhYmxlSWRlbnRpdHlcIlxuICAgICAqICAgfSxcbiAgICAgKiAgIGlkOiAnaWRlbnRpZmllcicsXG4gICAgICogICBwcmltYXJ5OiAnbmFtZScsXG4gICAgICogICBwcm9wZXJ0aWVzOiB7XG4gICAgICogICAgIGlkZW50aWZpZXI6IHt0eXBlOiBWYWx1ZVR5cGUuTnVtYmVyLCByZXF1aXJlZDogdHJ1ZX0sXG4gICAgICogICAgIG5hbWU6IHt0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nLCByZXF1aXJlZDogdHJ1ZX0sXG4gICAgICogICB9LFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJSZWZlcmVuY2VcIl0gPSBcInJlZmVyZW5jZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciBhIHZhbHVlIGFzIGEgZmlsZSBhdHRhY2htZW50LiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkIGJlIGEgVVJMXG4gICAgICogcG9pbnRpbmcgdG8gYSBmaWxlIG9mIGEgQ29kYS1zdXBwb3J0ZWQgdHlwZS4gQ29kYSB3aWxsIGluZ2VzdCB0aGUgZmlsZSBhbmQgaG9zdCBpdCBmcm9tIENvZGEgaW5mcmFzdHJ1Y3R1cmUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkF0dGFjaG1lbnRcIl0gPSBcImF0dGFjaG1lbnRcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gcmVuZGVyIGEgbnVtZXJpYyB2YWx1ZSBhcyBhIHNsaWRlciBVSSBjb21wb25lbnQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlNsaWRlclwiXSA9IFwic2xpZGVyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIG51bWVyaWMgdmFsdWUgYXMgYSBzY2FsZSBVSSBjb21wb25lbnQgKGUuZy4gYSBzdGFyIHJhdGluZykuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlNjYWxlXCJdID0gXCJzY2FsZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBudW1lcmljIHZhbHVlIGFzIGEgcHJvZ3Jlc3MgYmFyIFVJIGNvbXBvbmVudC5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUHJvZ3Jlc3NCYXJcIl0gPSBcInByb2dyZXNzQmFyXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIGJvb2xlYW4gdmFsdWUgYXMgYSB0b2dnbGUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlRvZ2dsZVwiXSA9IFwidG9nZ2xlXCI7XG4gICAgLyoqIEBoaWRkZW4gKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiQ29kYUludGVybmFsUmljaFRleHRcIl0gPSBcImNvZGFJbnRlcm5hbFJpY2hUZXh0XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIHZhbHVlIGFzIGEgc2VsZWN0IGxpc3QuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlNlbGVjdExpc3RcIl0gPSBcInNlbGVjdExpc3RcIjtcbn0pKFZhbHVlSGludFR5cGUgfHwgKGV4cG9ydHMuVmFsdWVIaW50VHlwZSA9IFZhbHVlSGludFR5cGUgPSB7fSkpO1xuZXhwb3J0cy5TdHJpbmdIaW50VmFsdWVUeXBlcyA9IFtcbiAgICBWYWx1ZUhpbnRUeXBlLkF0dGFjaG1lbnQsXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIFZhbHVlSGludFR5cGUuVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgIFZhbHVlSGludFR5cGUuRHVyYXRpb24sXG4gICAgVmFsdWVIaW50VHlwZS5FbWFpbCxcbiAgICBWYWx1ZUhpbnRUeXBlLkVtYmVkLFxuICAgIFZhbHVlSGludFR5cGUuSHRtbCxcbiAgICBWYWx1ZUhpbnRUeXBlLkltYWdlUmVmZXJlbmNlLFxuICAgIFZhbHVlSGludFR5cGUuSW1hZ2VBdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuTWFya2Rvd24sXG4gICAgVmFsdWVIaW50VHlwZS5VcmwsXG4gICAgVmFsdWVIaW50VHlwZS5Db2RhSW50ZXJuYWxSaWNoVGV4dCxcbiAgICBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsXG5dO1xuZXhwb3J0cy5OdW1iZXJIaW50VmFsdWVUeXBlcyA9IFtcbiAgICBWYWx1ZUhpbnRUeXBlLkRhdGUsXG4gICAgVmFsdWVIaW50VHlwZS5UaW1lLFxuICAgIFZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgVmFsdWVIaW50VHlwZS5EdXJhdGlvbixcbiAgICBWYWx1ZUhpbnRUeXBlLlBlcmNlbnQsXG4gICAgVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICBWYWx1ZUhpbnRUeXBlLlNsaWRlcixcbiAgICBWYWx1ZUhpbnRUeXBlLlByb2dyZXNzQmFyLFxuICAgIFZhbHVlSGludFR5cGUuU2NhbGUsXG5dO1xuZXhwb3J0cy5Cb29sZWFuSGludFZhbHVlVHlwZXMgPSBbVmFsdWVIaW50VHlwZS5Ub2dnbGVdO1xuZXhwb3J0cy5PYmplY3RIaW50VmFsdWVUeXBlcyA9IFtWYWx1ZUhpbnRUeXBlLlBlcnNvbiwgVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UsIFZhbHVlSGludFR5cGUuU2VsZWN0TGlzdF07XG5leHBvcnRzLkF1dG9jb21wbGV0ZUhpbnRWYWx1ZVR5cGVzID0gW1ZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCwgVmFsdWVIaW50VHlwZS5SZWZlcmVuY2VdO1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiBmb3JtYXRzIHN1cHBvcnRlZCBieSBzY2hlbWFzIHRoYXQgdXNlIHtAbGluayBWYWx1ZUhpbnRUeXBlLkN1cnJlbmN5fS5cbiAqXG4gKiBUaGVzZSBhZmZlY3QgaG93IGEgbnVtZXJpYyB2YWx1ZSBpcyByZW5kZXJlZCBpbiBkb2NzLlxuICovXG52YXIgQ3VycmVuY3lGb3JtYXQ7XG4oZnVuY3Rpb24gKEN1cnJlbmN5Rm9ybWF0KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoZSB2YWx1ZSBzaG91bGQgYmUgcmVuZGVyZWQgYXMgYSBudW1iZXIgd2l0aCBhIGN1cnJlbmN5IHN5bWJvbCBhcyBhIHByZWZpeCwgZS5nLiBgJDIuNTBgLlxuICAgICAqL1xuICAgIEN1cnJlbmN5Rm9ybWF0W1wiQ3VycmVuY3lcIl0gPSBcImN1cnJlbmN5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoZSB2YWx1ZSBzaG91bGQgYmUgcmVuZGVyZWQgYXMgYSBudW1iZXIgd2l0aCBhIGN1cnJlbmN5IHN5bWJvbCBhcyBhIHByZWZpeCwgYnV0IHBhZGRlZFxuICAgICAqIHRvIGFsbG93IHRoZSBudW1lcmljIHZhbHVlcyB0byBsaW5lIHVwIHZlcnRpY2FsbHksIGUuZy5cbiAgICAgKlxuICAgICAqIGBgYFxuICAgICAqICQgICAgICAgMi41MFxuICAgICAqICQgICAgICAyOS45OVxuICAgICAqIGBgYFxuICAgICAqL1xuICAgIEN1cnJlbmN5Rm9ybWF0W1wiQWNjb3VudGluZ1wiXSA9IFwiYWNjb3VudGluZ1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGhvdXQgYSBjdXJyZW5jeSBzeW1ib2wsIGUuZy4gYDIuNTBgLlxuICAgICAqL1xuICAgIEN1cnJlbmN5Rm9ybWF0W1wiRmluYW5jaWFsXCJdID0gXCJmaW5hbmNpYWxcIjtcbn0pKEN1cnJlbmN5Rm9ybWF0IHx8IChleHBvcnRzLkN1cnJlbmN5Rm9ybWF0ID0gQ3VycmVuY3lGb3JtYXQgPSB7fSkpO1xuLyoqXG4gKiBJY29ucyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYSB7QGxpbmsgU2NhbGVTY2hlbWF9LlxuICpcbiAqIEZvciBleGFtcGxlLCB0byByZW5kZXIgYSBzdGFyIHJhdGluZywgdXNlIGEge0BsaW5rIFNjYWxlU2NoZW1hfSB3aXRoIGBpY29uOiBjb2RhLlNjYWxlSWNvblNldC5TdGFyYC5cbiAqL1xudmFyIFNjYWxlSWNvblNldDtcbihmdW5jdGlvbiAoU2NhbGVJY29uU2V0KSB7XG4gICAgU2NhbGVJY29uU2V0W1wiU3RhclwiXSA9IFwic3RhclwiO1xuICAgIFNjYWxlSWNvblNldFtcIkNpcmNsZVwiXSA9IFwiY2lyY2xlXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiRmlyZVwiXSA9IFwiZmlyZVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkJ1Z1wiXSA9IFwiYnVnXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiRGlhbW9uZFwiXSA9IFwiZGlhbW9uZFwiO1xuICAgIFNjYWxlSWNvblNldFtcIkJlbGxcIl0gPSBcImJlbGxcIjtcbiAgICBTY2FsZUljb25TZXRbXCJUaHVtYnNVcFwiXSA9IFwidGh1bWJzdXBcIjtcbiAgICBTY2FsZUljb25TZXRbXCJIZWFydFwiXSA9IFwiaGVhcnRcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaGlsaVwiXSA9IFwiY2hpbGlcIjtcbiAgICBTY2FsZUljb25TZXRbXCJTbWlsZXlcIl0gPSBcInNtaWxleVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkxpZ2h0bmluZ1wiXSA9IFwibGlnaHRuaW5nXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ3VycmVuY3lcIl0gPSBcImN1cnJlbmN5XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ29mZmVlXCJdID0gXCJjb2ZmZWVcIjtcbiAgICBTY2FsZUljb25TZXRbXCJQZXJzb25cIl0gPSBcInBlcnNvblwiO1xuICAgIFNjYWxlSWNvblNldFtcIkJhdHRlcnlcIl0gPSBcImJhdHRlcnlcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDb2NrdGFpbFwiXSA9IFwiY29ja3RhaWxcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDbG91ZFwiXSA9IFwiY2xvdWRcIjtcbiAgICBTY2FsZUljb25TZXRbXCJTdW5cIl0gPSBcInN1blwiO1xuICAgIFNjYWxlSWNvblNldFtcIkNoZWNrbWFya1wiXSA9IFwiY2hlY2ttYXJrXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiTGlnaHRCdWxiXCJdID0gXCJsaWdodGJ1bGJcIjtcbn0pKFNjYWxlSWNvblNldCB8fCAoZXhwb3J0cy5TY2FsZUljb25TZXQgPSBTY2FsZUljb25TZXQgPSB7fSkpO1xuLyoqXG4gKiBEaXNwbGF5IHR5cGVzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhbiB7QGxpbmsgRW1haWxTY2hlbWF9LlxuICovXG52YXIgRW1haWxEaXNwbGF5VHlwZTtcbihmdW5jdGlvbiAoRW1haWxEaXNwbGF5VHlwZSkge1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgYm90aCBpY29uIGFuZCBlbWFpbCAoZGVmYXVsdCkuXG4gICAgICovXG4gICAgRW1haWxEaXNwbGF5VHlwZVtcIkljb25BbmRFbWFpbFwiXSA9IFwiaWNvbkFuZEVtYWlsXCI7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBpY29uIG9ubHkuXG4gICAgICovXG4gICAgRW1haWxEaXNwbGF5VHlwZVtcIkljb25Pbmx5XCJdID0gXCJpY29uT25seVwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgZW1haWwgYWRkcmVzcyBvbmx5LlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJFbWFpbE9ubHlcIl0gPSBcImVtYWlsT25seVwiO1xufSkoRW1haWxEaXNwbGF5VHlwZSB8fCAoZXhwb3J0cy5FbWFpbERpc3BsYXlUeXBlID0gRW1haWxEaXNwbGF5VHlwZSA9IHt9KSk7XG4vKipcbiAqIERpc3BsYXkgdHlwZXMgdGhhdCBjYW4gYmUgdXNlZCB3aXRoIGEge0BsaW5rIExpbmtTY2hlbWF9LlxuICovXG52YXIgTGlua0Rpc3BsYXlUeXBlO1xuKGZ1bmN0aW9uIChMaW5rRGlzcGxheVR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGljb24gb25seS5cbiAgICAgKi9cbiAgICBMaW5rRGlzcGxheVR5cGVbXCJJY29uT25seVwiXSA9IFwiaWNvbk9ubHlcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IFVSTC5cbiAgICAgKi9cbiAgICBMaW5rRGlzcGxheVR5cGVbXCJVcmxcIl0gPSBcInVybFwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgd2ViIHBhZ2UgdGl0bGUuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiVGl0bGVcIl0gPSBcInRpdGxlXCI7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSB0aGUgcmVmZXJlbmNlZCB3ZWIgcGFnZSBhcyBhIGNhcmQuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiQ2FyZFwiXSA9IFwiY2FyZFwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgdGhlIHJlZmVyZW5jZWQgd2ViIHBhZ2UgYXMgYW4gZW1iZWQuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiRW1iZWRcIl0gPSBcImVtYmVkXCI7XG59KShMaW5rRGlzcGxheVR5cGUgfHwgKGV4cG9ydHMuTGlua0Rpc3BsYXlUeXBlID0gTGlua0Rpc3BsYXlUeXBlID0ge30pKTtcbi8qKlxuICogU3RhdGUgb2Ygb3V0bGluZSBvbiBpbWFnZXMgdGhhdCBjYW4gYmUgdXNlZCB3aXRoIGEge0BsaW5rIEltYWdlU2NoZW1hfS5cbiAqL1xudmFyIEltYWdlT3V0bGluZTtcbihmdW5jdGlvbiAoSW1hZ2VPdXRsaW5lKSB7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGhvdXQgb3V0bGluZS4gKi9cbiAgICBJbWFnZU91dGxpbmVbXCJEaXNhYmxlZFwiXSA9IFwiZGlzYWJsZWRcIjtcbiAgICAvKiogSW1hZ2UgaXMgcmVuZGVyZWQgd2l0aCBvdXRsaW5lLiAqL1xuICAgIEltYWdlT3V0bGluZVtcIlNvbGlkXCJdID0gXCJzb2xpZFwiO1xufSkoSW1hZ2VPdXRsaW5lIHx8IChleHBvcnRzLkltYWdlT3V0bGluZSA9IEltYWdlT3V0bGluZSA9IHt9KSk7XG4vKipcbiAqIFN0YXRlIG9mIGNvcm5lcnMgb24gaW1hZ2VzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBJbWFnZVNjaGVtYX0uXG4gKi9cbnZhciBJbWFnZUNvcm5lclN0eWxlO1xuKGZ1bmN0aW9uIChJbWFnZUNvcm5lclN0eWxlKSB7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGggcm91bmRlZCBjb3JuZXJzLiAqL1xuICAgIEltYWdlQ29ybmVyU3R5bGVbXCJSb3VuZGVkXCJdID0gXCJyb3VuZGVkXCI7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGggc3F1YXJlIGNvcm5lcnMuICovXG4gICAgSW1hZ2VDb3JuZXJTdHlsZVtcIlNxdWFyZVwiXSA9IFwic3F1YXJlXCI7XG59KShJbWFnZUNvcm5lclN0eWxlIHx8IChleHBvcnRzLkltYWdlQ29ybmVyU3R5bGUgPSBJbWFnZUNvcm5lclN0eWxlID0ge30pKTtcbi8qKlxuICogSW1hZ2Ugc2hhcGUgc3R5bGVzIHN1cHBvcnRlZCBieSB7QGxpbmsgSW1hZ2VTY2hlbWF9LlxuICovXG52YXIgSW1hZ2VTaGFwZVN0eWxlO1xuKGZ1bmN0aW9uIChJbWFnZVNoYXBlU3R5bGUpIHtcbiAgICAvKiogSW1hZ2UgaXMgcmVuZGVyZWQgbm9ybWFsbHkuICovXG4gICAgSW1hZ2VTaGFwZVN0eWxlW1wiQXV0b1wiXSA9IFwiYXV0b1wiO1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCBhcyBhIGNpcmNsZS4gKi9cbiAgICBJbWFnZVNoYXBlU3R5bGVbXCJDaXJjbGVcIl0gPSBcImNpcmNsZVwiO1xufSkoSW1hZ2VTaGFwZVN0eWxlIHx8IChleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IEltYWdlU2hhcGVTdHlsZSA9IHt9KSk7XG4vKipcbiAqIEVudW1lcmF0aW9uIG9mIHVuaXRzIHN1cHBvcnRlZCBieSBkdXJhdGlvbiBzY2hlbWFzLiBTZWUge0BsaW5rIER1cmF0aW9uU2NoZW1hLm1heFVuaXR9LlxuICovXG52YXIgRHVyYXRpb25Vbml0O1xuKGZ1bmN0aW9uIChEdXJhdGlvblVuaXQpIHtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0aW9ucyBhIGR1cmF0aW9uIGFzIGEgbnVtYmVyIG9mIGRheXMuXG4gICAgICovXG4gICAgRHVyYXRpb25Vbml0W1wiRGF5c1wiXSA9IFwiZGF5c1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRpb25zIGEgZHVyYXRpb24gYXMgYSBudW1iZXIgb2YgaG91cnMuXG4gICAgICovXG4gICAgRHVyYXRpb25Vbml0W1wiSG91cnNcIl0gPSBcImhvdXJzXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBtaW51dGVzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIk1pbnV0ZXNcIl0gPSBcIm1pbnV0ZXNcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0aW9ucyBhIGR1cmF0aW9uIGFzIGEgbnVtYmVyIG9mIHNlY29uZHMuXG4gICAgICovXG4gICAgRHVyYXRpb25Vbml0W1wiU2Vjb25kc1wiXSA9IFwic2Vjb25kc1wiO1xufSkoRHVyYXRpb25Vbml0IHx8IChleHBvcnRzLkR1cmF0aW9uVW5pdCA9IER1cmF0aW9uVW5pdCA9IHt9KSk7XG4vKipcbiAqIFRoZSBzdWJzZXQgb2YgU3RyaW5nSGludFR5cGVzIHRoYXQgZG9uJ3QgaGF2ZSBzcGVjaWZpYyBzY2hlbWEgYXR0cmlidXRlcy5cbiAqL1xuZXhwb3J0cy5TaW1wbGVTdHJpbmdIaW50VmFsdWVUeXBlcyA9IFtcbiAgICBWYWx1ZUhpbnRUeXBlLkF0dGFjaG1lbnQsXG4gICAgVmFsdWVIaW50VHlwZS5IdG1sLFxuICAgIFZhbHVlSGludFR5cGUuTWFya2Rvd24sXG4gICAgVmFsdWVIaW50VHlwZS5VcmwsXG4gICAgVmFsdWVIaW50VHlwZS5FbWFpbCxcbiAgICBWYWx1ZUhpbnRUeXBlLkNvZGFJbnRlcm5hbFJpY2hUZXh0LFxuXTtcbi8qKlxuICogQW4gaWRlbnRpZmllciBmb3IgdGhlIHZhbHVlIG9mIGEgcHJvcGVydHkgZm9yIHVzZSBpbiB0aGUge0BsaW5rIFByb3BlcnR5SWRlbnRpZmllckRldGFpbHMubGFiZWx9IGZpZWxkLlxuICogV2hlbiB1c2VkLCB0aGlzIHdpbGwgYmUgc3Vic3RpdHV0ZWQgd2l0aCB0aGUgdmFsdWUgb2YgdGhlIHByb3BlcnR5IGZvciB0aGUgZmluYWwgb3V0cHV0IG9mIHRoZSBsYWJlbC5cbiAqXG4gKiBJZiBub3QgcHJlc2VudCwgdGhlIGxhYmVsIHdpbGwgYmUgdXNlZCBhcy1pcyBpbiB0aGUgZGVmYXVsdCBsYWJlbCBmb3JtYXQgb2YgJ1xce2xhYmVsXFx9OiBcXHtWQUxVRVxcfScuXG4gKi9cbmV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSAne1ZBTFVFfSc7XG4vKipcbiAqIFNwZWNpZmllcyBob3cgdGhpcyBwcm9wZXJ0eSBzaG91bGQgYmUgaW5kZXhlZC5cbiAqIEBoaWRkZW5cbiAqL1xudmFyIEluZGV4aW5nU3RyYXRlZ3k7XG4oZnVuY3Rpb24gKEluZGV4aW5nU3RyYXRlZ3kpIHtcbiAgICBJbmRleGluZ1N0cmF0ZWd5W1wiU3RhbmRhcmRcIl0gPSBcInN0YW5kYXJkXCI7XG4gICAgSW5kZXhpbmdTdHJhdGVneVtcIlJhd1wiXSA9IFwicmF3XCI7XG59KShJbmRleGluZ1N0cmF0ZWd5IHx8IChleHBvcnRzLkluZGV4aW5nU3RyYXRlZ3kgPSBJbmRleGluZ1N0cmF0ZWd5ID0ge30pKTtcbi8qKlxuICogVGhlIHR5cGUgb2YgcHJpbmNpcGFsIHRoYXQgY2FuIGJlIGFwcGxpZWQgdG8gYSBwZXJtaXNzaW9uLlxuICpcbiAqIFRPRE8oc2FtKTogVW5oaWRlIHRoaXNcbiAqIEBoaWRkZW5cbiAqL1xudmFyIFByaW5jaXBhbFR5cGU7XG4oZnVuY3Rpb24gKFByaW5jaXBhbFR5cGUpIHtcbiAgICBQcmluY2lwYWxUeXBlW1wiVXNlclwiXSA9IFwidXNlclwiO1xuICAgIFByaW5jaXBhbFR5cGVbXCJHcm91cFwiXSA9IFwiZ3JvdXBcIjtcbiAgICAvKipcbiAgICAgKiBAZGVwcmVjYXRlZFxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBQcmluY2lwYWxUeXBlW1wiQW55b25lXCJdID0gXCJhbnlvbmVcIjtcbiAgICBQcmluY2lwYWxUeXBlW1wiQWxsVXNlcnNcIl0gPSBcImFsbFVzZXJzXCI7XG4gICAgUHJpbmNpcGFsVHlwZVtcIkRvbWFpblwiXSA9IFwiZG9tYWluXCI7XG59KShQcmluY2lwYWxUeXBlIHx8IChleHBvcnRzLlByaW5jaXBhbFR5cGUgPSBQcmluY2lwYWxUeXBlID0ge30pKTtcbi8qKlxuICogVGhlIHR5cGUgb2YgcGVybWlzc2lvbi5cbiAqIERlbGVnYXRlZCBwZXJtaXNzaW9ucyBhcmUgcGVybWlzc2lvbnMgdGhhdCBhcmUgaW5oZXJpdGVkIGZyb20gYW5vdGhlciBvYmplY3QgdGhhdCBhcmVuJ3RcbiAqIHdpdGhpbiB0aGUgc2FtZSBzeW5jIHRhYmxlLlxuICogRGlyZWN0IHBlcm1pc3Npb25zIGFyZSBwZXJtaXNzaW9ucyB0aGF0IGFyZSBkaXJlY3RseSBhcHBsaWVkIHRvIHRoZSBvYmplY3QuIEUuZy4gYSB1c2VyIG9yIGdyb3VwLCBldGNcbiAqIFRPRE8oZHJldyk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBQZXJtaXNzaW9uVHlwZTtcbihmdW5jdGlvbiAoUGVybWlzc2lvblR5cGUpIHtcbiAgICBQZXJtaXNzaW9uVHlwZVtcIkRlbGVnYXRlZFwiXSA9IFwiZGVsZWdhdGVkXCI7XG4gICAgUGVybWlzc2lvblR5cGVbXCJEaXJlY3RcIl0gPSBcImRpcmVjdFwiO1xufSkoUGVybWlzc2lvblR5cGUgfHwgKGV4cG9ydHMuUGVybWlzc2lvblR5cGUgPSBQZXJtaXNzaW9uVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIGNvbnRlbnQgaW4gdGhpcyBhdHRyaWJ1dGlvbiBub2RlLlxuICpcbiAqIE11bHRpcGxlIGF0dHJpYnV0aW9uIG5vZGVzIGNhbiBiZSByZW5kZXJlZCBhbGwgdG9nZXRoZXIsIGZvciBleGFtcGxlIHRvIGhhdmVcbiAqIGF0dHJpYnV0aW9uIHRoYXQgY29udGFpbnMgYm90aCB0ZXh0IGFuZCBhIGxvZ28gaW1hZ2UuXG4gKlxuICogQHNlZSBbU3RydWN0dXJpbmcgZGF0YSB3aXRoIHNjaGVtYXMgLSBEYXRhIGF0dHJpYnV0aW9uXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9hZHZhbmNlZC9zY2hlbWFzLyNhdHRyaWJ1dGlvbilcbiAqL1xudmFyIEF0dHJpYnV0aW9uTm9kZVR5cGU7XG4oZnVuY3Rpb24gKEF0dHJpYnV0aW9uTm9kZVR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBUZXh0IGF0dHJpYnV0aW9uIGNvbnRlbnQuXG4gICAgICovXG4gICAgQXR0cmlidXRpb25Ob2RlVHlwZVtBdHRyaWJ1dGlvbk5vZGVUeXBlW1wiVGV4dFwiXSA9IDFdID0gXCJUZXh0XCI7XG4gICAgLyoqXG4gICAgICogQSBoeXBlcmxpbmsgcG9pbnRpbmcgdG8gdGhlIGRhdGEgc291cmNlLlxuICAgICAqL1xuICAgIEF0dHJpYnV0aW9uTm9kZVR5cGVbQXR0cmlidXRpb25Ob2RlVHlwZVtcIkxpbmtcIl0gPSAyXSA9IFwiTGlua1wiO1xuICAgIC8qKlxuICAgICAqIEFuIGltYWdlLCBvZnRlbiBhIGxvZ28gb2YgdGhlIGRhdGEgc291cmNlLlxuICAgICAqL1xuICAgIEF0dHJpYnV0aW9uTm9kZVR5cGVbQXR0cmlidXRpb25Ob2RlVHlwZVtcIkltYWdlXCJdID0gM10gPSBcIkltYWdlXCI7XG59KShBdHRyaWJ1dGlvbk5vZGVUeXBlIHx8IChleHBvcnRzLkF0dHJpYnV0aW9uTm9kZVR5cGUgPSBBdHRyaWJ1dGlvbk5vZGVUeXBlID0ge30pKTtcbi8qKlxuICogQSBoZWxwZXIgZm9yIGNvbnN0cnVjdGluZyBhdHRyaWJ1dGlvbiB0ZXh0LCBsaW5rcywgb3IgaW1hZ2VzIHRoYXQgcmVuZGVyIGFsb25nIHdpdGggYSBQYWNrIHZhbHVlLlxuICpcbiAqIE1hbnkgQVBJcyBoYXZlIGxpY2Vuc2luZyByZXF1aXJlbWVudHMgdGhhdCBhc2sgZm9yIHNwZWNpZmljIGF0dHJpYnV0aW9uIHRvIGJlIGluY2x1ZGVkXG4gKiB3aGVuIHVzaW5nIHRoZWlyIGRhdGEuIEZvciBleGFtcGxlLCBhIHN0b2NrIHBob3RvIEFQSSBtYXkgcmVxdWlyZSBhdHRyaWJ1dGlvbiB0ZXh0XG4gKiBhbmQgYSBsb2dvLlxuICpcbiAqIEFueSB7QGxpbmsgSWRlbnRpdHlEZWZpbml0aW9ufSBjYW4gaW5jbHVkZSBvbmUgb3IgbW9yZSBhdHRyaWJ1dGlvbiBub2RlcyB0aGF0IHdpbGwgYmVcbiAqIHJlbmRlcmVkIGFueSB0aW1lIGEgdmFsdWUgd2l0aCB0aGF0IGlkZW50aXR5IGlzIHJlbmRlcmVkIGluIGEgZG9jLlxuICovXG5mdW5jdGlvbiBtYWtlQXR0cmlidXRpb25Ob2RlKG5vZGUpIHtcbiAgICByZXR1cm4gbm9kZTtcbn1cbmV4cG9ydHMubWFrZUF0dHJpYnV0aW9uTm9kZSA9IG1ha2VBdHRyaWJ1dGlvbk5vZGU7XG5mdW5jdGlvbiBpc09iamVjdCh2YWwpIHtcbiAgICByZXR1cm4gQm9vbGVhbih2YWwgJiYgdmFsLnR5cGUgPT09IFZhbHVlVHlwZS5PYmplY3QpO1xufVxuZXhwb3J0cy5pc09iamVjdCA9IGlzT2JqZWN0O1xuZnVuY3Rpb24gaXNBcnJheSh2YWwpIHtcbiAgICByZXR1cm4gQm9vbGVhbih2YWwgJiYgdmFsLnR5cGUgPT09IFZhbHVlVHlwZS5BcnJheSk7XG59XG5leHBvcnRzLmlzQXJyYXkgPSBpc0FycmF5O1xuZnVuY3Rpb24gdW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zKHNjaGVtYSkge1xuICAgIHJldHVybiBCb29sZWFuKHNjaGVtYSA9PT0gbnVsbCB8fCBzY2hlbWEgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHNjaGVtYS5jb2RhVHlwZSkgJiYgW1ZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCwgVmFsdWVIaW50VHlwZS5SZWZlcmVuY2VdLmluY2x1ZGVzKHNjaGVtYS5jb2RhVHlwZSk7XG59XG5leHBvcnRzLnVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyA9IHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucztcbmZ1bmN0aW9uIG1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlKHNjaGVtYSkge1xuICAgIGNvbnN0IHVud3JhcHBlZFNjaGVtYSA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWEoc2NoZW1hKTtcbiAgICBpZiAodW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zKHVud3JhcHBlZFNjaGVtYSkpIHtcbiAgICAgICAgcmV0dXJuIHVud3JhcHBlZFNjaGVtYS5vcHRpb25zO1xuICAgIH1cbn1cbmV4cG9ydHMubWF5YmVTY2hlbWFPcHRpb25zVmFsdWUgPSBtYXliZVNjaGVtYU9wdGlvbnNWYWx1ZTtcbi8qKlxuICogUHVsbHMgb3V0IHRoZSBpdGVtIHR5cGUgb2YgYW4gQXJyYXkgc2NoZW1hLCByZXR1cm5pbmcgdW5kZWZpbmVkIGlmIHRoZSBBcnJheSBjb250YWlucyBhbm90aGVyIEFycmF5LlxuICovXG5mdW5jdGlvbiBtYXliZVVud3JhcEFycmF5U2NoZW1hKHZhbCkge1xuICAgIGlmICghaXNBcnJheSh2YWwpKSB7XG4gICAgICAgIHJldHVybiB2YWw7XG4gICAgfVxuICAgIGlmICghaXNBcnJheSh2YWwuaXRlbXMpKSB7XG4gICAgICAgIHJldHVybiB2YWwuaXRlbXM7XG4gICAgfVxufVxuZXhwb3J0cy5tYXliZVVud3JhcEFycmF5U2NoZW1hID0gbWF5YmVVbndyYXBBcnJheVNjaGVtYTtcbi8qKlxuICogVXRpbGl0eSB0aGF0IGV4YW1pbmVzIGEgSmF2YVNjcmlwdCB2YWx1ZSBhbmQgYXR0ZW1wdHMgdG8gaW5mZXIgYSBzY2hlbWEgZGVmaW5pdGlvblxuICogdGhhdCBkZXNjcmliZXMgaXQuXG4gKlxuICogSXQgaXMgdmFzdGx5IHByZWZlcmFibGUgdG8gZGVmaW5lIGEgc2NoZW1hIG1hbnVhbGx5LiBBIGNsZWFyIGFuZCBhY2N1cmF0ZSBzY2hlbWEgaXMgb25lIG9mIHRoZVxuICogZnVuZGFtZW50YWxzIG9mIGEgZ29vZCBwYWNrLiBIb3dldmVyLCBmb3IgZGF0YSB0aGF0IGlzIHRydWx5IGR5bmFtaWMgZm9yIHdoaWNoIGEgc2NoZW1hIGNhbid0XG4gKiBiZSBrbm93biBpbiBhZHZhbmNlIG5vciBjYW4gYSBmdW5jdGlvbiBiZSB3cml0dGVuIHRvIGdlbmVyYXRlIGEgZHluYW1pYyBzY2hlbWEgZnJvbSBvdGhlclxuICogaW5wdXRzLCBpdCBtYXkgYmUgdXNlZnVsIHRvIHVzIHRoaXMgaGVscGVyIHRvIHNuaWZmIHRoZSByZXR1cm4gdmFsdWUgYW5kIGdlbmVyYXRlIGEgYmFzaWNcbiAqIGluZmVycmVkIHNjaGVtYSBmcm9tIGl0LlxuICpcbiAqIFRoaXMgdXRpbGl0eSBkb2VzIE5PVCBhdHRlbXB0IHRvIGRldGVybWluZSB7QGxpbmsgT2JqZWN0U2NoZW1hRGVmaW5pdGlvbi5pZFByb3BlcnR5fSBvclxuICoge0BsaW5rIE9iamVjdFNjaGVtYURlZmluaXRpb24uZGlzcGxheVByb3BlcnR5fSBhdHRyaWJ1dGVzIGZvclxuICogYW4gb2JqZWN0IHNjaGVtYSwgdGhvc2UgYXJlIGxlZnQgdW5kZWZpbmVkLlxuICovXG5mdW5jdGlvbiBnZW5lcmF0ZVNjaGVtYShvYmopIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShvYmopKSB7XG4gICAgICAgIGlmIChvYmoubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ011c3QgaGF2ZSByZXByZXNlbnRhdGl2ZSB2YWx1ZS4nKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geyB0eXBlOiBWYWx1ZVR5cGUuQXJyYXksIGl0ZW1zOiBnZW5lcmF0ZVNjaGVtYShvYmpbMF0pIH07XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnb2JqZWN0Jykge1xuICAgICAgICBjb25zdCBwcm9wZXJ0aWVzID0ge307XG4gICAgICAgIGlmIChvYmogPT09IG51bGwpIHtcbiAgICAgICAgICAgIC8vIERlZmF1bHQgbnVsbHMgdG8gc3RyaW5nIHdoaWNoIGlzIHRoZSBsZWFzdCBjb21tb24gZGVub21pbmF0b3IuXG4gICAgICAgICAgICByZXR1cm4geyB0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nIH07XG4gICAgICAgIH1cbiAgICAgICAgZm9yIChjb25zdCBrZXkgaW4gb2JqKSB7XG4gICAgICAgICAgICBpZiAob2JqLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgICAgICBwcm9wZXJ0aWVzW2tleV0gPSBnZW5lcmF0ZVNjaGVtYShvYmpba2V5XSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLk9iamVjdCwgcHJvcGVydGllcyB9O1xuICAgIH1cbiAgICBlbHNlIGlmICh0eXBlb2Ygb2JqID09PSAnc3RyaW5nJykge1xuICAgICAgICByZXR1cm4geyB0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nIH07XG4gICAgfVxuICAgIGVsc2UgaWYgKHR5cGVvZiBvYmogPT09ICdib29sZWFuJykge1xuICAgICAgICByZXR1cm4geyB0eXBlOiBWYWx1ZVR5cGUuQm9vbGVhbiB9O1xuICAgIH1cbiAgICBlbHNlIGlmICh0eXBlb2Ygb2JqID09PSAnbnVtYmVyJykge1xuICAgICAgICByZXR1cm4geyB0eXBlOiBWYWx1ZVR5cGUuTnVtYmVyIH07XG4gICAgfVxuICAgIHJldHVybiAoMCwgZW5zdXJlXzUuZW5zdXJlVW5yZWFjaGFibGUpKG9iaik7XG59XG5leHBvcnRzLmdlbmVyYXRlU2NoZW1hID0gZ2VuZXJhdGVTY2hlbWE7XG4vKipcbiAqIEEgd3JhcHBlciBmb3IgY3JlYXRpbmcgYW55IHNjaGVtYSBkZWZpbml0aW9uLlxuICpcbiAqIElmIHlvdSBhcmUgY3JlYXRpbmcgYSBzY2hlbWEgZm9yIGFuIG9iamVjdCAoYXMgb3Bwb3NlZCB0byBhIHNjYWxhciBvciBhcnJheSksXG4gKiB1c2UgdGhlIG1vcmUgc3BlY2lmaWMge0BsaW5rIG1ha2VPYmplY3RTY2hlbWF9LlxuICpcbiAqIEl0IGlzIGFsd2F5cyByZWNvbW1lbmRlZCB0byB1c2Ugd3JhcHBlciBmdW5jdGlvbnMgZm9yIGNyZWF0aW5nIHRvcC1sZXZlbCBzY2hlbWFcbiAqIG9iamVjdHMgcmF0aGVyIHRoYW4gc3BlY2lmeWluZyBvYmplY3QgbGl0ZXJhbHMuIFdyYXBwZXJzIHZhbGlkYXRlIHlvdXIgc2NoZW1hc1xuICogYXQgY3JlYXRpb24gdGltZSwgcHJvdmlkZSBiZXR0ZXIgVHlwZVNjcmlwdCB0eXBlIGluZmVyZW5jZSwgYW5kIGNhbiByZWR1Y2VcbiAqIGJvaWxlcnBsYXRlLlxuICpcbiAqIEF0IHRoaXMgdGltZSwgdGhpcyB3cmFwcGVyIHByb3ZpZGVzIG9ubHkgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsXG4gKiBidXQgaXQgbWF5IGRvIHZhbGlkYXRpb24gaW4gYSBmdXR1cmUgU0RLIHZlcnNpb24uXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogY29kYS5tYWtlU2NoZW1hKHtcbiAqICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gKiAgIGl0ZW1zOiB7dHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nfSxcbiAqIH0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG1ha2VTY2hlbWEoc2NoZW1hKSB7XG4gICAgcmV0dXJuIHNjaGVtYTtcbn1cbmV4cG9ydHMubWFrZVNjaGVtYSA9IG1ha2VTY2hlbWE7XG4vKipcbiAqIEEgd3JhcHBlciBmb3IgY3JlYXRpbmcgYSBzY2hlbWEgZGVmaW5pdGlvbiBmb3IgYW4gb2JqZWN0IHZhbHVlLlxuICpcbiAqIEl0IGlzIGFsd2F5cyByZWNvbW1lbmRlZCB0byB1c2Ugd3JhcHBlciBmdW5jdGlvbnMgZm9yIGNyZWF0aW5nIHRvcC1sZXZlbCBzY2hlbWFcbiAqIG9iamVjdHMgcmF0aGVyIHRoYW4gc3BlY2lmeWluZyBvYmplY3QgbGl0ZXJhbHMuIFdyYXBwZXJzIHZhbGlkYXRlIHlvdXIgc2NoZW1hc1xuICogYXQgY3JlYXRpb24gdGltZSwgcHJvdmlkZSBiZXR0ZXIgVHlwZVNjcmlwdCB0eXBlIGluZmVyZW5jZSwgYW5kIGNhbiByZWR1Y2VcbiAqIGJvaWxlcnBsYXRlLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gKiAgIGlkOiBcImVtYWlsXCIsXG4gKiAgIHByaW1hcnk6IFwibmFtZVwiLFxuICogICBwcm9wZXJ0aWVzOiB7XG4gKiAgICAgZW1haWw6IHt0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAqICAgICBuYW1lOiB7dHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLCByZXF1aXJlZDogdHJ1ZX0sXG4gKiAgIH0sXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlT2JqZWN0U2NoZW1hKHNjaGVtYURlZikge1xuICAgIGNvbnN0IHNjaGVtYSA9IHsgLi4uc2NoZW1hRGVmLCB0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0IH07XG4gICAgLy8gSW4gY2FzZSBhIHNpbmdsZSBzY2hlbWEgb2JqZWN0IHdhcyB1c2VkIGZvciBtdWx0aXBsZSBwcm9wZXJ0aWVzLCBtYWtlIGNvcGllcyBmb3IgZWFjaCBvZiB0aGVtLlxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHNjaGVtYS5wcm9wZXJ0aWVzKSkge1xuICAgICAgICAvLyAndHlwZScgd2FzIGp1c3QgY3JlYXRlZCBmcm9tIHNjcmF0Y2ggYWJvdmVcbiAgICAgICAgaWYgKGtleSAhPT0gJ3R5cGUnKSB7XG4gICAgICAgICAgICAvLyBUeXBlc2NyaXB0IGRvZXNuJ3QgbGlrZSB0aGUgcmF3IHNjaGVtYS5wcm9wZXJ0aWVzW2tleV0gKG9uIHRoZSBsZWZ0IG9ubHkgdGhvdWdoLi4uKVxuICAgICAgICAgICAgY29uc3QgdHlwZWRLZXkgPSBrZXk7XG4gICAgICAgICAgICBjb25zdCBzY2hlbWFGb3JPcHRpb25zID0gbWF5YmVVbndyYXBBcnJheVNjaGVtYShzY2hlbWEucHJvcGVydGllc1trZXldKTtcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvbnNWYWx1ZSA9IHNjaGVtYUZvck9wdGlvbnMgPT09IG51bGwgfHwgc2NoZW1hRm9yT3B0aW9ucyA9PT0gdm9pZCAwID8gdm9pZCAwIDogc2NoZW1hRm9yT3B0aW9ucy5vcHRpb25zO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uc0Z1bmN0aW9uID0gdHlwZW9mIG9wdGlvbnNWYWx1ZSA9PT0gJ2Z1bmN0aW9uJyA/IG9wdGlvbnNWYWx1ZSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIHNjaGVtYS5wcm9wZXJ0aWVzW3R5cGVkS2V5XSA9ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoc2NoZW1hLnByb3BlcnRpZXNba2V5XSk7XG4gICAgICAgICAgICAvLyBPcHRpb25zIGdldHMgbWFudWFsbHkgY29waWVkIG92ZXIgYmVjYXVzZSBpdCBtYXkgYmUgYSBmdW5jdGlvbiwgd2hpY2ggZGVlcENvcHkgd291bGRuJ3RcbiAgICAgICAgICAgIC8vIHN1cHBvcnQuXG4gICAgICAgICAgICBpZiAob3B0aW9uc0Z1bmN0aW9uKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc2NoZW1hQ29weUZvck9wdGlvbnMgPSBtYXliZVVud3JhcEFycmF5U2NoZW1hKHNjaGVtYS5wcm9wZXJ0aWVzW3R5cGVkS2V5XSk7XG4gICAgICAgICAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoc2NoZW1hQ29weUZvck9wdGlvbnMsICdkZWVwQ29weSgpIGJyb2tlIG1heWJlVW53cmFwQXJyYXlTY2hlbWE/Li4uJyk7XG4gICAgICAgICAgICAgICAgc2NoZW1hQ29weUZvck9wdGlvbnMub3B0aW9ucyA9IG9wdGlvbnNGdW5jdGlvbjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICB2YWxpZGF0ZU9iamVjdFNjaGVtYShzY2hlbWEpO1xuICAgIHJldHVybiBzY2hlbWE7XG59XG5leHBvcnRzLm1ha2VPYmplY3RTY2hlbWEgPSBtYWtlT2JqZWN0U2NoZW1hO1xuZnVuY3Rpb24gdmFsaWRhdGVPYmplY3RTY2hlbWEoc2NoZW1hKSB7XG4gICAgLy8gVE9ETyhqb25hdGhhbik6IFRoZXNlIHNob3VsZCBhbGwgbW92ZSB0byB1cGxvYWRfdmFsaWRhdGlvbiBjaGVja3MsIHNpbmNlIHRoZXNlIGFyZW4ndCBnZXR0aW5nXG4gICAgLy8gZW5mb3JjZWQgb24gdXBsb2FkIGFuZCBhIGhhY2tlZCBDTEkgY291bGQganVzdCBieXBhc3MgdGhlc2UuXG4gICAgLy8gVGhlc2UgYXJlbid0IHBhcnRpY3VsYXJseSBpbXBvcnRhbnQgY2hlY2tzLCB0aGV5J3JlIG1vcmUganVzdCBhaWRzIGZvciB0aGUgbWFrZXJcbiAgICAvLyBzbyB0aGF0IHRoZWlyIHJlZmVyZW5jZSBhbmQgcGVvcGxlIHZhbHVlcyB3b24ndCBiZSBicm9rZW4gYXQgcnVudGltZS5cbiAgICBpZiAoc2NoZW1hLmNvZGFUeXBlID09PSBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSkge1xuICAgICAgICBjb25zdCB7IGlkLCBpZGVudGl0eSwgcHJpbWFyeSB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICAgICAgY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoaWQsICdpZFByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoaWRlbnRpdHksICdpZGVudGl0eScsIHNjaGVtYS5jb2RhVHlwZSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKHByaW1hcnksICdkaXNwbGF5UHJvcGVydHknLCBzY2hlbWEuY29kYVR5cGUpO1xuICAgICAgICBjaGVja1NjaGVtYVByb3BlcnR5SXNSZXF1aXJlZCgoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZCksIHNjaGVtYSwgJ2lkUHJvcGVydHknKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykocHJpbWFyeSksIHNjaGVtYSwgJ2Rpc3BsYXlQcm9wZXJ0eScpO1xuICAgIH1cbiAgICBpZiAoc2NoZW1hLmNvZGFUeXBlID09PSBWYWx1ZUhpbnRUeXBlLlBlcnNvbikge1xuICAgICAgICBjb25zdCB7IGlkIH0gPSAoMCwgbWlncmF0aW9uXzEub2JqZWN0U2NoZW1hSGVscGVyKShzY2hlbWEpO1xuICAgICAgICBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShpZCwgJ2lkUHJvcGVydHknLCBzY2hlbWEuY29kYVR5cGUpO1xuICAgICAgICBjaGVja1NjaGVtYVByb3BlcnR5SXNSZXF1aXJlZCgoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZCksIHNjaGVtYSwgJ2lkUHJvcGVydHknKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBbX3Byb3BlcnR5S2V5LCBwcm9wZXJ0eVNjaGVtYV0gb2YgT2JqZWN0LmVudHJpZXMoc2NoZW1hLnByb3BlcnRpZXMpKSB7XG4gICAgICAgIGlmIChwcm9wZXJ0eVNjaGVtYS50eXBlID09PSBWYWx1ZVR5cGUuT2JqZWN0KSB7XG4gICAgICAgICAgICB2YWxpZGF0ZU9iamVjdFNjaGVtYShwcm9wZXJ0eVNjaGVtYSk7XG4gICAgICAgIH1cbiAgICB9XG59XG5mdW5jdGlvbiBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShmaWVsZCwgZmllbGROYW1lLCBjb2RhVHlwZSkge1xuICAgICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGZpZWxkLCBgT2JqZWN0cyB3aXRoIGNvZGFUeXBlIFwiJHtjb2RhVHlwZX1cIiByZXF1aXJlIGEgXCIke2ZpZWxkTmFtZX1cIiBwcm9wZXJ0eSBpbiB0aGUgc2NoZW1hIGRlZmluaXRpb24uYCk7XG59XG5mdW5jdGlvbiBjaGVja1NjaGVtYVByb3BlcnR5SXNSZXF1aXJlZChmaWVsZCwgc2NoZW1hLCByZWZlcmVuY2VkQnlQcm9wZXJ0eU5hbWUpIHtcbiAgICBjb25zdCB7IHByb3BlcnRpZXMsIGNvZGFUeXBlIH0gPSBzY2hlbWE7XG4gICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikocHJvcGVydGllc1tmaWVsZF0sIGAke3JlZmVyZW5jZWRCeVByb3BlcnR5TmFtZX0gc2V0IHRvIHVuZGVmaW5lZCBmaWVsZCBcIiR7ZmllbGR9XCJgKTtcbiAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKShwcm9wZXJ0aWVzW2ZpZWxkXS5yZXF1aXJlZCwgYEZpZWxkIFwiJHtmaWVsZH1cIiBtdXN0IGJlIG1hcmtlZCBhcyByZXF1aXJlZCBpbiBzY2hlbWEgd2l0aCBjb2RhVHlwZSBcIiR7Y29kYVR5cGV9XCIuYCk7XG59XG4vKipcbiAqIE5vcm1hbGl6ZXMgYSBzY2hlbWEga2V5IGludG8gUGFzY2FsQ2FzZS5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplU2NoZW1hS2V5KGtleSkge1xuICAgIC8vIENvbG9ucyBjYXVzZSBwcm9ibGVtcyBpbiBvdXIgZm9ybXVsYSBoYW5kbGluZy5cbiAgICByZXR1cm4gKDAsIHBhc2NhbGNhc2VfMS5kZWZhdWx0KShrZXkpLnJlcGxhY2UoLzovZywgJ18nKTtcbn1cbmV4cG9ydHMubm9ybWFsaXplU2NoZW1hS2V5ID0gbm9ybWFsaXplU2NoZW1hS2V5O1xuLyoqXG4gKiBOb3JtYWxpemVzIGEgc2NoZW1hIHByb3BlcnR5IGtleSBwYXRoLiBUaGlzIGludGVycHJldHMgXCIuXCJzIGFzIGFjY2Vzc2luZyBvYmplY3QgcHJvcGVydGllc1xuICogYW5kIFwiW11cIiBhcyBhY2Nlc3NpbmcgYXJyYXkgaXRlbXMuIFVzZXMgbm9ybWFsaXplU2NoZW1hS2V5IHRvIG5vcm1hbGl6ZSBlYWNoIHBhcnQgaW4tYmV0d2Vlbi5cbiAqXG4gKiBUaGlzIGlzIHVzZWQgZm9yIG9iamVjdCBzY2hlbWEgcHJvcGVydGllcyB0aGF0IHN1cHBvcnQgcGF0aCBwcm9qZWN0aW9uLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWFLZXlQYXRoKGtleSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIHtcbiAgICAvLyBUcnkgYW4gZXhhY3QgbWF0Y2ggb24gdGhlIHByb3BlcnRpZXMgZmlyc3QuXG4gICAgaWYgKG5vcm1hbGl6ZWRQcm9wZXJ0aWVzLmhhc093blByb3BlcnR5KG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpKSkge1xuICAgICAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hS2V5KGtleSk7XG4gICAgfVxuICAgIC8vIFRyeSBzcGxpdHRpbmcgYnkgLiB0byBoYW5kbGUganNvbiBwYXRocy5cbiAgICByZXR1cm4ga2V5XG4gICAgICAgIC5zcGxpdCgnLicpXG4gICAgICAgIC5tYXAodmFsID0+IHtcbiAgICAgICAgbGV0IHBhcnRUb05vcm1hbGl6ZSA9IHZhbDtcbiAgICAgICAgbGV0IHBhcnRUb0lnbm9yZU5vcm1hbGl6YXRpb24gPSAnJztcbiAgICAgICAgLy8gSGFuZGxlcyBhcnJheSBwYXRoaW5nLlxuICAgICAgICBpZiAodmFsLmluY2x1ZGVzKCdbJykpIHtcbiAgICAgICAgICAgIHBhcnRUb05vcm1hbGl6ZSA9IHZhbC5zdWJzdHJpbmcoMCwgdmFsLmluZGV4T2YoJ1snKSk7XG4gICAgICAgICAgICBwYXJ0VG9JZ25vcmVOb3JtYWxpemF0aW9uID0gdmFsLnN1YnN0cmluZyh2YWwuaW5kZXhPZignWycpKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hS2V5KHBhcnRUb05vcm1hbGl6ZSkgKyBwYXJ0VG9JZ25vcmVOb3JtYWxpemF0aW9uO1xuICAgIH0pXG4gICAgICAgIC5qb2luKCcuJyk7XG59XG5leHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleVBhdGggPSBub3JtYWxpemVTY2hlbWFLZXlQYXRoO1xuLyoqXG4gKiBOb3JtYWxpemVzIGEgc2NoZW1hIFByb3BlcnR5SWRlbnRpZmllciBieSBjb252ZXJ0aW5nIGl0IHRvIFBhc2NhbENhc2UuXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgaWYgKHR5cGVvZiBrZXkgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHJldHVybiBub3JtYWxpemVTY2hlbWFLZXlQYXRoKGtleSwgbm9ybWFsaXplZFByb3BlcnRpZXMpO1xuICAgIH1cbiAgICBjb25zdCB7IGxhYmVsLCBwcm9wZXJ0eTogdmFsdWUsIHBsYWNlaG9sZGVyLCAuLi5yZXN0IH0gPSBrZXk7XG4gICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgIHJldHVybiB7XG4gICAgICAgIHByb3BlcnR5OiBub3JtYWxpemVTY2hlbWFLZXlQYXRoKHZhbHVlLCBub3JtYWxpemVkUHJvcGVydGllcyksXG4gICAgICAgIGxhYmVsLFxuICAgICAgICBwbGFjZWhvbGRlcixcbiAgICB9O1xufVxuZnVuY3Rpb24gbm9ybWFsaXplSW5kZXhQcm9wZXJ0eSh2YWx1ZSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIHtcbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiAnc3RyYXRlZ3knIGluIHZhbHVlKSB7XG4gICAgICAgIGNvbnN0IHsgcHJvcGVydHksIHN0cmF0ZWd5LCAuLi5yZXN0IH0gPSB2YWx1ZTtcbiAgICAgICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcHJvcGVydHk6IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihwcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICAgICAgc3RyYXRlZ3ksXG4gICAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodmFsdWUsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKTtcbn1cbmZ1bmN0aW9uIG5vcm1hbGl6ZUluZGV4RGVmaW5pdGlvbihpbmRleCwgbm9ybWFsaXplZFByb3BlcnRpZXMpIHtcbiAgICBjb25zdCB7IHByb3BlcnRpZXMsIGNvbnRleHRQcm9wZXJ0aWVzLCBwb3B1bGFyaXR5UmFua1Byb3BlcnR5LCAuLi5yZXN0IH0gPSBpbmRleDtcbiAgICAoMCwgZW5zdXJlXzMuZW5zdXJlTmV2ZXIpKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgcHJvcGVydGllczogcHJvcGVydGllcy5tYXAocHJvcCA9PiBub3JtYWxpemVJbmRleFByb3BlcnR5KHByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSksXG4gICAgICAgIGNvbnRleHRQcm9wZXJ0aWVzOiBjb250ZXh0UHJvcGVydGllc1xuICAgICAgICAgICAgPyBjb250ZXh0UHJvcGVydGllcy5tYXAocHJvcCA9PiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocHJvcCwgbm9ybWFsaXplZFByb3BlcnRpZXMpKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHBvcHVsYXJpdHlSYW5rUHJvcGVydHk6IHBvcHVsYXJpdHlSYW5rUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgfTtcbn1cbi8qKlxuICogQXR0ZW1wdHMgdG8gdHJhbnNmb3JtIGEgcHJvcGVydHkgdmFsdWUgKHdoaWNoIG1heSBiZSBhIGpzb24tcGF0aCBzdHJpbmcgb3IgYSBub3JtYWwgb2JqZWN0IHNjaGVtYSBwcm9wZXJ0eSkgaW50b1xuICogYSBwYXRoIHRvIGFjY2VzcyB0aGUgcmVsZXZhbnQgc2NoZW1hLiBTcGVjaWZpY2FsbHkgdGhpcyBoYW5kbGVzIHRoZSBjYXNlIG9mXG4gKiAgIDEpIG9iamVjdCBzY2hlbWFzIHdoaWNoIGhhdmUgYW4gaW50ZXJtZWRpYXRlIGBwcm9wZXJ0aWVzYCBvYmplY3QgYW5kXG4gKiAgIDIpIGFycmF5IHNjaGVtYXMgd2hpY2ggaGF2ZSBhbiBpbnRlcm1lZGlhdGUgYGl0ZW1zYCBvYmplY3QgdG8gdHJhdmVyc2UuXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGgocHJvcGVydHlWYWx1ZSkge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRWYWx1ZSA9IHByb3BlcnR5VmFsdWVcbiAgICAgICAgLnNwbGl0KCcuJylcbiAgICAgICAgLm1hcCh2YWwgPT4ge1xuICAgICAgICByZXR1cm4gdmFsLnJlcGxhY2UoL1xcWyguKj8pXFxdLywgJy5pdGVtcycpO1xuICAgIH0pXG4gICAgICAgIC5qb2luKCcucHJvcGVydGllcy4nKTtcbiAgICByZXR1cm4gbm9ybWFsaXplZFZhbHVlO1xufVxuZXhwb3J0cy5ub3JtYWxpemVQcm9wZXJ0eVZhbHVlUGF0aEludG9TY2hlbWFQYXRoID0gbm9ybWFsaXplUHJvcGVydHlWYWx1ZVBhdGhJbnRvU2NoZW1hUGF0aDtcbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYShzY2hlbWEpIHtcbiAgICBpZiAoaXNBcnJheShzY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5zY2hlbWEsXG4gICAgICAgICAgICB0eXBlOiBWYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgICBpdGVtczogbm9ybWFsaXplU2NoZW1hKHNjaGVtYS5pdGVtcyksXG4gICAgICAgIH07XG4gICAgfVxuICAgIGVsc2UgaWYgKGlzT2JqZWN0KHNjaGVtYSkpIHtcbiAgICAgICAgLy8gVGhlIGBhcyBUYCBoZXJlIHNlZW1zIGxpa2UgYSB0eXBlc2NyaXB0IGJ1Zy4uLiBzaG91bGRuJ3QgdGhlIGFib3ZlIHR5cGVndWFyZCBiZVxuICAgICAgICAvLyBzdWZmaWNpZW50IHRvIGRlZmluZSBUID09PSBHZW5lcmljT2JqZWN0U2NoZW1hP1xuICAgICAgICByZXR1cm4gbm9ybWFsaXplT2JqZWN0U2NoZW1hKHNjaGVtYSk7XG4gICAgfVxuICAgIC8vIFdlIGFsd2F5cyBtYWtlIGEgY29weSBvZiB0aGUgaW5wdXQgc2NoZW1hIHNvIHdlIG5ldmVyIGFjY2lkZW50YWxseSBtdXRhdGUgaXQuXG4gICAgcmV0dXJuIHsgLi4uc2NoZW1hIH07XG59XG5leHBvcnRzLm5vcm1hbGl6ZVNjaGVtYSA9IG5vcm1hbGl6ZVNjaGVtYTtcbmZ1bmN0aW9uIG5vcm1hbGl6ZU9iamVjdFNjaGVtYShzY2hlbWEpIHtcbiAgICBjb25zdCBub3JtYWxpemVkUHJvcGVydGllcyA9IHt9O1xuICAgIGNvbnN0IHsgYXR0cmlidXRpb24sIG9wdGlvbnMsIHJlcXVpcmVGb3JVcGRhdGVzLCBjb2RhVHlwZSwgZGVzY3JpcHRpb24sIGRpc3BsYXlQcm9wZXJ0eSwgZmVhdHVyZWQsIGZlYXR1cmVkUHJvcGVydGllcywgaWQsIGlkZW50aXR5LCBpZFByb3BlcnR5LCBwYXJlbnRJZFByb3BlcnR5LCBpbWFnZVByb3BlcnR5LCBpbmNsdWRlVW5rbm93blByb3BlcnRpZXMsIGxpbmtQcm9wZXJ0eSwgcHJpbWFyeSwgcHJvcGVydGllcywgc25pcHBldFByb3BlcnR5LCBzdWJ0aXRsZVByb3BlcnRpZXMsIHRpdGxlUHJvcGVydHksIHR5cGUsIFxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbmFtaW5nLWNvbnZlbnRpb25cbiAgICBfX3BhY2tJZCwgY3JlYXRlZEF0UHJvcGVydHksIGNyZWF0ZWRCeVByb3BlcnR5LCBtb2RpZmllZEF0UHJvcGVydHksIG1vZGlmaWVkQnlQcm9wZXJ0eSwgdXNlckVtYWlsUHJvcGVydHksIHVzZXJJZFByb3BlcnR5LCBncm91cElkUHJvcGVydHksIG1lbWJlckdyb3VwSWRQcm9wZXJ0eSwgYm9keVRleHRQcm9wZXJ0eSwgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgdmVyc2lvblByb3BlcnR5LCBpbmRleCwgLi4ucmVzdCB9ID0gc2NoZW1hO1xuICAgIC8vIEhhdmUgVFMgZW5zdXJlIHdlIGRvbid0IGZvcmdldCBhYm91dCBuZXcgZmllbGRzIGluIHRoaXMgZnVuY3Rpb24uXG4gICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHByb3BlcnRpZXMpKSB7XG4gICAgICAgIGNvbnN0IG5vcm1hbGl6ZWRLZXkgPSBub3JtYWxpemVTY2hlbWFLZXkoa2V5KTtcbiAgICAgICAgY29uc3QgcHJvcGVydHkgPSBwcm9wZXJ0aWVzW2tleV07XG4gICAgICAgIGNvbnN0IHsgZGlzcGxheU5hbWUsIGZpeGVkSWQsIGZyb21LZXksIG11dGFibGUsIG9yaWdpbmFsS2V5LCByZXF1aXJlZCB9ID0gcHJvcGVydHk7XG4gICAgICAgIGlmIChvcmlnaW5hbEtleSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdPcmlnaW5hbCBrZXkgaXMgb25seSBmb3IgaW50ZXJuYWwgdXNlLicpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG5vcm1hbGl6ZWRQcm9wZXJ0eUF0dHJzID0ge1xuICAgICAgICAgICAgZGlzcGxheU5hbWUsXG4gICAgICAgICAgICBmaXhlZElkLFxuICAgICAgICAgICAgZnJvbUtleTogZnJvbUtleSB8fCAobm9ybWFsaXplZEtleSAhPT0ga2V5ID8ga2V5IDogdW5kZWZpbmVkKSxcbiAgICAgICAgICAgIG11dGFibGUsXG4gICAgICAgICAgICBvcmlnaW5hbEtleToga2V5LFxuICAgICAgICAgICAgcmVxdWlyZWQsXG4gICAgICAgIH07XG4gICAgICAgIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzW25vcm1hbGl6ZWRLZXldID0gT2JqZWN0LmFzc2lnbihub3JtYWxpemVTY2hlbWEocHJvcGVydHkpLCBub3JtYWxpemVkUHJvcGVydHlBdHRycyk7XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICAgIGF0dHJpYnV0aW9uLFxuICAgICAgICBvcHRpb25zLFxuICAgICAgICByZXF1aXJlRm9yVXBkYXRlcyxcbiAgICAgICAgY29kYVR5cGUsXG4gICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICBkaXNwbGF5UHJvcGVydHk6IGRpc3BsYXlQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYUtleShkaXNwbGF5UHJvcGVydHkpIDogdW5kZWZpbmVkLFxuICAgICAgICBmZWF0dXJlZDogZmVhdHVyZWQgPyBmZWF0dXJlZC5tYXAobm9ybWFsaXplU2NoZW1hS2V5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgZmVhdHVyZWRQcm9wZXJ0aWVzOiBmZWF0dXJlZFByb3BlcnRpZXMgPyBmZWF0dXJlZFByb3BlcnRpZXMubWFwKG5vcm1hbGl6ZVNjaGVtYUtleSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGlkOiBpZCA/IG5vcm1hbGl6ZVNjaGVtYUtleShpZCkgOiB1bmRlZmluZWQsXG4gICAgICAgIGlkZW50aXR5LFxuICAgICAgICBpZFByb3BlcnR5OiBpZFByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hS2V5KGlkUHJvcGVydHkpIDogdW5kZWZpbmVkLFxuICAgICAgICBwYXJlbnRJZFByb3BlcnR5OiBwYXJlbnRJZFByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hS2V5KHBhcmVudElkUHJvcGVydHkpIDogdW5kZWZpbmVkLFxuICAgICAgICBpbWFnZVByb3BlcnR5OiBpbWFnZVByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGltYWdlUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzLFxuICAgICAgICBsaW5rUHJvcGVydHk6IGxpbmtQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihsaW5rUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgcHJpbWFyeTogcHJpbWFyeSA/IG5vcm1hbGl6ZVNjaGVtYUtleShwcmltYXJ5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgcHJvcGVydGllczogbm9ybWFsaXplZFByb3BlcnRpZXMsXG4gICAgICAgIHNuaXBwZXRQcm9wZXJ0eTogc25pcHBldFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihzbmlwcGV0UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHN1YnRpdGxlUHJvcGVydGllczogc3VidGl0bGVQcm9wZXJ0aWVzXG4gICAgICAgICAgICA/IHN1YnRpdGxlUHJvcGVydGllcy5tYXAoc3ViUHJvcCA9PiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoc3ViUHJvcCwgbm9ybWFsaXplZFByb3BlcnRpZXMpKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHRpdGxlUHJvcGVydHk6IHRpdGxlUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodGl0bGVQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICBjcmVhdGVkQXRQcm9wZXJ0eTogY3JlYXRlZEF0UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGNyZWF0ZWRBdFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBjcmVhdGVkQnlQcm9wZXJ0eTogY3JlYXRlZEJ5UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGNyZWF0ZWRCeVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBtb2RpZmllZEF0UHJvcGVydHk6IG1vZGlmaWVkQXRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIobW9kaWZpZWRBdFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBtb2RpZmllZEJ5UHJvcGVydHk6IG1vZGlmaWVkQnlQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIobW9kaWZpZWRCeVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICB1c2VyRW1haWxQcm9wZXJ0eTogdXNlckVtYWlsUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHVzZXJFbWFpbFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICB1c2VySWRQcm9wZXJ0eTogdXNlcklkUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHVzZXJJZFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBncm91cElkUHJvcGVydHk6IGdyb3VwSWRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoZ3JvdXBJZFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBtZW1iZXJHcm91cElkUHJvcGVydHk6IG1lbWJlckdyb3VwSWRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIobWVtYmVyR3JvdXBJZFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBib2R5VGV4dFByb3BlcnR5OiBib2R5VGV4dFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihib2R5VGV4dFByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBwb3B1bGFyaXR5UmFua1Byb3BlcnR5OiBwb3B1bGFyaXR5UmFua1Byb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihwb3B1bGFyaXR5UmFua1Byb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICB2ZXJzaW9uUHJvcGVydHk6IHZlcnNpb25Qcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodmVyc2lvblByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBpbmRleDogaW5kZXggPyBub3JtYWxpemVJbmRleERlZmluaXRpb24oaW5kZXgsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICB9O1xufVxuZXhwb3J0cy5ub3JtYWxpemVPYmplY3RTY2hlbWEgPSBub3JtYWxpemVPYmplY3RTY2hlbWE7XG4vKipcbiAqIENvbnZlbmllbmNlIGZvciBjcmVhdGluZyBhIHJlZmVyZW5jZSBvYmplY3Qgc2NoZW1hIGZyb20gYW4gZXhpc3Rpbmcgc2NoZW1hIGZvciB0aGVcbiAqIG9iamVjdC4gQ29waWVzIG92ZXIgdGhlIGlkZW50aXR5LCBpZFByb3BlcnR5LCBhbmQgZGlzcGxheVByb3BlcnR5IGZyb20gdGhlIHNjaGVtYSxcbiAqIGFuZCB0aGUgc3Vic2V0IG9mIHByb3BlcnRpZXMgaW5kaWNhdGVkIGJ5IHRoZSBpZFByb3BlcnR5IGFuZCBkaXNwbGF5UHJvcGVydHkuXG4gKiBBIHJlZmVyZW5jZSBzY2hlbWEgY2FuIGFsd2F5cyBiZSBkZWZpbmVkIGRpcmVjdGx5LCBidXQgaWYgeW91IGFscmVhZHkgaGF2ZSBhbiBvYmplY3RcbiAqIHNjaGVtYSBpdCBwcm92aWRlcyBiZXR0ZXIgY29kZSByZXVzZSB0byBkZXJpdmUgYSByZWZlcmVuY2Ugc2NoZW1hIGluc3RlYWQuXG4gKi9cbmZ1bmN0aW9uIG1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hKHNjaGVtYSwgaWRlbnRpdHlOYW1lKSB7XG4gICAgY29uc3QgeyB0eXBlLCBpZCwgcHJpbWFyeSwgaWRlbnRpdHksIHByb3BlcnRpZXMsIG9wdGlvbnMsIHJlcXVpcmVGb3JVcGRhdGVzIH0gPSAoMCwgbWlncmF0aW9uXzEub2JqZWN0U2NoZW1hSGVscGVyKShzY2hlbWEpO1xuICAgIGNvbnN0IHsgbXV0YWJsZSB9ID0gc2NoZW1hO1xuICAgICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkZW50aXR5IHx8IGlkZW50aXR5TmFtZSwgJ1NvdXJjZSBzY2hlbWEgbXVzdCBoYXZlIGFuIGlkZW50aXR5IGZpZWxkLCBvciB5b3UgbXVzdCBwcm92aWRlIGFuIGlkZW50aXR5IG5hbWUgZm9yIHRoZSByZWZlcmVuY2UuJyk7XG4gICAgY29uc3QgdmFsaWRJZCA9ICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKGlkKTtcbiAgICBjb25zdCByZWZlcmVuY2VQcm9wZXJ0aWVzID0geyBbdmFsaWRJZF06IHByb3BlcnRpZXNbdmFsaWRJZF0gfTtcbiAgICBpZiAocHJpbWFyeSAmJiBwcmltYXJ5ICE9PSBpZCkge1xuICAgICAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShwcm9wZXJ0aWVzW3ByaW1hcnldLCBgRGlzcGxheSBwcm9wZXJ0eSBcIiR7cHJpbWFyeX1cIiBtdXN0IHJlZmVyIHRvIGEgdmFsaWQgcHJvcGVydHkgc2NoZW1hLmApO1xuICAgICAgICByZWZlcmVuY2VQcm9wZXJ0aWVzW3ByaW1hcnldID0gcHJvcGVydGllc1twcmltYXJ5XTtcbiAgICB9XG4gICAgY29uc3QgcmVmZXJlbmNlU2NoZW1hID0ge1xuICAgICAgICBjb2RhVHlwZTogVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UsXG4gICAgICAgIGRpc3BsYXlQcm9wZXJ0eTogcHJpbWFyeSxcbiAgICAgICAgaWRlbnRpdHk6IGlkZW50aXR5IHx8IHsgbmFtZTogKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWRlbnRpdHlOYW1lKSB9LFxuICAgICAgICBpZFByb3BlcnR5OiBpZCxcbiAgICAgICAgbXV0YWJsZSxcbiAgICAgICAgb3B0aW9ucyxcbiAgICAgICAgcHJvcGVydGllczogcmVmZXJlbmNlUHJvcGVydGllcyxcbiAgICAgICAgdHlwZSxcbiAgICAgICAgcmVxdWlyZUZvclVwZGF0ZXMsXG4gICAgfTtcbiAgICByZXR1cm4gbWFrZU9iamVjdFNjaGVtYShyZWZlcmVuY2VTY2hlbWEpO1xufVxuZXhwb3J0cy5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSA9IG1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hO1xuLyoqXG4gKiBDb252ZW5pZW5jZSBmb3IgZGVmaW5pbmcgdGhlIHJlc3VsdCBzY2hlbWEgZm9yIGFuIGFjdGlvbi4gVGhlIGlkZW50aXR5IGVuYWJsZXMgQ29kYSB0b1xuICogdXBkYXRlIHRoZSBjb3JyZXNwb25kaW5nIHN5bmMgdGFibGUgcm93LCBpZiBpdCBleGlzdHMuXG4gKiBZb3UgY291bGQgYWRkIHRoZSBpZGVudGl0eSBkaXJlY3RseSwgYnV0IHRoYXQgd291bGQgbWFrZSB0aGUgc2NoZW1hIGxlc3MgcmUtdXNhYmxlLlxuICovXG5mdW5jdGlvbiB3aXRoSWRlbnRpdHkoc2NoZW1hLCBpZGVudGl0eU5hbWUpIHtcbiAgICByZXR1cm4gbWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICAgIC4uLigwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoc2NoZW1hKSxcbiAgICAgICAgaWRlbnRpdHk6IHsgbmFtZTogKDAsIGVuc3VyZV80LmVuc3VyZU5vbkVtcHR5U3RyaW5nKShpZGVudGl0eU5hbWUpIH0sXG4gICAgfSk7XG59XG5leHBvcnRzLndpdGhJZGVudGl0eSA9IHdpdGhJZGVudGl0eTtcbi8qKlxuICogSWYgc29tZW9uZSB0cmllcyB0byBwdXQgYSBqcyBmdW5jdGlvbiBpbnRvIGEgZ2V0U2NoZW1hIHJlc3VsdCBpbiBhIGR5bmFtaWMgc2NoZW1hLCBpdCdzIG5vdCBnb2luZyB0byB3b3JrLlxuICogVGhpcyBtZXRob2QgaXMgdG8gZGV0ZWN0IHRoaXMgcHJvYWN0aXZlbHkgYW5kIGdpdmUgYSBjbGVhciwgdXNlci12aXNpYmxlIGVycm9yIG1lc3NhZ2UuIE90aGVyd2lzZSB0aGUgZXJyb3JcbiAqIHRoZXknZCBnZXQgd291bGQgYmUgYW4gaW50ZXJuYWwgZXJyb3IsIGFuZCB0aGUgcGFjayBtYWtlciB0b29scyBsb2dzIHdvdWxkIGp1c3QgbWVudGlvbiB0aGF0IHN0cnVjdHVyZWQgY2xvbmVcbiAqIGZhaWxlZCB0byBjb3B5IGEgZnVuY3Rpb24uXG4gKi9cbmZ1bmN0aW9uIHRocm93T25EeW5hbWljU2NoZW1hV2l0aEpzT3B0aW9uc0Z1bmN0aW9uKGR5bmFtaWNTY2hlbWEsIHBhcmVudEtleSkge1xuICAgIGlmICghZHluYW1pY1NjaGVtYSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChBcnJheS5pc0FycmF5KGR5bmFtaWNTY2hlbWEpKSB7XG4gICAgICAgIGR5bmFtaWNTY2hlbWEuZm9yRWFjaChpdGVtID0+IHRocm93T25EeW5hbWljU2NoZW1hV2l0aEpzT3B0aW9uc0Z1bmN0aW9uKGl0ZW0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIGR5bmFtaWNTY2hlbWEgPT09ICdvYmplY3QnKSB7XG4gICAgICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGR5bmFtaWNTY2hlbWEpKSB7XG4gICAgICAgICAgICB0aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbihkeW5hbWljU2NoZW1hW2tleV0sIGtleSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgaWYgKHR5cGVvZiBkeW5hbWljU2NoZW1hID09PSAnZnVuY3Rpb24nICYmIHBhcmVudEtleSA9PT0gJ29wdGlvbnMnKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignU3luYyB0YWJsZXMgd2l0aCBkeW5hbWljIHNjaGVtYXMgbXVzdCB1c2UgXCJvcHRpb25zOiBPcHRpb25zVHlwZS5EeW5hbWljXCIgaW5zdGVhZCBvZiBcIm9wdGlvbnM6ICgpID0+IHsuLi59Jyk7XG4gICAgfVxufVxuZXhwb3J0cy50aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbiA9IHRocm93T25EeW5hbWljU2NoZW1hV2l0aEpzT3B0aW9uc0Z1bmN0aW9uO1xuIiwgInZhciBjbG9uZSA9IChmdW5jdGlvbigpIHtcbid1c2Ugc3RyaWN0JztcblxuZnVuY3Rpb24gX2luc3RhbmNlb2Yob2JqLCB0eXBlKSB7XG4gIHJldHVybiB0eXBlICE9IG51bGwgJiYgb2JqIGluc3RhbmNlb2YgdHlwZTtcbn1cblxudmFyIG5hdGl2ZU1hcDtcbnRyeSB7XG4gIG5hdGl2ZU1hcCA9IE1hcDtcbn0gY2F0Y2goXykge1xuICAvLyBtYXliZSBhIHJlZmVyZW5jZSBlcnJvciBiZWNhdXNlIG5vIGBNYXBgLiBHaXZlIGl0IGEgZHVtbXkgdmFsdWUgdGhhdCBub1xuICAvLyB2YWx1ZSB3aWxsIGV2ZXIgYmUgYW4gaW5zdGFuY2VvZi5cbiAgbmF0aXZlTWFwID0gZnVuY3Rpb24oKSB7fTtcbn1cblxudmFyIG5hdGl2ZVNldDtcbnRyeSB7XG4gIG5hdGl2ZVNldCA9IFNldDtcbn0gY2F0Y2goXykge1xuICBuYXRpdmVTZXQgPSBmdW5jdGlvbigpIHt9O1xufVxuXG52YXIgbmF0aXZlUHJvbWlzZTtcbnRyeSB7XG4gIG5hdGl2ZVByb21pc2UgPSBQcm9taXNlO1xufSBjYXRjaChfKSB7XG4gIG5hdGl2ZVByb21pc2UgPSBmdW5jdGlvbigpIHt9O1xufVxuXG4vKipcbiAqIENsb25lcyAoY29waWVzKSBhbiBPYmplY3QgdXNpbmcgZGVlcCBjb3B5aW5nLlxuICpcbiAqIFRoaXMgZnVuY3Rpb24gc3VwcG9ydHMgY2lyY3VsYXIgcmVmZXJlbmNlcyBieSBkZWZhdWx0LCBidXQgaWYgeW91IGFyZSBjZXJ0YWluXG4gKiB0aGVyZSBhcmUgbm8gY2lyY3VsYXIgcmVmZXJlbmNlcyBpbiB5b3VyIG9iamVjdCwgeW91IGNhbiBzYXZlIHNvbWUgQ1BVIHRpbWVcbiAqIGJ5IGNhbGxpbmcgY2xvbmUob2JqLCBmYWxzZSkuXG4gKlxuICogQ2F1dGlvbjogaWYgYGNpcmN1bGFyYCBpcyBmYWxzZSBhbmQgYHBhcmVudGAgY29udGFpbnMgY2lyY3VsYXIgcmVmZXJlbmNlcyxcbiAqIHlvdXIgcHJvZ3JhbSBtYXkgZW50ZXIgYW4gaW5maW5pdGUgbG9vcCBhbmQgY3Jhc2guXG4gKlxuICogQHBhcmFtIGBwYXJlbnRgIC0gdGhlIG9iamVjdCB0byBiZSBjbG9uZWRcbiAqIEBwYXJhbSBgY2lyY3VsYXJgIC0gc2V0IHRvIHRydWUgaWYgdGhlIG9iamVjdCB0byBiZSBjbG9uZWQgbWF5IGNvbnRhaW5cbiAqICAgIGNpcmN1bGFyIHJlZmVyZW5jZXMuIChvcHRpb25hbCAtIHRydWUgYnkgZGVmYXVsdClcbiAqIEBwYXJhbSBgZGVwdGhgIC0gc2V0IHRvIGEgbnVtYmVyIGlmIHRoZSBvYmplY3QgaXMgb25seSB0byBiZSBjbG9uZWQgdG9cbiAqICAgIGEgcGFydGljdWxhciBkZXB0aC4gKG9wdGlvbmFsIC0gZGVmYXVsdHMgdG8gSW5maW5pdHkpXG4gKiBAcGFyYW0gYHByb3RvdHlwZWAgLSBzZXRzIHRoZSBwcm90b3R5cGUgdG8gYmUgdXNlZCB3aGVuIGNsb25pbmcgYW4gb2JqZWN0LlxuICogICAgKG9wdGlvbmFsIC0gZGVmYXVsdHMgdG8gcGFyZW50IHByb3RvdHlwZSkuXG4gKiBAcGFyYW0gYGluY2x1ZGVOb25FbnVtZXJhYmxlYCAtIHNldCB0byB0cnVlIGlmIHRoZSBub24tZW51bWVyYWJsZSBwcm9wZXJ0aWVzXG4gKiAgICBzaG91bGQgYmUgY2xvbmVkIGFzIHdlbGwuIE5vbi1lbnVtZXJhYmxlIHByb3BlcnRpZXMgb24gdGhlIHByb3RvdHlwZVxuICogICAgY2hhaW4gd2lsbCBiZSBpZ25vcmVkLiAob3B0aW9uYWwgLSBmYWxzZSBieSBkZWZhdWx0KVxuKi9cbmZ1bmN0aW9uIGNsb25lKHBhcmVudCwgY2lyY3VsYXIsIGRlcHRoLCBwcm90b3R5cGUsIGluY2x1ZGVOb25FbnVtZXJhYmxlKSB7XG4gIGlmICh0eXBlb2YgY2lyY3VsYXIgPT09ICdvYmplY3QnKSB7XG4gICAgZGVwdGggPSBjaXJjdWxhci5kZXB0aDtcbiAgICBwcm90b3R5cGUgPSBjaXJjdWxhci5wcm90b3R5cGU7XG4gICAgaW5jbHVkZU5vbkVudW1lcmFibGUgPSBjaXJjdWxhci5pbmNsdWRlTm9uRW51bWVyYWJsZTtcbiAgICBjaXJjdWxhciA9IGNpcmN1bGFyLmNpcmN1bGFyO1xuICB9XG4gIC8vIG1haW50YWluIHR3byBhcnJheXMgZm9yIGNpcmN1bGFyIHJlZmVyZW5jZXMsIHdoZXJlIGNvcnJlc3BvbmRpbmcgcGFyZW50c1xuICAvLyBhbmQgY2hpbGRyZW4gaGF2ZSB0aGUgc2FtZSBpbmRleFxuICB2YXIgYWxsUGFyZW50cyA9IFtdO1xuICB2YXIgYWxsQ2hpbGRyZW4gPSBbXTtcblxuICB2YXIgdXNlQnVmZmVyID0gdHlwZW9mIEJ1ZmZlciAhPSAndW5kZWZpbmVkJztcblxuICBpZiAodHlwZW9mIGNpcmN1bGFyID09ICd1bmRlZmluZWQnKVxuICAgIGNpcmN1bGFyID0gdHJ1ZTtcblxuICBpZiAodHlwZW9mIGRlcHRoID09ICd1bmRlZmluZWQnKVxuICAgIGRlcHRoID0gSW5maW5pdHk7XG5cbiAgLy8gcmVjdXJzZSB0aGlzIGZ1bmN0aW9uIHNvIHdlIGRvbid0IHJlc2V0IGFsbFBhcmVudHMgYW5kIGFsbENoaWxkcmVuXG4gIGZ1bmN0aW9uIF9jbG9uZShwYXJlbnQsIGRlcHRoKSB7XG4gICAgLy8gY2xvbmluZyBudWxsIGFsd2F5cyByZXR1cm5zIG51bGxcbiAgICBpZiAocGFyZW50ID09PSBudWxsKVxuICAgICAgcmV0dXJuIG51bGw7XG5cbiAgICBpZiAoZGVwdGggPT09IDApXG4gICAgICByZXR1cm4gcGFyZW50O1xuXG4gICAgdmFyIGNoaWxkO1xuICAgIHZhciBwcm90bztcbiAgICBpZiAodHlwZW9mIHBhcmVudCAhPSAnb2JqZWN0Jykge1xuICAgICAgcmV0dXJuIHBhcmVudDtcbiAgICB9XG5cbiAgICBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVNYXApKSB7XG4gICAgICBjaGlsZCA9IG5ldyBuYXRpdmVNYXAoKTtcbiAgICB9IGVsc2UgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlU2V0KSkge1xuICAgICAgY2hpbGQgPSBuZXcgbmF0aXZlU2V0KCk7XG4gICAgfSBlbHNlIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZVByb21pc2UpKSB7XG4gICAgICBjaGlsZCA9IG5ldyBuYXRpdmVQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgcGFyZW50LnRoZW4oZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgICByZXNvbHZlKF9jbG9uZSh2YWx1ZSwgZGVwdGggLSAxKSk7XG4gICAgICAgIH0sIGZ1bmN0aW9uKGVycikge1xuICAgICAgICAgIHJlamVjdChfY2xvbmUoZXJyLCBkZXB0aCAtIDEpKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKGNsb25lLl9faXNBcnJheShwYXJlbnQpKSB7XG4gICAgICBjaGlsZCA9IFtdO1xuICAgIH0gZWxzZSBpZiAoY2xvbmUuX19pc1JlZ0V4cChwYXJlbnQpKSB7XG4gICAgICBjaGlsZCA9IG5ldyBSZWdFeHAocGFyZW50LnNvdXJjZSwgX19nZXRSZWdFeHBGbGFncyhwYXJlbnQpKTtcbiAgICAgIGlmIChwYXJlbnQubGFzdEluZGV4KSBjaGlsZC5sYXN0SW5kZXggPSBwYXJlbnQubGFzdEluZGV4O1xuICAgIH0gZWxzZSBpZiAoY2xvbmUuX19pc0RhdGUocGFyZW50KSkge1xuICAgICAgY2hpbGQgPSBuZXcgRGF0ZShwYXJlbnQuZ2V0VGltZSgpKTtcbiAgICB9IGVsc2UgaWYgKHVzZUJ1ZmZlciAmJiBCdWZmZXIuaXNCdWZmZXIocGFyZW50KSkge1xuICAgICAgaWYgKEJ1ZmZlci5hbGxvY1Vuc2FmZSkge1xuICAgICAgICAvLyBOb2RlLmpzID49IDQuNS4wXG4gICAgICAgIGNoaWxkID0gQnVmZmVyLmFsbG9jVW5zYWZlKHBhcmVudC5sZW5ndGgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gT2xkZXIgTm9kZS5qcyB2ZXJzaW9uc1xuICAgICAgICBjaGlsZCA9IG5ldyBCdWZmZXIocGFyZW50Lmxlbmd0aCk7XG4gICAgICB9XG4gICAgICBwYXJlbnQuY29weShjaGlsZCk7XG4gICAgICByZXR1cm4gY2hpbGQ7XG4gICAgfSBlbHNlIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIEVycm9yKSkge1xuICAgICAgY2hpbGQgPSBPYmplY3QuY3JlYXRlKHBhcmVudCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0eXBlb2YgcHJvdG90eXBlID09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHByb3RvID0gT2JqZWN0LmdldFByb3RvdHlwZU9mKHBhcmVudCk7XG4gICAgICAgIGNoaWxkID0gT2JqZWN0LmNyZWF0ZShwcm90byk7XG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgY2hpbGQgPSBPYmplY3QuY3JlYXRlKHByb3RvdHlwZSk7XG4gICAgICAgIHByb3RvID0gcHJvdG90eXBlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChjaXJjdWxhcikge1xuICAgICAgdmFyIGluZGV4ID0gYWxsUGFyZW50cy5pbmRleE9mKHBhcmVudCk7XG5cbiAgICAgIGlmIChpbmRleCAhPSAtMSkge1xuICAgICAgICByZXR1cm4gYWxsQ2hpbGRyZW5baW5kZXhdO1xuICAgICAgfVxuICAgICAgYWxsUGFyZW50cy5wdXNoKHBhcmVudCk7XG4gICAgICBhbGxDaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICB9XG5cbiAgICBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVNYXApKSB7XG4gICAgICBwYXJlbnQuZm9yRWFjaChmdW5jdGlvbih2YWx1ZSwga2V5KSB7XG4gICAgICAgIHZhciBrZXlDaGlsZCA9IF9jbG9uZShrZXksIGRlcHRoIC0gMSk7XG4gICAgICAgIHZhciB2YWx1ZUNoaWxkID0gX2Nsb25lKHZhbHVlLCBkZXB0aCAtIDEpO1xuICAgICAgICBjaGlsZC5zZXQoa2V5Q2hpbGQsIHZhbHVlQ2hpbGQpO1xuICAgICAgfSk7XG4gICAgfVxuICAgIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZVNldCkpIHtcbiAgICAgIHBhcmVudC5mb3JFYWNoKGZ1bmN0aW9uKHZhbHVlKSB7XG4gICAgICAgIHZhciBlbnRyeUNoaWxkID0gX2Nsb25lKHZhbHVlLCBkZXB0aCAtIDEpO1xuICAgICAgICBjaGlsZC5hZGQoZW50cnlDaGlsZCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBmb3IgKHZhciBpIGluIHBhcmVudCkge1xuICAgICAgdmFyIGF0dHJzO1xuICAgICAgaWYgKHByb3RvKSB7XG4gICAgICAgIGF0dHJzID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihwcm90bywgaSk7XG4gICAgICB9XG5cbiAgICAgIGlmIChhdHRycyAmJiBhdHRycy5zZXQgPT0gbnVsbCkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNoaWxkW2ldID0gX2Nsb25lKHBhcmVudFtpXSwgZGVwdGggLSAxKTtcbiAgICB9XG5cbiAgICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgICAgdmFyIHN5bWJvbHMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKHBhcmVudCk7XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHN5bWJvbHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gRG9uJ3QgbmVlZCB0byB3b3JyeSBhYm91dCBjbG9uaW5nIGEgc3ltYm9sIGJlY2F1c2UgaXQgaXMgYSBwcmltaXRpdmUsXG4gICAgICAgIC8vIGxpa2UgYSBudW1iZXIgb3Igc3RyaW5nLlxuICAgICAgICB2YXIgc3ltYm9sID0gc3ltYm9sc1tpXTtcbiAgICAgICAgdmFyIGRlc2NyaXB0b3IgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHBhcmVudCwgc3ltYm9sKTtcbiAgICAgICAgaWYgKGRlc2NyaXB0b3IgJiYgIWRlc2NyaXB0b3IuZW51bWVyYWJsZSAmJiAhaW5jbHVkZU5vbkVudW1lcmFibGUpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjaGlsZFtzeW1ib2xdID0gX2Nsb25lKHBhcmVudFtzeW1ib2xdLCBkZXB0aCAtIDEpO1xuICAgICAgICBpZiAoIWRlc2NyaXB0b3IuZW51bWVyYWJsZSkge1xuICAgICAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShjaGlsZCwgc3ltYm9sLCB7XG4gICAgICAgICAgICBlbnVtZXJhYmxlOiBmYWxzZVxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGluY2x1ZGVOb25FbnVtZXJhYmxlKSB7XG4gICAgICB2YXIgYWxsUHJvcGVydHlOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKHBhcmVudCk7XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFsbFByb3BlcnR5TmFtZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgdmFyIHByb3BlcnR5TmFtZSA9IGFsbFByb3BlcnR5TmFtZXNbaV07XG4gICAgICAgIHZhciBkZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihwYXJlbnQsIHByb3BlcnR5TmFtZSk7XG4gICAgICAgIGlmIChkZXNjcmlwdG9yICYmIGRlc2NyaXB0b3IuZW51bWVyYWJsZSkge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNoaWxkW3Byb3BlcnR5TmFtZV0gPSBfY2xvbmUocGFyZW50W3Byb3BlcnR5TmFtZV0sIGRlcHRoIC0gMSk7XG4gICAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShjaGlsZCwgcHJvcGVydHlOYW1lLCB7XG4gICAgICAgICAgZW51bWVyYWJsZTogZmFsc2VcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGNoaWxkO1xuICB9XG5cbiAgcmV0dXJuIF9jbG9uZShwYXJlbnQsIGRlcHRoKTtcbn1cblxuLyoqXG4gKiBTaW1wbGUgZmxhdCBjbG9uZSB1c2luZyBwcm90b3R5cGUsIGFjY2VwdHMgb25seSBvYmplY3RzLCB1c2VmdWxsIGZvciBwcm9wZXJ0eVxuICogb3ZlcnJpZGUgb24gRkxBVCBjb25maWd1cmF0aW9uIG9iamVjdCAobm8gbmVzdGVkIHByb3BzKS5cbiAqXG4gKiBVU0UgV0lUSCBDQVVUSU9OISBUaGlzIG1heSBub3QgYmVoYXZlIGFzIHlvdSB3aXNoIGlmIHlvdSBkbyBub3Qga25vdyBob3cgdGhpc1xuICogd29ya3MuXG4gKi9cbmNsb25lLmNsb25lUHJvdG90eXBlID0gZnVuY3Rpb24gY2xvbmVQcm90b3R5cGUocGFyZW50KSB7XG4gIGlmIChwYXJlbnQgPT09IG51bGwpXG4gICAgcmV0dXJuIG51bGw7XG5cbiAgdmFyIGMgPSBmdW5jdGlvbiAoKSB7fTtcbiAgYy5wcm90b3R5cGUgPSBwYXJlbnQ7XG4gIHJldHVybiBuZXcgYygpO1xufTtcblxuLy8gcHJpdmF0ZSB1dGlsaXR5IGZ1bmN0aW9uc1xuXG5mdW5jdGlvbiBfX29ialRvU3RyKG8pIHtcbiAgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChvKTtcbn1cbmNsb25lLl9fb2JqVG9TdHIgPSBfX29ialRvU3RyO1xuXG5mdW5jdGlvbiBfX2lzRGF0ZShvKSB7XG4gIHJldHVybiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgJiYgX19vYmpUb1N0cihvKSA9PT0gJ1tvYmplY3QgRGF0ZV0nO1xufVxuY2xvbmUuX19pc0RhdGUgPSBfX2lzRGF0ZTtcblxuZnVuY3Rpb24gX19pc0FycmF5KG8pIHtcbiAgcmV0dXJuIHR5cGVvZiBvID09PSAnb2JqZWN0JyAmJiBfX29ialRvU3RyKG8pID09PSAnW29iamVjdCBBcnJheV0nO1xufVxuY2xvbmUuX19pc0FycmF5ID0gX19pc0FycmF5O1xuXG5mdW5jdGlvbiBfX2lzUmVnRXhwKG8pIHtcbiAgcmV0dXJuIHR5cGVvZiBvID09PSAnb2JqZWN0JyAmJiBfX29ialRvU3RyKG8pID09PSAnW29iamVjdCBSZWdFeHBdJztcbn1cbmNsb25lLl9faXNSZWdFeHAgPSBfX2lzUmVnRXhwO1xuXG5mdW5jdGlvbiBfX2dldFJlZ0V4cEZsYWdzKHJlKSB7XG4gIHZhciBmbGFncyA9ICcnO1xuICBpZiAocmUuZ2xvYmFsKSBmbGFncyArPSAnZyc7XG4gIGlmIChyZS5pZ25vcmVDYXNlKSBmbGFncyArPSAnaSc7XG4gIGlmIChyZS5tdWx0aWxpbmUpIGZsYWdzICs9ICdtJztcbiAgcmV0dXJuIGZsYWdzO1xufVxuY2xvbmUuX19nZXRSZWdFeHBGbGFncyA9IF9fZ2V0UmVnRXhwRmxhZ3M7XG5cbnJldHVybiBjbG9uZTtcbn0pKCk7XG5cbmlmICh0eXBlb2YgbW9kdWxlID09PSAnb2JqZWN0JyAmJiBtb2R1bGUuZXhwb3J0cykge1xuICBtb2R1bGUuZXhwb3J0cyA9IGNsb25lO1xufVxuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vdHlwZScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBUeXBlRXJyb3I7XG4iLCAibW9kdWxlLmV4cG9ydHMgPSByZXF1aXJlKCd1dGlsJykuaW5zcGVjdDtcbiIsICJ2YXIgaGFzTWFwID0gdHlwZW9mIE1hcCA9PT0gJ2Z1bmN0aW9uJyAmJiBNYXAucHJvdG90eXBlO1xudmFyIG1hcFNpemVEZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciAmJiBoYXNNYXAgPyBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKE1hcC5wcm90b3R5cGUsICdzaXplJykgOiBudWxsO1xudmFyIG1hcFNpemUgPSBoYXNNYXAgJiYgbWFwU2l6ZURlc2NyaXB0b3IgJiYgdHlwZW9mIG1hcFNpemVEZXNjcmlwdG9yLmdldCA9PT0gJ2Z1bmN0aW9uJyA/IG1hcFNpemVEZXNjcmlwdG9yLmdldCA6IG51bGw7XG52YXIgbWFwRm9yRWFjaCA9IGhhc01hcCAmJiBNYXAucHJvdG90eXBlLmZvckVhY2g7XG52YXIgaGFzU2V0ID0gdHlwZW9mIFNldCA9PT0gJ2Z1bmN0aW9uJyAmJiBTZXQucHJvdG90eXBlO1xudmFyIHNldFNpemVEZXNjcmlwdG9yID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciAmJiBoYXNTZXQgPyBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKFNldC5wcm90b3R5cGUsICdzaXplJykgOiBudWxsO1xudmFyIHNldFNpemUgPSBoYXNTZXQgJiYgc2V0U2l6ZURlc2NyaXB0b3IgJiYgdHlwZW9mIHNldFNpemVEZXNjcmlwdG9yLmdldCA9PT0gJ2Z1bmN0aW9uJyA/IHNldFNpemVEZXNjcmlwdG9yLmdldCA6IG51bGw7XG52YXIgc2V0Rm9yRWFjaCA9IGhhc1NldCAmJiBTZXQucHJvdG90eXBlLmZvckVhY2g7XG52YXIgaGFzV2Vha01hcCA9IHR5cGVvZiBXZWFrTWFwID09PSAnZnVuY3Rpb24nICYmIFdlYWtNYXAucHJvdG90eXBlO1xudmFyIHdlYWtNYXBIYXMgPSBoYXNXZWFrTWFwID8gV2Vha01hcC5wcm90b3R5cGUuaGFzIDogbnVsbDtcbnZhciBoYXNXZWFrU2V0ID0gdHlwZW9mIFdlYWtTZXQgPT09ICdmdW5jdGlvbicgJiYgV2Vha1NldC5wcm90b3R5cGU7XG52YXIgd2Vha1NldEhhcyA9IGhhc1dlYWtTZXQgPyBXZWFrU2V0LnByb3RvdHlwZS5oYXMgOiBudWxsO1xudmFyIGhhc1dlYWtSZWYgPSB0eXBlb2YgV2Vha1JlZiA9PT0gJ2Z1bmN0aW9uJyAmJiBXZWFrUmVmLnByb3RvdHlwZTtcbnZhciB3ZWFrUmVmRGVyZWYgPSBoYXNXZWFrUmVmID8gV2Vha1JlZi5wcm90b3R5cGUuZGVyZWYgOiBudWxsO1xudmFyIGJvb2xlYW5WYWx1ZU9mID0gQm9vbGVhbi5wcm90b3R5cGUudmFsdWVPZjtcbnZhciBvYmplY3RUb1N0cmluZyA9IE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmc7XG52YXIgZnVuY3Rpb25Ub1N0cmluZyA9IEZ1bmN0aW9uLnByb3RvdHlwZS50b1N0cmluZztcbnZhciAkbWF0Y2ggPSBTdHJpbmcucHJvdG90eXBlLm1hdGNoO1xudmFyICRzbGljZSA9IFN0cmluZy5wcm90b3R5cGUuc2xpY2U7XG52YXIgJHJlcGxhY2UgPSBTdHJpbmcucHJvdG90eXBlLnJlcGxhY2U7XG52YXIgJHRvVXBwZXJDYXNlID0gU3RyaW5nLnByb3RvdHlwZS50b1VwcGVyQ2FzZTtcbnZhciAkdG9Mb3dlckNhc2UgPSBTdHJpbmcucHJvdG90eXBlLnRvTG93ZXJDYXNlO1xudmFyICR0ZXN0ID0gUmVnRXhwLnByb3RvdHlwZS50ZXN0O1xudmFyICRjb25jYXQgPSBBcnJheS5wcm90b3R5cGUuY29uY2F0O1xudmFyICRqb2luID0gQXJyYXkucHJvdG90eXBlLmpvaW47XG52YXIgJGFyclNsaWNlID0gQXJyYXkucHJvdG90eXBlLnNsaWNlO1xudmFyICRmbG9vciA9IE1hdGguZmxvb3I7XG52YXIgYmlnSW50VmFsdWVPZiA9IHR5cGVvZiBCaWdJbnQgPT09ICdmdW5jdGlvbicgPyBCaWdJbnQucHJvdG90eXBlLnZhbHVlT2YgOiBudWxsO1xudmFyIGdPUFMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzO1xudmFyIHN5bVRvU3RyaW5nID0gdHlwZW9mIFN5bWJvbCA9PT0gJ2Z1bmN0aW9uJyAmJiB0eXBlb2YgU3ltYm9sLml0ZXJhdG9yID09PSAnc3ltYm9sJyA/IFN5bWJvbC5wcm90b3R5cGUudG9TdHJpbmcgOiBudWxsO1xudmFyIGhhc1NoYW1tZWRTeW1ib2xzID0gdHlwZW9mIFN5bWJvbCA9PT0gJ2Z1bmN0aW9uJyAmJiB0eXBlb2YgU3ltYm9sLml0ZXJhdG9yID09PSAnb2JqZWN0Jztcbi8vIGllLCBgaGFzLXRvc3RyaW5ndGFnL3NoYW1zXG52YXIgdG9TdHJpbmdUYWcgPSB0eXBlb2YgU3ltYm9sID09PSAnZnVuY3Rpb24nICYmIFN5bWJvbC50b1N0cmluZ1RhZyAmJiAodHlwZW9mIFN5bWJvbC50b1N0cmluZ1RhZyA9PT0gaGFzU2hhbW1lZFN5bWJvbHMgPyAnb2JqZWN0JyA6ICdzeW1ib2wnKVxuICAgID8gU3ltYm9sLnRvU3RyaW5nVGFnXG4gICAgOiBudWxsO1xudmFyIGlzRW51bWVyYWJsZSA9IE9iamVjdC5wcm90b3R5cGUucHJvcGVydHlJc0VudW1lcmFibGU7XG5cbnZhciBnUE8gPSAodHlwZW9mIFJlZmxlY3QgPT09ICdmdW5jdGlvbicgPyBSZWZsZWN0LmdldFByb3RvdHlwZU9mIDogT2JqZWN0LmdldFByb3RvdHlwZU9mKSB8fCAoXG4gICAgW10uX19wcm90b19fID09PSBBcnJheS5wcm90b3R5cGUgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1wcm90b1xuICAgICAgICA/IGZ1bmN0aW9uIChPKSB7XG4gICAgICAgICAgICByZXR1cm4gTy5fX3Byb3RvX187IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcHJvdG9cbiAgICAgICAgfVxuICAgICAgICA6IG51bGxcbik7XG5cbmZ1bmN0aW9uIGFkZE51bWVyaWNTZXBhcmF0b3IobnVtLCBzdHIpIHtcbiAgICBpZiAoXG4gICAgICAgIG51bSA9PT0gSW5maW5pdHlcbiAgICAgICAgfHwgbnVtID09PSAtSW5maW5pdHlcbiAgICAgICAgfHwgbnVtICE9PSBudW1cbiAgICAgICAgfHwgKG51bSAmJiBudW0gPiAtMTAwMCAmJiBudW0gPCAxMDAwKVxuICAgICAgICB8fCAkdGVzdC5jYWxsKC9lLywgc3RyKVxuICAgICkge1xuICAgICAgICByZXR1cm4gc3RyO1xuICAgIH1cbiAgICB2YXIgc2VwUmVnZXggPSAvWzAtOV0oPz0oPzpbMC05XXszfSkrKD8hWzAtOV0pKS9nO1xuICAgIGlmICh0eXBlb2YgbnVtID09PSAnbnVtYmVyJykge1xuICAgICAgICB2YXIgaW50ID0gbnVtIDwgMCA/IC0kZmxvb3IoLW51bSkgOiAkZmxvb3IobnVtKTsgLy8gdHJ1bmMobnVtKVxuICAgICAgICBpZiAoaW50ICE9PSBudW0pIHtcbiAgICAgICAgICAgIHZhciBpbnRTdHIgPSBTdHJpbmcoaW50KTtcbiAgICAgICAgICAgIHZhciBkZWMgPSAkc2xpY2UuY2FsbChzdHIsIGludFN0ci5sZW5ndGggKyAxKTtcbiAgICAgICAgICAgIHJldHVybiAkcmVwbGFjZS5jYWxsKGludFN0ciwgc2VwUmVnZXgsICckJl8nKSArICcuJyArICRyZXBsYWNlLmNhbGwoJHJlcGxhY2UuY2FsbChkZWMsIC8oWzAtOV17M30pL2csICckJl8nKSwgL18kLywgJycpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiAkcmVwbGFjZS5jYWxsKHN0ciwgc2VwUmVnZXgsICckJl8nKTtcbn1cblxudmFyIHV0aWxJbnNwZWN0ID0gcmVxdWlyZSgnLi91dGlsLmluc3BlY3QnKTtcbnZhciBpbnNwZWN0Q3VzdG9tID0gdXRpbEluc3BlY3QuY3VzdG9tO1xudmFyIGluc3BlY3RTeW1ib2wgPSBpc1N5bWJvbChpbnNwZWN0Q3VzdG9tKSA/IGluc3BlY3RDdXN0b20gOiBudWxsO1xuXG52YXIgcXVvdGVzID0ge1xuICAgIF9fcHJvdG9fXzogbnVsbCxcbiAgICAnZG91YmxlJzogJ1wiJyxcbiAgICBzaW5nbGU6IFwiJ1wiXG59O1xudmFyIHF1b3RlUkVzID0ge1xuICAgIF9fcHJvdG9fXzogbnVsbCxcbiAgICAnZG91YmxlJzogLyhbXCJcXFxcXSkvZyxcbiAgICBzaW5nbGU6IC8oWydcXFxcXSkvZ1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBpbnNwZWN0XyhvYmosIG9wdGlvbnMsIGRlcHRoLCBzZWVuKSB7XG4gICAgdmFyIG9wdHMgPSBvcHRpb25zIHx8IHt9O1xuXG4gICAgaWYgKGhhcyhvcHRzLCAncXVvdGVTdHlsZScpICYmICFoYXMocXVvdGVzLCBvcHRzLnF1b3RlU3R5bGUpKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcInF1b3RlU3R5bGVcIiBtdXN0IGJlIFwic2luZ2xlXCIgb3IgXCJkb3VibGVcIicpO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICAgIGhhcyhvcHRzLCAnbWF4U3RyaW5nTGVuZ3RoJykgJiYgKHR5cGVvZiBvcHRzLm1heFN0cmluZ0xlbmd0aCA9PT0gJ251bWJlcidcbiAgICAgICAgICAgID8gb3B0cy5tYXhTdHJpbmdMZW5ndGggPCAwICYmIG9wdHMubWF4U3RyaW5nTGVuZ3RoICE9PSBJbmZpbml0eVxuICAgICAgICAgICAgOiBvcHRzLm1heFN0cmluZ0xlbmd0aCAhPT0gbnVsbFxuICAgICAgICApXG4gICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcIm1heFN0cmluZ0xlbmd0aFwiLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIHBvc2l0aXZlIGludGVnZXIsIEluZmluaXR5LCBvciBgbnVsbGAnKTtcbiAgICB9XG4gICAgdmFyIGN1c3RvbUluc3BlY3QgPSBoYXMob3B0cywgJ2N1c3RvbUluc3BlY3QnKSA/IG9wdHMuY3VzdG9tSW5zcGVjdCA6IHRydWU7XG4gICAgaWYgKHR5cGVvZiBjdXN0b21JbnNwZWN0ICE9PSAnYm9vbGVhbicgJiYgY3VzdG9tSW5zcGVjdCAhPT0gJ3N5bWJvbCcpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignb3B0aW9uIFwiY3VzdG9tSW5zcGVjdFwiLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBgdHJ1ZWAsIGBmYWxzZWAsIG9yIGBcXCdzeW1ib2xcXCdgJyk7XG4gICAgfVxuXG4gICAgaWYgKFxuICAgICAgICBoYXMob3B0cywgJ2luZGVudCcpXG4gICAgICAgICYmIG9wdHMuaW5kZW50ICE9PSBudWxsXG4gICAgICAgICYmIG9wdHMuaW5kZW50ICE9PSAnXFx0J1xuICAgICAgICAmJiAhKHBhcnNlSW50KG9wdHMuaW5kZW50LCAxMCkgPT09IG9wdHMuaW5kZW50ICYmIG9wdHMuaW5kZW50ID4gMClcbiAgICApIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignb3B0aW9uIFwiaW5kZW50XCIgbXVzdCBiZSBcIlxcXFx0XCIsIGFuIGludGVnZXIgPiAwLCBvciBgbnVsbGAnKTtcbiAgICB9XG4gICAgaWYgKGhhcyhvcHRzLCAnbnVtZXJpY1NlcGFyYXRvcicpICYmIHR5cGVvZiBvcHRzLm51bWVyaWNTZXBhcmF0b3IgIT09ICdib29sZWFuJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJudW1lcmljU2VwYXJhdG9yXCIsIGlmIHByb3ZpZGVkLCBtdXN0IGJlIGB0cnVlYCBvciBgZmFsc2VgJyk7XG4gICAgfVxuICAgIHZhciBudW1lcmljU2VwYXJhdG9yID0gb3B0cy5udW1lcmljU2VwYXJhdG9yO1xuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHJldHVybiAndW5kZWZpbmVkJztcbiAgICB9XG4gICAgaWYgKG9iaiA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gJ251bGwnO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgIHJldHVybiBvYmogPyAndHJ1ZScgOiAnZmFsc2UnO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnc3RyaW5nJykge1xuICAgICAgICByZXR1cm4gaW5zcGVjdFN0cmluZyhvYmosIG9wdHMpO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgaWYgKG9iaiA9PT0gMCkge1xuICAgICAgICAgICAgcmV0dXJuIEluZmluaXR5IC8gb2JqID4gMCA/ICcwJyA6ICctMCc7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIHN0ciA9IFN0cmluZyhvYmopO1xuICAgICAgICByZXR1cm4gbnVtZXJpY1NlcGFyYXRvciA/IGFkZE51bWVyaWNTZXBhcmF0b3Iob2JqLCBzdHIpIDogc3RyO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ2JpZ2ludCcpIHtcbiAgICAgICAgdmFyIGJpZ0ludFN0ciA9IFN0cmluZyhvYmopICsgJ24nO1xuICAgICAgICByZXR1cm4gbnVtZXJpY1NlcGFyYXRvciA/IGFkZE51bWVyaWNTZXBhcmF0b3Iob2JqLCBiaWdJbnRTdHIpIDogYmlnSW50U3RyO1xuICAgIH1cblxuICAgIHZhciBtYXhEZXB0aCA9IHR5cGVvZiBvcHRzLmRlcHRoID09PSAndW5kZWZpbmVkJyA/IDUgOiBvcHRzLmRlcHRoO1xuICAgIGlmICh0eXBlb2YgZGVwdGggPT09ICd1bmRlZmluZWQnKSB7IGRlcHRoID0gMDsgfVxuICAgIGlmIChkZXB0aCA+PSBtYXhEZXB0aCAmJiBtYXhEZXB0aCA+IDAgJiYgdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGlzQXJyYXkob2JqKSA/ICdbQXJyYXldJyA6ICdbT2JqZWN0XSc7XG4gICAgfVxuXG4gICAgdmFyIGluZGVudCA9IGdldEluZGVudChvcHRzLCBkZXB0aCk7XG5cbiAgICBpZiAodHlwZW9mIHNlZW4gPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNlZW4gPSBbXTtcbiAgICB9IGVsc2UgaWYgKGluZGV4T2Yoc2Vlbiwgb2JqKSA+PSAwKSB7XG4gICAgICAgIHJldHVybiAnW0NpcmN1bGFyXSc7XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gaW5zcGVjdCh2YWx1ZSwgZnJvbSwgbm9JbmRlbnQpIHtcbiAgICAgICAgaWYgKGZyb20pIHtcbiAgICAgICAgICAgIHNlZW4gPSAkYXJyU2xpY2UuY2FsbChzZWVuKTtcbiAgICAgICAgICAgIHNlZW4ucHVzaChmcm9tKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAobm9JbmRlbnQpIHtcbiAgICAgICAgICAgIHZhciBuZXdPcHRzID0ge1xuICAgICAgICAgICAgICAgIGRlcHRoOiBvcHRzLmRlcHRoXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgaWYgKGhhcyhvcHRzLCAncXVvdGVTdHlsZScpKSB7XG4gICAgICAgICAgICAgICAgbmV3T3B0cy5xdW90ZVN0eWxlID0gb3B0cy5xdW90ZVN0eWxlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGluc3BlY3RfKHZhbHVlLCBuZXdPcHRzLCBkZXB0aCArIDEsIHNlZW4pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBpbnNwZWN0Xyh2YWx1ZSwgb3B0cywgZGVwdGggKyAxLCBzZWVuKTtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ2Z1bmN0aW9uJyAmJiAhaXNSZWdFeHAob2JqKSkgeyAvLyBpbiBvbGRlciBlbmdpbmVzLCByZWdleGVzIGFyZSBjYWxsYWJsZVxuICAgICAgICB2YXIgbmFtZSA9IG5hbWVPZihvYmopO1xuICAgICAgICB2YXIga2V5cyA9IGFyck9iaktleXMob2JqLCBpbnNwZWN0KTtcbiAgICAgICAgcmV0dXJuICdbRnVuY3Rpb24nICsgKG5hbWUgPyAnOiAnICsgbmFtZSA6ICcgKGFub255bW91cyknKSArICddJyArIChrZXlzLmxlbmd0aCA+IDAgPyAnIHsgJyArICRqb2luLmNhbGwoa2V5cywgJywgJykgKyAnIH0nIDogJycpO1xuICAgIH1cbiAgICBpZiAoaXNTeW1ib2wob2JqKSkge1xuICAgICAgICB2YXIgc3ltU3RyaW5nID0gaGFzU2hhbW1lZFN5bWJvbHMgPyAkcmVwbGFjZS5jYWxsKFN0cmluZyhvYmopLCAvXihTeW1ib2xcXCguKlxcKSlfW14pXSokLywgJyQxJykgOiBzeW1Ub1N0cmluZy5jYWxsKG9iaik7XG4gICAgICAgIHJldHVybiB0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiAhaGFzU2hhbW1lZFN5bWJvbHMgPyBtYXJrQm94ZWQoc3ltU3RyaW5nKSA6IHN5bVN0cmluZztcbiAgICB9XG4gICAgaWYgKGlzRWxlbWVudChvYmopKSB7XG4gICAgICAgIHZhciBzID0gJzwnICsgJHRvTG93ZXJDYXNlLmNhbGwoU3RyaW5nKG9iai5ub2RlTmFtZSkpO1xuICAgICAgICB2YXIgYXR0cnMgPSBvYmouYXR0cmlidXRlcyB8fCBbXTtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhdHRycy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgcyArPSAnICcgKyBhdHRyc1tpXS5uYW1lICsgJz0nICsgd3JhcFF1b3RlcyhxdW90ZShhdHRyc1tpXS52YWx1ZSksICdkb3VibGUnLCBvcHRzKTtcbiAgICAgICAgfVxuICAgICAgICBzICs9ICc+JztcbiAgICAgICAgaWYgKG9iai5jaGlsZE5vZGVzICYmIG9iai5jaGlsZE5vZGVzLmxlbmd0aCkgeyBzICs9ICcuLi4nOyB9XG4gICAgICAgIHMgKz0gJzwvJyArICR0b0xvd2VyQ2FzZS5jYWxsKFN0cmluZyhvYmoubm9kZU5hbWUpKSArICc+JztcbiAgICAgICAgcmV0dXJuIHM7XG4gICAgfVxuICAgIGlmIChpc0FycmF5KG9iaikpIHtcbiAgICAgICAgaWYgKG9iai5sZW5ndGggPT09IDApIHsgcmV0dXJuICdbXSc7IH1cbiAgICAgICAgdmFyIHhzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICBpZiAoaW5kZW50ICYmICFzaW5nbGVMaW5lVmFsdWVzKHhzKSkge1xuICAgICAgICAgICAgcmV0dXJuICdbJyArIGluZGVudGVkSm9pbih4cywgaW5kZW50KSArICddJztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gJ1sgJyArICRqb2luLmNhbGwoeHMsICcsICcpICsgJyBdJztcbiAgICB9XG4gICAgaWYgKGlzRXJyb3Iob2JqKSkge1xuICAgICAgICB2YXIgcGFydHMgPSBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCk7XG4gICAgICAgIGlmICghKCdjYXVzZScgaW4gRXJyb3IucHJvdG90eXBlKSAmJiAnY2F1c2UnIGluIG9iaiAmJiAhaXNFbnVtZXJhYmxlLmNhbGwob2JqLCAnY2F1c2UnKSkge1xuICAgICAgICAgICAgcmV0dXJuICd7IFsnICsgU3RyaW5nKG9iaikgKyAnXSAnICsgJGpvaW4uY2FsbCgkY29uY2F0LmNhbGwoJ1tjYXVzZV06ICcgKyBpbnNwZWN0KG9iai5jYXVzZSksIHBhcnRzKSwgJywgJykgKyAnIH0nO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwYXJ0cy5sZW5ndGggPT09IDApIHsgcmV0dXJuICdbJyArIFN0cmluZyhvYmopICsgJ10nOyB9XG4gICAgICAgIHJldHVybiAneyBbJyArIFN0cmluZyhvYmopICsgJ10gJyArICRqb2luLmNhbGwocGFydHMsICcsICcpICsgJyB9JztcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIGN1c3RvbUluc3BlY3QpIHtcbiAgICAgICAgaWYgKGluc3BlY3RTeW1ib2wgJiYgdHlwZW9mIG9ialtpbnNwZWN0U3ltYm9sXSA9PT0gJ2Z1bmN0aW9uJyAmJiB1dGlsSW5zcGVjdCkge1xuICAgICAgICAgICAgcmV0dXJuIHV0aWxJbnNwZWN0KG9iaiwgeyBkZXB0aDogbWF4RGVwdGggLSBkZXB0aCB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChjdXN0b21JbnNwZWN0ICE9PSAnc3ltYm9sJyAmJiB0eXBlb2Ygb2JqLmluc3BlY3QgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIHJldHVybiBvYmouaW5zcGVjdCgpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmIChpc01hcChvYmopKSB7XG4gICAgICAgIHZhciBtYXBQYXJ0cyA9IFtdO1xuICAgICAgICBpZiAobWFwRm9yRWFjaCkge1xuICAgICAgICAgICAgbWFwRm9yRWFjaC5jYWxsKG9iaiwgZnVuY3Rpb24gKHZhbHVlLCBrZXkpIHtcbiAgICAgICAgICAgICAgICBtYXBQYXJ0cy5wdXNoKGluc3BlY3Qoa2V5LCBvYmosIHRydWUpICsgJyA9PiAnICsgaW5zcGVjdCh2YWx1ZSwgb2JqKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY29sbGVjdGlvbk9mKCdNYXAnLCBtYXBTaXplLmNhbGwob2JqKSwgbWFwUGFydHMsIGluZGVudCk7XG4gICAgfVxuICAgIGlmIChpc1NldChvYmopKSB7XG4gICAgICAgIHZhciBzZXRQYXJ0cyA9IFtdO1xuICAgICAgICBpZiAoc2V0Rm9yRWFjaCkge1xuICAgICAgICAgICAgc2V0Rm9yRWFjaC5jYWxsKG9iaiwgZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICAgICAgc2V0UGFydHMucHVzaChpbnNwZWN0KHZhbHVlLCBvYmopKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBjb2xsZWN0aW9uT2YoJ1NldCcsIHNldFNpemUuY2FsbChvYmopLCBzZXRQYXJ0cywgaW5kZW50KTtcbiAgICB9XG4gICAgaWYgKGlzV2Vha01hcChvYmopKSB7XG4gICAgICAgIHJldHVybiB3ZWFrQ29sbGVjdGlvbk9mKCdXZWFrTWFwJyk7XG4gICAgfVxuICAgIGlmIChpc1dlYWtTZXQob2JqKSkge1xuICAgICAgICByZXR1cm4gd2Vha0NvbGxlY3Rpb25PZignV2Vha1NldCcpO1xuICAgIH1cbiAgICBpZiAoaXNXZWFrUmVmKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIHdlYWtDb2xsZWN0aW9uT2YoJ1dlYWtSZWYnKTtcbiAgICB9XG4gICAgaWYgKGlzTnVtYmVyKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIG1hcmtCb3hlZChpbnNwZWN0KE51bWJlcihvYmopKSk7XG4gICAgfVxuICAgIGlmIChpc0JpZ0ludChvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoaW5zcGVjdChiaWdJbnRWYWx1ZU9mLmNhbGwob2JqKSkpO1xuICAgIH1cbiAgICBpZiAoaXNCb29sZWFuKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIG1hcmtCb3hlZChib29sZWFuVmFsdWVPZi5jYWxsKG9iaikpO1xuICAgIH1cbiAgICBpZiAoaXNTdHJpbmcob2JqKSkge1xuICAgICAgICByZXR1cm4gbWFya0JveGVkKGluc3BlY3QoU3RyaW5nKG9iaikpKTtcbiAgICB9XG4gICAgLy8gbm90ZTogaW4gSUUgOCwgc29tZXRpbWVzIGBnbG9iYWwgIT09IHdpbmRvd2AgYnV0IGJvdGggYXJlIHRoZSBwcm90b3R5cGVzIG9mIGVhY2ggb3RoZXJcbiAgICAvKiBlc2xpbnQtZW52IGJyb3dzZXIgKi9cbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgb2JqID09PSB3aW5kb3cpIHtcbiAgICAgICAgcmV0dXJuICd7IFtvYmplY3QgV2luZG93XSB9JztcbiAgICB9XG4gICAgaWYgKFxuICAgICAgICAodHlwZW9mIGdsb2JhbFRoaXMgIT09ICd1bmRlZmluZWQnICYmIG9iaiA9PT0gZ2xvYmFsVGhpcylcbiAgICAgICAgfHwgKHR5cGVvZiBnbG9iYWwgIT09ICd1bmRlZmluZWQnICYmIG9iaiA9PT0gZ2xvYmFsKVxuICAgICkge1xuICAgICAgICByZXR1cm4gJ3sgW29iamVjdCBnbG9iYWxUaGlzXSB9JztcbiAgICB9XG4gICAgaWYgKCFpc0RhdGUob2JqKSAmJiAhaXNSZWdFeHAob2JqKSkge1xuICAgICAgICB2YXIgeXMgPSBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCk7XG4gICAgICAgIHZhciBpc1BsYWluT2JqZWN0ID0gZ1BPID8gZ1BPKG9iaikgPT09IE9iamVjdC5wcm90b3R5cGUgOiBvYmogaW5zdGFuY2VvZiBPYmplY3QgfHwgb2JqLmNvbnN0cnVjdG9yID09PSBPYmplY3Q7XG4gICAgICAgIHZhciBwcm90b1RhZyA9IG9iaiBpbnN0YW5jZW9mIE9iamVjdCA/ICcnIDogJ251bGwgcHJvdG90eXBlJztcbiAgICAgICAgdmFyIHN0cmluZ1RhZyA9ICFpc1BsYWluT2JqZWN0ICYmIHRvU3RyaW5nVGFnICYmIE9iamVjdChvYmopID09PSBvYmogJiYgdG9TdHJpbmdUYWcgaW4gb2JqID8gJHNsaWNlLmNhbGwodG9TdHIob2JqKSwgOCwgLTEpIDogcHJvdG9UYWcgPyAnT2JqZWN0JyA6ICcnO1xuICAgICAgICB2YXIgY29uc3RydWN0b3JUYWcgPSBpc1BsYWluT2JqZWN0IHx8IHR5cGVvZiBvYmouY29uc3RydWN0b3IgIT09ICdmdW5jdGlvbicgPyAnJyA6IG9iai5jb25zdHJ1Y3Rvci5uYW1lID8gb2JqLmNvbnN0cnVjdG9yLm5hbWUgKyAnICcgOiAnJztcbiAgICAgICAgdmFyIHRhZyA9IGNvbnN0cnVjdG9yVGFnICsgKHN0cmluZ1RhZyB8fCBwcm90b1RhZyA/ICdbJyArICRqb2luLmNhbGwoJGNvbmNhdC5jYWxsKFtdLCBzdHJpbmdUYWcgfHwgW10sIHByb3RvVGFnIHx8IFtdKSwgJzogJykgKyAnXSAnIDogJycpO1xuICAgICAgICBpZiAoeXMubGVuZ3RoID09PSAwKSB7IHJldHVybiB0YWcgKyAne30nOyB9XG4gICAgICAgIGlmIChpbmRlbnQpIHtcbiAgICAgICAgICAgIHJldHVybiB0YWcgKyAneycgKyBpbmRlbnRlZEpvaW4oeXMsIGluZGVudCkgKyAnfSc7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRhZyArICd7ICcgKyAkam9pbi5jYWxsKHlzLCAnLCAnKSArICcgfSc7XG4gICAgfVxuICAgIHJldHVybiBTdHJpbmcob2JqKTtcbn07XG5cbmZ1bmN0aW9uIHdyYXBRdW90ZXMocywgZGVmYXVsdFN0eWxlLCBvcHRzKSB7XG4gICAgdmFyIHN0eWxlID0gb3B0cy5xdW90ZVN0eWxlIHx8IGRlZmF1bHRTdHlsZTtcbiAgICB2YXIgcXVvdGVDaGFyID0gcXVvdGVzW3N0eWxlXTtcbiAgICByZXR1cm4gcXVvdGVDaGFyICsgcyArIHF1b3RlQ2hhcjtcbn1cblxuZnVuY3Rpb24gcXVvdGUocykge1xuICAgIHJldHVybiAkcmVwbGFjZS5jYWxsKFN0cmluZyhzKSwgL1wiL2csICcmcXVvdDsnKTtcbn1cblxuZnVuY3Rpb24gaXNBcnJheShvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IEFycmF5XScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc0RhdGUob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBEYXRlXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc1JlZ0V4cChvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IFJlZ0V4cF0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNFcnJvcihvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IEVycm9yXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc1N0cmluZyhvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IFN0cmluZ10nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNOdW1iZXIob2JqKSB7IHJldHVybiB0b1N0cihvYmopID09PSAnW29iamVjdCBOdW1iZXJdJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzQm9vbGVhbihvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IEJvb2xlYW5dJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cblxuLy8gU3ltYm9sIGFuZCBCaWdJbnQgZG8gaGF2ZSBTeW1ib2wudG9TdHJpbmdUYWcgYnkgc3BlYywgc28gdGhhdCBjYW4ndCBiZSB1c2VkIHRvIGVsaW1pbmF0ZSBmYWxzZSBwb3NpdGl2ZXNcbmZ1bmN0aW9uIGlzU3ltYm9sKG9iaikge1xuICAgIGlmIChoYXNTaGFtbWVkU3ltYm9scykge1xuICAgICAgICByZXR1cm4gb2JqICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIG9iaiBpbnN0YW5jZW9mIFN5bWJvbDtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdzeW1ib2wnKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAoIW9iaiB8fCB0eXBlb2Ygb2JqICE9PSAnb2JqZWN0JyB8fCAhc3ltVG9TdHJpbmcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBzeW1Ub1N0cmluZy5jYWxsKG9iaik7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc0JpZ0ludChvYmopIHtcbiAgICBpZiAoIW9iaiB8fCB0eXBlb2Ygb2JqICE9PSAnb2JqZWN0JyB8fCAhYmlnSW50VmFsdWVPZikge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIGJpZ0ludFZhbHVlT2YuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxudmFyIGhhc093biA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkgfHwgZnVuY3Rpb24gKGtleSkgeyByZXR1cm4ga2V5IGluIHRoaXM7IH07XG5mdW5jdGlvbiBoYXMob2JqLCBrZXkpIHtcbiAgICByZXR1cm4gaGFzT3duLmNhbGwob2JqLCBrZXkpO1xufVxuXG5mdW5jdGlvbiB0b1N0cihvYmopIHtcbiAgICByZXR1cm4gb2JqZWN0VG9TdHJpbmcuY2FsbChvYmopO1xufVxuXG5mdW5jdGlvbiBuYW1lT2YoZikge1xuICAgIGlmIChmLm5hbWUpIHsgcmV0dXJuIGYubmFtZTsgfVxuICAgIHZhciBtID0gJG1hdGNoLmNhbGwoZnVuY3Rpb25Ub1N0cmluZy5jYWxsKGYpLCAvXmZ1bmN0aW9uXFxzKihbXFx3JF0rKS8pO1xuICAgIGlmIChtKSB7IHJldHVybiBtWzFdOyB9XG4gICAgcmV0dXJuIG51bGw7XG59XG5cbmZ1bmN0aW9uIGluZGV4T2YoeHMsIHgpIHtcbiAgICBpZiAoeHMuaW5kZXhPZikgeyByZXR1cm4geHMuaW5kZXhPZih4KTsgfVxuICAgIGZvciAodmFyIGkgPSAwLCBsID0geHMubGVuZ3RoOyBpIDwgbDsgaSsrKSB7XG4gICAgICAgIGlmICh4c1tpXSA9PT0geCkgeyByZXR1cm4gaTsgfVxuICAgIH1cbiAgICByZXR1cm4gLTE7XG59XG5cbmZ1bmN0aW9uIGlzTWFwKHgpIHtcbiAgICBpZiAoIW1hcFNpemUgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgbWFwU2l6ZS5jYWxsKHgpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgc2V0U2l6ZS5jYWxsKHgpO1xuICAgICAgICB9IGNhdGNoIChzKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geCBpbnN0YW5jZW9mIE1hcDsgLy8gY29yZS1qcyB3b3JrYXJvdW5kLCBwcmUtdjIuNS4wXG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzV2Vha01hcCh4KSB7XG4gICAgaWYgKCF3ZWFrTWFwSGFzIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHdlYWtNYXBIYXMuY2FsbCh4LCB3ZWFrTWFwSGFzKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHdlYWtTZXRIYXMuY2FsbCh4LCB3ZWFrU2V0SGFzKTtcbiAgICAgICAgfSBjYXRjaCAocykge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHggaW5zdGFuY2VvZiBXZWFrTWFwOyAvLyBjb3JlLWpzIHdvcmthcm91bmQsIHByZS12Mi41LjBcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNXZWFrUmVmKHgpIHtcbiAgICBpZiAoIXdlYWtSZWZEZXJlZiB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICB3ZWFrUmVmRGVyZWYuY2FsbCh4KTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzU2V0KHgpIHtcbiAgICBpZiAoIXNldFNpemUgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgc2V0U2l6ZS5jYWxsKHgpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgbWFwU2l6ZS5jYWxsKHgpO1xuICAgICAgICB9IGNhdGNoIChtKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geCBpbnN0YW5jZW9mIFNldDsgLy8gY29yZS1qcyB3b3JrYXJvdW5kLCBwcmUtdjIuNS4wXG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzV2Vha1NldCh4KSB7XG4gICAgaWYgKCF3ZWFrU2V0SGFzIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHdlYWtTZXRIYXMuY2FsbCh4LCB3ZWFrU2V0SGFzKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHdlYWtNYXBIYXMuY2FsbCh4LCB3ZWFrTWFwSGFzKTtcbiAgICAgICAgfSBjYXRjaCAocykge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHggaW5zdGFuY2VvZiBXZWFrU2V0OyAvLyBjb3JlLWpzIHdvcmthcm91bmQsIHByZS12Mi41LjBcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNFbGVtZW50KHgpIHtcbiAgICBpZiAoIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7IHJldHVybiBmYWxzZTsgfVxuICAgIGlmICh0eXBlb2YgSFRNTEVsZW1lbnQgIT09ICd1bmRlZmluZWQnICYmIHggaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIHR5cGVvZiB4Lm5vZGVOYW1lID09PSAnc3RyaW5nJyAmJiB0eXBlb2YgeC5nZXRBdHRyaWJ1dGUgPT09ICdmdW5jdGlvbic7XG59XG5cbmZ1bmN0aW9uIGluc3BlY3RTdHJpbmcoc3RyLCBvcHRzKSB7XG4gICAgaWYgKHN0ci5sZW5ndGggPiBvcHRzLm1heFN0cmluZ0xlbmd0aCkge1xuICAgICAgICB2YXIgcmVtYWluaW5nID0gc3RyLmxlbmd0aCAtIG9wdHMubWF4U3RyaW5nTGVuZ3RoO1xuICAgICAgICB2YXIgdHJhaWxlciA9ICcuLi4gJyArIHJlbWFpbmluZyArICcgbW9yZSBjaGFyYWN0ZXInICsgKHJlbWFpbmluZyA+IDEgPyAncycgOiAnJyk7XG4gICAgICAgIHJldHVybiBpbnNwZWN0U3RyaW5nKCRzbGljZS5jYWxsKHN0ciwgMCwgb3B0cy5tYXhTdHJpbmdMZW5ndGgpLCBvcHRzKSArIHRyYWlsZXI7XG4gICAgfVxuICAgIHZhciBxdW90ZVJFID0gcXVvdGVSRXNbb3B0cy5xdW90ZVN0eWxlIHx8ICdzaW5nbGUnXTtcbiAgICBxdW90ZVJFLmxhc3RJbmRleCA9IDA7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWNvbnRyb2wtcmVnZXhcbiAgICB2YXIgcyA9ICRyZXBsYWNlLmNhbGwoJHJlcGxhY2UuY2FsbChzdHIsIHF1b3RlUkUsICdcXFxcJDEnKSwgL1tcXHgwMC1cXHgxZl0vZywgbG93Ynl0ZSk7XG4gICAgcmV0dXJuIHdyYXBRdW90ZXMocywgJ3NpbmdsZScsIG9wdHMpO1xufVxuXG5mdW5jdGlvbiBsb3dieXRlKGMpIHtcbiAgICB2YXIgbiA9IGMuY2hhckNvZGVBdCgwKTtcbiAgICB2YXIgeCA9IHtcbiAgICAgICAgODogJ2InLFxuICAgICAgICA5OiAndCcsXG4gICAgICAgIDEwOiAnbicsXG4gICAgICAgIDEyOiAnZicsXG4gICAgICAgIDEzOiAncidcbiAgICB9W25dO1xuICAgIGlmICh4KSB7IHJldHVybiAnXFxcXCcgKyB4OyB9XG4gICAgcmV0dXJuICdcXFxceCcgKyAobiA8IDB4MTAgPyAnMCcgOiAnJykgKyAkdG9VcHBlckNhc2UuY2FsbChuLnRvU3RyaW5nKDE2KSk7XG59XG5cbmZ1bmN0aW9uIG1hcmtCb3hlZChzdHIpIHtcbiAgICByZXR1cm4gJ09iamVjdCgnICsgc3RyICsgJyknO1xufVxuXG5mdW5jdGlvbiB3ZWFrQ29sbGVjdGlvbk9mKHR5cGUpIHtcbiAgICByZXR1cm4gdHlwZSArICcgeyA/IH0nO1xufVxuXG5mdW5jdGlvbiBjb2xsZWN0aW9uT2YodHlwZSwgc2l6ZSwgZW50cmllcywgaW5kZW50KSB7XG4gICAgdmFyIGpvaW5lZEVudHJpZXMgPSBpbmRlbnQgPyBpbmRlbnRlZEpvaW4oZW50cmllcywgaW5kZW50KSA6ICRqb2luLmNhbGwoZW50cmllcywgJywgJyk7XG4gICAgcmV0dXJuIHR5cGUgKyAnICgnICsgc2l6ZSArICcpIHsnICsgam9pbmVkRW50cmllcyArICd9Jztcbn1cblxuZnVuY3Rpb24gc2luZ2xlTGluZVZhbHVlcyh4cykge1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgeHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKGluZGV4T2YoeHNbaV0sICdcXG4nKSA+PSAwKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG59XG5cbmZ1bmN0aW9uIGdldEluZGVudChvcHRzLCBkZXB0aCkge1xuICAgIHZhciBiYXNlSW5kZW50O1xuICAgIGlmIChvcHRzLmluZGVudCA9PT0gJ1xcdCcpIHtcbiAgICAgICAgYmFzZUluZGVudCA9ICdcXHQnO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIG9wdHMuaW5kZW50ID09PSAnbnVtYmVyJyAmJiBvcHRzLmluZGVudCA+IDApIHtcbiAgICAgICAgYmFzZUluZGVudCA9ICRqb2luLmNhbGwoQXJyYXkob3B0cy5pbmRlbnQgKyAxKSwgJyAnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgYmFzZTogYmFzZUluZGVudCxcbiAgICAgICAgcHJldjogJGpvaW4uY2FsbChBcnJheShkZXB0aCArIDEpLCBiYXNlSW5kZW50KVxuICAgIH07XG59XG5cbmZ1bmN0aW9uIGluZGVudGVkSm9pbih4cywgaW5kZW50KSB7XG4gICAgaWYgKHhzLmxlbmd0aCA9PT0gMCkgeyByZXR1cm4gJyc7IH1cbiAgICB2YXIgbGluZUpvaW5lciA9ICdcXG4nICsgaW5kZW50LnByZXYgKyBpbmRlbnQuYmFzZTtcbiAgICByZXR1cm4gbGluZUpvaW5lciArICRqb2luLmNhbGwoeHMsICcsJyArIGxpbmVKb2luZXIpICsgJ1xcbicgKyBpbmRlbnQucHJldjtcbn1cblxuZnVuY3Rpb24gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpIHtcbiAgICB2YXIgaXNBcnIgPSBpc0FycmF5KG9iaik7XG4gICAgdmFyIHhzID0gW107XG4gICAgaWYgKGlzQXJyKSB7XG4gICAgICAgIHhzLmxlbmd0aCA9IG9iai5sZW5ndGg7XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgb2JqLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB4c1tpXSA9IGhhcyhvYmosIGkpID8gaW5zcGVjdChvYmpbaV0sIG9iaikgOiAnJztcbiAgICAgICAgfVxuICAgIH1cbiAgICB2YXIgc3ltcyA9IHR5cGVvZiBnT1BTID09PSAnZnVuY3Rpb24nID8gZ09QUyhvYmopIDogW107XG4gICAgdmFyIHN5bU1hcDtcbiAgICBpZiAoaGFzU2hhbW1lZFN5bWJvbHMpIHtcbiAgICAgICAgc3ltTWFwID0ge307XG4gICAgICAgIGZvciAodmFyIGsgPSAwOyBrIDwgc3ltcy5sZW5ndGg7IGsrKykge1xuICAgICAgICAgICAgc3ltTWFwWyckJyArIHN5bXNba11dID0gc3ltc1trXTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGZvciAodmFyIGtleSBpbiBvYmopIHsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheFxuICAgICAgICBpZiAoIWhhcyhvYmosIGtleSkpIHsgY29udGludWU7IH0gLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tY29udGludWVcbiAgICAgICAgaWYgKGlzQXJyICYmIFN0cmluZyhOdW1iZXIoa2V5KSkgPT09IGtleSAmJiBrZXkgPCBvYmoubGVuZ3RoKSB7IGNvbnRpbnVlOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLWNvbnRpbnVlXG4gICAgICAgIGlmIChoYXNTaGFtbWVkU3ltYm9scyAmJiBzeW1NYXBbJyQnICsga2V5XSBpbnN0YW5jZW9mIFN5bWJvbCkge1xuICAgICAgICAgICAgLy8gdGhpcyBpcyB0byBwcmV2ZW50IHNoYW1tZWQgU3ltYm9scywgd2hpY2ggYXJlIHN0b3JlZCBhcyBzdHJpbmdzLCBmcm9tIGJlaW5nIGluY2x1ZGVkIGluIHRoZSBzdHJpbmcga2V5IHNlY3Rpb25cbiAgICAgICAgICAgIGNvbnRpbnVlOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4LCBuby1jb250aW51ZVxuICAgICAgICB9IGVsc2UgaWYgKCR0ZXN0LmNhbGwoL1teXFx3JF0vLCBrZXkpKSB7XG4gICAgICAgICAgICB4cy5wdXNoKGluc3BlY3Qoa2V5LCBvYmopICsgJzogJyArIGluc3BlY3Qob2JqW2tleV0sIG9iaikpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgeHMucHVzaChrZXkgKyAnOiAnICsgaW5zcGVjdChvYmpba2V5XSwgb2JqKSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgaWYgKHR5cGVvZiBnT1BTID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgc3ltcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgaWYgKGlzRW51bWVyYWJsZS5jYWxsKG9iaiwgc3ltc1tqXSkpIHtcbiAgICAgICAgICAgICAgICB4cy5wdXNoKCdbJyArIGluc3BlY3Qoc3ltc1tqXSkgKyAnXTogJyArIGluc3BlY3Qob2JqW3N5bXNbal1dLCBvYmopKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4geHM7XG59XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaW5zcGVjdCA9IHJlcXVpcmUoJ29iamVjdC1pbnNwZWN0Jyk7XG5cbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcblxuLypcbiogVGhpcyBmdW5jdGlvbiB0cmF2ZXJzZXMgdGhlIGxpc3QgcmV0dXJuaW5nIHRoZSBub2RlIGNvcnJlc3BvbmRpbmcgdG8gdGhlIGdpdmVuIGtleS5cbipcbiogVGhhdCBub2RlIGlzIGFsc28gbW92ZWQgdG8gdGhlIGhlYWQgb2YgdGhlIGxpc3QsIHNvIHRoYXQgaWYgaXQncyBhY2Nlc3NlZCBhZ2FpbiB3ZSBkb24ndCBuZWVkIHRvIHRyYXZlcnNlIHRoZSB3aG9sZSBsaXN0LlxuKiBCeSBkb2luZyBzbywgYWxsIHRoZSByZWNlbnRseSB1c2VkIG5vZGVzIGNhbiBiZSBhY2Nlc3NlZCByZWxhdGl2ZWx5IHF1aWNrbHkuXG4qL1xuLyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykubGlzdEdldE5vZGV9ICovXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgY29uc2lzdGVudC1yZXR1cm5cbnZhciBsaXN0R2V0Tm9kZSA9IGZ1bmN0aW9uIChsaXN0LCBrZXksIGlzRGVsZXRlKSB7XG5cdC8qKiBAdHlwZSB7dHlwZW9mIGxpc3QgfCBOb25OdWxsYWJsZTwodHlwZW9mIGxpc3QpWyduZXh0J10+fSAqL1xuXHR2YXIgcHJldiA9IGxpc3Q7XG5cdC8qKiBAdHlwZSB7KHR5cGVvZiBsaXN0KVsnbmV4dCddfSAqL1xuXHR2YXIgY3Vycjtcblx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGVxZXFlcVxuXHRmb3IgKDsgKGN1cnIgPSBwcmV2Lm5leHQpICE9IG51bGw7IHByZXYgPSBjdXJyKSB7XG5cdFx0aWYgKGN1cnIua2V5ID09PSBrZXkpIHtcblx0XHRcdHByZXYubmV4dCA9IGN1cnIubmV4dDtcblx0XHRcdGlmICghaXNEZWxldGUpIHtcblx0XHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVuc1xuXHRcdFx0XHRjdXJyLm5leHQgPSAvKiogQHR5cGUge05vbk51bGxhYmxlPHR5cGVvZiBsaXN0Lm5leHQ+fSAqLyAobGlzdC5uZXh0KTtcblx0XHRcdFx0bGlzdC5uZXh0ID0gY3VycjsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1wYXJhbS1yZWFzc2lnblxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGN1cnI7XG5cdFx0fVxuXHR9XG59O1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5saXN0R2V0fSAqL1xudmFyIGxpc3RHZXQgPSBmdW5jdGlvbiAob2JqZWN0cywga2V5KSB7XG5cdGlmICghb2JqZWN0cykge1xuXHRcdHJldHVybiB2b2lkIHVuZGVmaW5lZDtcblx0fVxuXHR2YXIgbm9kZSA9IGxpc3RHZXROb2RlKG9iamVjdHMsIGtleSk7XG5cdHJldHVybiBub2RlICYmIG5vZGUudmFsdWU7XG59O1xuLyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykubGlzdFNldH0gKi9cbnZhciBsaXN0U2V0ID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSwgdmFsdWUpIHtcblx0dmFyIG5vZGUgPSBsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXkpO1xuXHRpZiAobm9kZSkge1xuXHRcdG5vZGUudmFsdWUgPSB2YWx1ZTtcblx0fSBlbHNlIHtcblx0XHQvLyBQcmVwZW5kIHRoZSBuZXcgbm9kZSB0byB0aGUgYmVnaW5uaW5nIG9mIHRoZSBsaXN0XG5cdFx0b2JqZWN0cy5uZXh0ID0gLyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykuTGlzdE5vZGU8dHlwZW9mIHZhbHVlLCB0eXBlb2Yga2V5Pn0gKi8gKHsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1wYXJhbS1yZWFzc2lnbiwgbm8tZXh0cmEtcGFyZW5zXG5cdFx0XHRrZXk6IGtleSxcblx0XHRcdG5leHQ6IG9iamVjdHMubmV4dCxcblx0XHRcdHZhbHVlOiB2YWx1ZVxuXHRcdH0pO1xuXHR9XG59O1xuLyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykubGlzdEhhc30gKi9cbnZhciBsaXN0SGFzID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSkge1xuXHRpZiAoIW9iamVjdHMpIHtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblx0cmV0dXJuICEhbGlzdEdldE5vZGUob2JqZWN0cywga2V5KTtcbn07XG4vKiogQHR5cGUge2ltcG9ydCgnLi9saXN0LmQudHMnKS5saXN0RGVsZXRlfSAqL1xuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG52YXIgbGlzdERlbGV0ZSA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXkpIHtcblx0aWYgKG9iamVjdHMpIHtcblx0XHRyZXR1cm4gbGlzdEdldE5vZGUob2JqZWN0cywga2V5LCB0cnVlKTtcblx0fVxufTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gZ2V0U2lkZUNoYW5uZWxMaXN0KCkge1xuXHQvKiogQHR5cGVkZWYge1JldHVyblR5cGU8dHlwZW9mIGdldFNpZGVDaGFubmVsTGlzdD59IENoYW5uZWwgKi9cblx0LyoqIEB0eXBlZGVmIHtQYXJhbWV0ZXJzPENoYW5uZWxbJ2dldCddPlswXX0gSyAqL1xuXHQvKiogQHR5cGVkZWYge1BhcmFtZXRlcnM8Q2hhbm5lbFsnc2V0J10+WzFdfSBWICovXG5cblx0LyoqIEB0eXBlIHtpbXBvcnQoJy4vbGlzdC5kLnRzJykuUm9vdE5vZGU8ViwgSz4gfCB1bmRlZmluZWR9ICovIHZhciAkbztcblxuXHQvKiogQHR5cGUge0NoYW5uZWx9ICovXG5cdHZhciBjaGFubmVsID0ge1xuXHRcdGFzc2VydDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0aWYgKCFjaGFubmVsLmhhcyhrZXkpKSB7XG5cdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdTaWRlIGNoYW5uZWwgZG9lcyBub3QgY29udGFpbiAnICsgaW5zcGVjdChrZXkpKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdCdkZWxldGUnOiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHR2YXIgcm9vdCA9ICRvICYmICRvLm5leHQ7XG5cdFx0XHR2YXIgZGVsZXRlZE5vZGUgPSBsaXN0RGVsZXRlKCRvLCBrZXkpO1xuXHRcdFx0aWYgKGRlbGV0ZWROb2RlICYmIHJvb3QgJiYgcm9vdCA9PT0gZGVsZXRlZE5vZGUpIHtcblx0XHRcdFx0JG8gPSB2b2lkIHVuZGVmaW5lZDtcblx0XHRcdH1cblx0XHRcdHJldHVybiAhIWRlbGV0ZWROb2RlO1xuXHRcdH0sXG5cdFx0Z2V0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRyZXR1cm4gbGlzdEdldCgkbywga2V5KTtcblx0XHR9LFxuXHRcdGhhczogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuIGxpc3RIYXMoJG8sIGtleSk7XG5cdFx0fSxcblx0XHRzZXQ6IGZ1bmN0aW9uIChrZXksIHZhbHVlKSB7XG5cdFx0XHRpZiAoISRvKSB7XG5cdFx0XHRcdC8vIEluaXRpYWxpemUgdGhlIGxpbmtlZCBsaXN0IGFzIGFuIGVtcHR5IG5vZGUsIHNvIHRoYXQgd2UgZG9uJ3QgaGF2ZSB0byBzcGVjaWFsLWNhc2UgaGFuZGxpbmcgb2YgdGhlIGZpcnN0IG5vZGU6IHdlIGNhbiBhbHdheXMgcmVmZXIgdG8gaXQgYXMgKHByZXZpb3VzIG5vZGUpLm5leHQsIGluc3RlYWQgb2Ygc29tZXRoaW5nIGxpa2UgKGxpc3QpLmhlYWRcblx0XHRcdFx0JG8gPSB7XG5cdFx0XHRcdFx0bmV4dDogdm9pZCB1bmRlZmluZWRcblx0XHRcdFx0fTtcblx0XHRcdH1cblx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0XHRcdGxpc3RTZXQoLyoqIEB0eXBlIHtOb25OdWxsYWJsZTx0eXBlb2YgJG8+fSAqLyAoJG8pLCBrZXksIHZhbHVlKTtcblx0XHR9XG5cdH07XG5cdC8vIEB0cy1leHBlY3QtZXJyb3IgVE9ETzogZmlndXJlIG91dCB3aHkgdGhpcyBpcyBlcnJvcmluZ1xuXHRyZXR1cm4gY2hhbm5lbDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBPYmplY3Q7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2V2YWwnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gRXZhbEVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vcmFuZ2UnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gUmFuZ2VFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3JlZicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBSZWZlcmVuY2VFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3N5bnRheCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBTeW50YXhFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3VyaScpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBVUklFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2FicycpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBNYXRoLmFicztcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2Zsb29yJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IE1hdGguZmxvb3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9tYXgnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gTWF0aC5tYXg7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9taW4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gTWF0aC5taW47XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9wb3cnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gTWF0aC5wb3c7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9nT1BEJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xudmFyICRnT1BEID0gcmVxdWlyZSgnLi9nT1BEJyk7XG5cbmlmICgkZ09QRCkge1xuXHR0cnkge1xuXHRcdCRnT1BEKFtdLCAnbGVuZ3RoJyk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQvLyBJRSA4IGhhcyBhIGJyb2tlbiBnT1BEXG5cdFx0JGdPUEQgPSBudWxsO1xuXHR9XG59XG5cbm1vZHVsZS5leHBvcnRzID0gJGdPUEQ7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xudmFyICRkZWZpbmVQcm9wZXJ0eSA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eSB8fCBmYWxzZTtcbmlmICgkZGVmaW5lUHJvcGVydHkpIHtcblx0dHJ5IHtcblx0XHQkZGVmaW5lUHJvcGVydHkoe30sICdhJywgeyB2YWx1ZTogMSB9KTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIElFIDggaGFzIGEgYnJva2VuIGRlZmluZVByb3BlcnR5XG5cdFx0JGRlZmluZVByb3BlcnR5ID0gZmFsc2U7XG5cdH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSAkZGVmaW5lUHJvcGVydHk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLi9zaGFtcycpfSAqL1xuLyogZXNsaW50IGNvbXBsZXhpdHk6IFsyLCAxOF0sIG1heC1zdGF0ZW1lbnRzOiBbMiwgMzNdICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc1N5bWJvbHMoKSB7XG5cdGlmICh0eXBlb2YgU3ltYm9sICE9PSAnZnVuY3Rpb24nIHx8IHR5cGVvZiBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzICE9PSAnZnVuY3Rpb24nKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ3N5bWJvbCcpIHsgcmV0dXJuIHRydWU7IH1cblxuXHQvKiogQHR5cGUge3sgW2sgaW4gc3ltYm9sXT86IHVua25vd24gfX0gKi9cblx0dmFyIG9iaiA9IHt9O1xuXHR2YXIgc3ltID0gU3ltYm9sKCd0ZXN0Jyk7XG5cdHZhciBzeW1PYmogPSBPYmplY3Qoc3ltKTtcblx0aWYgKHR5cGVvZiBzeW0gPT09ICdzdHJpbmcnKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmIChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltKSAhPT0gJ1tvYmplY3QgU3ltYm9sXScpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmIChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltT2JqKSAhPT0gJ1tvYmplY3QgU3ltYm9sXScpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0Ly8gdGVtcCBkaXNhYmxlZCBwZXIgaHR0cHM6Ly9naXRodWIuY29tL2xqaGFyYi9vYmplY3QuYXNzaWduL2lzc3Vlcy8xN1xuXHQvLyBpZiAoc3ltIGluc3RhbmNlb2YgU3ltYm9sKSB7IHJldHVybiBmYWxzZTsgfVxuXHQvLyB0ZW1wIGRpc2FibGVkIHBlciBodHRwczovL2dpdGh1Yi5jb20vV2ViUmVmbGVjdGlvbi9nZXQtb3duLXByb3BlcnR5LXN5bWJvbHMvaXNzdWVzLzRcblx0Ly8gaWYgKCEoc3ltT2JqIGluc3RhbmNlb2YgU3ltYm9sKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHQvLyBpZiAodHlwZW9mIFN5bWJvbC5wcm90b3R5cGUudG9TdHJpbmcgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdC8vIGlmIChTdHJpbmcoc3ltKSAhPT0gU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHN5bSkpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0dmFyIHN5bVZhbCA9IDQyO1xuXHRvYmpbc3ltXSA9IHN5bVZhbDtcblx0Zm9yICh2YXIgXyBpbiBvYmopIHsgcmV0dXJuIGZhbHNlOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLXVucmVhY2hhYmxlLWxvb3Bcblx0aWYgKHR5cGVvZiBPYmplY3Qua2V5cyA9PT0gJ2Z1bmN0aW9uJyAmJiBPYmplY3Qua2V5cyhvYmopLmxlbmd0aCAhPT0gMCkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAodHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzID09PSAnZnVuY3Rpb24nICYmIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKG9iaikubGVuZ3RoICE9PSAwKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHZhciBzeW1zID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhvYmopO1xuXHRpZiAoc3ltcy5sZW5ndGggIT09IDEgfHwgc3ltc1swXSAhPT0gc3ltKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICghT2JqZWN0LnByb3RvdHlwZS5wcm9wZXJ0eUlzRW51bWVyYWJsZS5jYWxsKG9iaiwgc3ltKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAodHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPT09ICdmdW5jdGlvbicpIHtcblx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXh0cmEtcGFyZW5zXG5cdFx0dmFyIGRlc2NyaXB0b3IgPSAvKiogQHR5cGUge1Byb3BlcnR5RGVzY3JpcHRvcn0gKi8gKE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3Iob2JqLCBzeW0pKTtcblx0XHRpZiAoZGVzY3JpcHRvci52YWx1ZSAhPT0gc3ltVmFsIHx8IGRlc2NyaXB0b3IuZW51bWVyYWJsZSAhPT0gdHJ1ZSkgeyByZXR1cm4gZmFsc2U7IH1cblx0fVxuXG5cdHJldHVybiB0cnVlO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBvcmlnU3ltYm9sID0gdHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sO1xudmFyIGhhc1N5bWJvbFNoYW0gPSByZXF1aXJlKCcuL3NoYW1zJyk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc05hdGl2ZVN5bWJvbHMoKSB7XG5cdGlmICh0eXBlb2Ygb3JpZ1N5bWJvbCAhPT0gJ2Z1bmN0aW9uJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKHR5cGVvZiBTeW1ib2wgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2Ygb3JpZ1N5bWJvbCgnZm9vJykgIT09ICdzeW1ib2wnKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbCgnYmFyJykgIT09ICdzeW1ib2wnKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHJldHVybiBoYXNTeW1ib2xTaGFtKCk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyogZXNsaW50IG5vLWludmFsaWQtdGhpczogMSAqL1xuXG52YXIgRVJST1JfTUVTU0FHRSA9ICdGdW5jdGlvbi5wcm90b3R5cGUuYmluZCBjYWxsZWQgb24gaW5jb21wYXRpYmxlICc7XG52YXIgdG9TdHIgPSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyIG1heCA9IE1hdGgubWF4O1xudmFyIGZ1bmNUeXBlID0gJ1tvYmplY3QgRnVuY3Rpb25dJztcblxudmFyIGNvbmNhdHR5ID0gZnVuY3Rpb24gY29uY2F0dHkoYSwgYikge1xuICAgIHZhciBhcnIgPSBbXTtcblxuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYS5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBhcnJbaV0gPSBhW2ldO1xuICAgIH1cbiAgICBmb3IgKHZhciBqID0gMDsgaiA8IGIubGVuZ3RoOyBqICs9IDEpIHtcbiAgICAgICAgYXJyW2ogKyBhLmxlbmd0aF0gPSBiW2pdO1xuICAgIH1cblxuICAgIHJldHVybiBhcnI7XG59O1xuXG52YXIgc2xpY3kgPSBmdW5jdGlvbiBzbGljeShhcnJMaWtlLCBvZmZzZXQpIHtcbiAgICB2YXIgYXJyID0gW107XG4gICAgZm9yICh2YXIgaSA9IG9mZnNldCB8fCAwLCBqID0gMDsgaSA8IGFyckxpa2UubGVuZ3RoOyBpICs9IDEsIGogKz0gMSkge1xuICAgICAgICBhcnJbal0gPSBhcnJMaWtlW2ldO1xuICAgIH1cbiAgICByZXR1cm4gYXJyO1xufTtcblxudmFyIGpvaW55ID0gZnVuY3Rpb24gKGFyciwgam9pbmVyKSB7XG4gICAgdmFyIHN0ciA9ICcnO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXJyLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgIHN0ciArPSBhcnJbaV07XG4gICAgICAgIGlmIChpICsgMSA8IGFyci5sZW5ndGgpIHtcbiAgICAgICAgICAgIHN0ciArPSBqb2luZXI7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHN0cjtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gYmluZCh0aGF0KSB7XG4gICAgdmFyIHRhcmdldCA9IHRoaXM7XG4gICAgaWYgKHR5cGVvZiB0YXJnZXQgIT09ICdmdW5jdGlvbicgfHwgdG9TdHIuYXBwbHkodGFyZ2V0KSAhPT0gZnVuY1R5cGUpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihFUlJPUl9NRVNTQUdFICsgdGFyZ2V0KTtcbiAgICB9XG4gICAgdmFyIGFyZ3MgPSBzbGljeShhcmd1bWVudHMsIDEpO1xuXG4gICAgdmFyIGJvdW5kO1xuICAgIHZhciBiaW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGlmICh0aGlzIGluc3RhbmNlb2YgYm91bmQpIHtcbiAgICAgICAgICAgIHZhciByZXN1bHQgPSB0YXJnZXQuYXBwbHkoXG4gICAgICAgICAgICAgICAgdGhpcyxcbiAgICAgICAgICAgICAgICBjb25jYXR0eShhcmdzLCBhcmd1bWVudHMpXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgaWYgKE9iamVjdChyZXN1bHQpID09PSByZXN1bHQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRhcmdldC5hcHBseShcbiAgICAgICAgICAgIHRoYXQsXG4gICAgICAgICAgICBjb25jYXR0eShhcmdzLCBhcmd1bWVudHMpXG4gICAgICAgICk7XG5cbiAgICB9O1xuXG4gICAgdmFyIGJvdW5kTGVuZ3RoID0gbWF4KDAsIHRhcmdldC5sZW5ndGggLSBhcmdzLmxlbmd0aCk7XG4gICAgdmFyIGJvdW5kQXJncyA9IFtdO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYm91bmRMZW5ndGg7IGkrKykge1xuICAgICAgICBib3VuZEFyZ3NbaV0gPSAnJCcgKyBpO1xuICAgIH1cblxuICAgIGJvdW5kID0gRnVuY3Rpb24oJ2JpbmRlcicsICdyZXR1cm4gZnVuY3Rpb24gKCcgKyBqb2lueShib3VuZEFyZ3MsICcsJykgKyAnKXsgcmV0dXJuIGJpbmRlci5hcHBseSh0aGlzLGFyZ3VtZW50cyk7IH0nKShiaW5kZXIpO1xuXG4gICAgaWYgKHRhcmdldC5wcm90b3R5cGUpIHtcbiAgICAgICAgdmFyIEVtcHR5ID0gZnVuY3Rpb24gRW1wdHkoKSB7fTtcbiAgICAgICAgRW1wdHkucHJvdG90eXBlID0gdGFyZ2V0LnByb3RvdHlwZTtcbiAgICAgICAgYm91bmQucHJvdG90eXBlID0gbmV3IEVtcHR5KCk7XG4gICAgICAgIEVtcHR5LnByb3RvdHlwZSA9IG51bGw7XG4gICAgfVxuXG4gICAgcmV0dXJuIGJvdW5kO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBpbXBsZW1lbnRhdGlvbiA9IHJlcXVpcmUoJy4vaW1wbGVtZW50YXRpb24nKTtcblxubW9kdWxlLmV4cG9ydHMgPSBGdW5jdGlvbi5wcm90b3R5cGUuYmluZCB8fCBpbXBsZW1lbnRhdGlvbjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2Z1bmN0aW9uQ2FsbCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBGdW5jdGlvbi5wcm90b3R5cGUuY2FsbDtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2Z1bmN0aW9uQXBwbHknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gRnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5O1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vcmVmbGVjdEFwcGx5Jyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IHR5cGVvZiBSZWZsZWN0ICE9PSAndW5kZWZpbmVkJyAmJiBSZWZsZWN0ICYmIFJlZmxlY3QuYXBwbHk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcblxudmFyICRhcHBseSA9IHJlcXVpcmUoJy4vZnVuY3Rpb25BcHBseScpO1xudmFyICRjYWxsID0gcmVxdWlyZSgnLi9mdW5jdGlvbkNhbGwnKTtcbnZhciAkcmVmbGVjdEFwcGx5ID0gcmVxdWlyZSgnLi9yZWZsZWN0QXBwbHknKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vYWN0dWFsQXBwbHknKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gJHJlZmxlY3RBcHBseSB8fCBiaW5kLmNhbGwoJGNhbGwsICRhcHBseSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcblxudmFyICRjYWxsID0gcmVxdWlyZSgnLi9mdW5jdGlvbkNhbGwnKTtcbnZhciAkYWN0dWFsQXBwbHkgPSByZXF1aXJlKCcuL2FjdHVhbEFwcGx5Jyk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGNhbGxCaW5kQmFzaWMoYXJncykge1xuXHRpZiAoYXJncy5sZW5ndGggPCAxIHx8IHR5cGVvZiBhcmdzWzBdICE9PSAnZnVuY3Rpb24nKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2EgZnVuY3Rpb24gaXMgcmVxdWlyZWQnKTtcblx0fVxuXHRyZXR1cm4gJGFjdHVhbEFwcGx5KGJpbmQsICRjYWxsLCBhcmdzKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgY2FsbEJpbmQgPSByZXF1aXJlKCdjYWxsLWJpbmQtYXBwbHktaGVscGVycycpO1xudmFyIGdPUEQgPSByZXF1aXJlKCdnb3BkJyk7XG5cbnZhciBoYXNQcm90b0FjY2Vzc29yO1xudHJ5IHtcblx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV4dHJhLXBhcmVucywgbm8tcHJvdG9cblx0aGFzUHJvdG9BY2Nlc3NvciA9IC8qKiBAdHlwZSB7eyBfX3Byb3RvX18/OiB0eXBlb2YgQXJyYXkucHJvdG90eXBlIH19ICovIChbXSkuX19wcm90b19fID09PSBBcnJheS5wcm90b3R5cGU7XG59IGNhdGNoIChlKSB7XG5cdGlmICghZSB8fCB0eXBlb2YgZSAhPT0gJ29iamVjdCcgfHwgISgnY29kZScgaW4gZSkgfHwgZS5jb2RlICE9PSAnRVJSX1BST1RPX0FDQ0VTUycpIHtcblx0XHR0aHJvdyBlO1xuXHR9XG59XG5cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcbnZhciBkZXNjID0gISFoYXNQcm90b0FjY2Vzc29yICYmIGdPUEQgJiYgZ09QRChPYmplY3QucHJvdG90eXBlLCAvKiogQHR5cGUge2tleW9mIHR5cGVvZiBPYmplY3QucHJvdG90eXBlfSAqLyAoJ19fcHJvdG9fXycpKTtcblxudmFyICRPYmplY3QgPSBPYmplY3Q7XG52YXIgJGdldFByb3RvdHlwZU9mID0gJE9iamVjdC5nZXRQcm90b3R5cGVPZjtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vZ2V0Jyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGRlc2MgJiYgdHlwZW9mIGRlc2MuZ2V0ID09PSAnZnVuY3Rpb24nXG5cdD8gY2FsbEJpbmQoW2Rlc2MuZ2V0XSlcblx0OiB0eXBlb2YgJGdldFByb3RvdHlwZU9mID09PSAnZnVuY3Rpb24nXG5cdFx0PyAvKiogQHR5cGUge2ltcG9ydCgnLi9nZXQnKX0gKi8gZnVuY3Rpb24gZ2V0RHVuZGVyKHZhbHVlKSB7XG5cdFx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZXFlcWVxXG5cdFx0XHRyZXR1cm4gJGdldFByb3RvdHlwZU9mKHZhbHVlID09IG51bGwgPyB2YWx1ZSA6ICRPYmplY3QodmFsdWUpKTtcblx0XHR9XG5cdFx0OiBmYWxzZTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBjYWxsID0gRnVuY3Rpb24ucHJvdG90eXBlLmNhbGw7XG52YXIgJGhhc093biA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gYmluZC5jYWxsKGNhbGwsICRoYXNPd24pO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHVuZGVmaW5lZDtcblxudmFyICRPYmplY3QgPSByZXF1aXJlKCdlcy1vYmplY3QtYXRvbXMnKTtcblxudmFyICRFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycycpO1xudmFyICRFdmFsRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvZXZhbCcpO1xudmFyICRSYW5nZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3JhbmdlJyk7XG52YXIgJFJlZmVyZW5jZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3JlZicpO1xudmFyICRTeW50YXhFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy9zeW50YXgnKTtcbnZhciAkVHlwZUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3R5cGUnKTtcbnZhciAkVVJJRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdXJpJyk7XG5cbnZhciBhYnMgPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvYWJzJyk7XG52YXIgZmxvb3IgPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvZmxvb3InKTtcbnZhciBtYXggPSByZXF1aXJlKCdtYXRoLWludHJpbnNpY3MvbWF4Jyk7XG52YXIgbWluID0gcmVxdWlyZSgnbWF0aC1pbnRyaW5zaWNzL21pbicpO1xudmFyIHBvdyA9IHJlcXVpcmUoJ21hdGgtaW50cmluc2ljcy9wb3cnKTtcblxudmFyICRGdW5jdGlvbiA9IEZ1bmN0aW9uO1xuXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgY29uc2lzdGVudC1yZXR1cm5cbnZhciBnZXRFdmFsbGVkQ29uc3RydWN0b3IgPSBmdW5jdGlvbiAoZXhwcmVzc2lvblN5bnRheCkge1xuXHR0cnkge1xuXHRcdHJldHVybiAkRnVuY3Rpb24oJ1widXNlIHN0cmljdFwiOyByZXR1cm4gKCcgKyBleHByZXNzaW9uU3ludGF4ICsgJykuY29uc3RydWN0b3I7JykoKTtcblx0fSBjYXRjaCAoZSkge31cbn07XG5cbnZhciAkZ09QRCA9IHJlcXVpcmUoJ2dvcGQnKTtcbnZhciAkZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCdlcy1kZWZpbmUtcHJvcGVydHknKTtcblxudmFyIHRocm93VHlwZUVycm9yID0gZnVuY3Rpb24gKCkge1xuXHR0aHJvdyBuZXcgJFR5cGVFcnJvcigpO1xufTtcbnZhciBUaHJvd1R5cGVFcnJvciA9ICRnT1BEXG5cdD8gKGZ1bmN0aW9uICgpIHtcblx0XHR0cnkge1xuXHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXVudXNlZC1leHByZXNzaW9ucywgbm8tY2FsbGVyLCBuby1yZXN0cmljdGVkLXByb3BlcnRpZXNcblx0XHRcdGFyZ3VtZW50cy5jYWxsZWU7IC8vIElFIDggZG9lcyBub3QgdGhyb3cgaGVyZVxuXHRcdFx0cmV0dXJuIHRocm93VHlwZUVycm9yO1xuXHRcdH0gY2F0Y2ggKGNhbGxlZVRocm93cykge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Ly8gSUUgOCB0aHJvd3Mgb24gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihhcmd1bWVudHMsICcnKVxuXHRcdFx0XHRyZXR1cm4gJGdPUEQoYXJndW1lbnRzLCAnY2FsbGVlJykuZ2V0O1xuXHRcdFx0fSBjYXRjaCAoZ09QRHRocm93cykge1xuXHRcdFx0XHRyZXR1cm4gdGhyb3dUeXBlRXJyb3I7XG5cdFx0XHR9XG5cdFx0fVxuXHR9KCkpXG5cdDogdGhyb3dUeXBlRXJyb3I7XG5cbnZhciBoYXNTeW1ib2xzID0gcmVxdWlyZSgnaGFzLXN5bWJvbHMnKSgpO1xudmFyIGdldER1bmRlclByb3RvID0gcmVxdWlyZSgnZHVuZGVyLXByb3RvL2dldCcpO1xuXG52YXIgZ2V0UHJvdG8gPSAodHlwZW9mIFJlZmxlY3QgPT09ICdmdW5jdGlvbicgJiYgUmVmbGVjdC5nZXRQcm90b3R5cGVPZilcblx0fHwgJE9iamVjdC5nZXRQcm90b3R5cGVPZlxuXHR8fCBnZXREdW5kZXJQcm90bztcblxudmFyICRhcHBseSA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzL2Z1bmN0aW9uQXBwbHknKTtcbnZhciAkY2FsbCA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzL2Z1bmN0aW9uQ2FsbCcpO1xuXG52YXIgbmVlZHNFdmFsID0ge307XG5cbnZhciBUeXBlZEFycmF5ID0gdHlwZW9mIFVpbnQ4QXJyYXkgPT09ICd1bmRlZmluZWQnIHx8ICFnZXRQcm90byA/IHVuZGVmaW5lZCA6IGdldFByb3RvKFVpbnQ4QXJyYXkpO1xuXG52YXIgSU5UUklOU0lDUyA9IHtcblx0X19wcm90b19fOiBudWxsLFxuXHQnJUFnZ3JlZ2F0ZUVycm9yJSc6IHR5cGVvZiBBZ2dyZWdhdGVFcnJvciA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBBZ2dyZWdhdGVFcnJvcixcblx0JyVBcnJheSUnOiBBcnJheSxcblx0JyVBcnJheUJ1ZmZlciUnOiB0eXBlb2YgQXJyYXlCdWZmZXIgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQXJyYXlCdWZmZXIsXG5cdCclQXJyYXlJdGVyYXRvclByb3RvdHlwZSUnOiBoYXNTeW1ib2xzICYmIGdldFByb3RvID8gZ2V0UHJvdG8oW11bU3ltYm9sLml0ZXJhdG9yXSgpKSA6IHVuZGVmaW5lZCxcblx0JyVBc3luY0Zyb21TeW5jSXRlcmF0b3JQcm90b3R5cGUlJzogdW5kZWZpbmVkLFxuXHQnJUFzeW5jRnVuY3Rpb24lJzogbmVlZHNFdmFsLFxuXHQnJUFzeW5jR2VuZXJhdG9yJSc6IG5lZWRzRXZhbCxcblx0JyVBc3luY0dlbmVyYXRvckZ1bmN0aW9uJSc6IG5lZWRzRXZhbCxcblx0JyVBc3luY0l0ZXJhdG9yUHJvdG90eXBlJSc6IG5lZWRzRXZhbCxcblx0JyVBdG9taWNzJSc6IHR5cGVvZiBBdG9taWNzID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEF0b21pY3MsXG5cdCclQmlnSW50JSc6IHR5cGVvZiBCaWdJbnQgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQmlnSW50LFxuXHQnJUJpZ0ludDY0QXJyYXklJzogdHlwZW9mIEJpZ0ludDY0QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQmlnSW50NjRBcnJheSxcblx0JyVCaWdVaW50NjRBcnJheSUnOiB0eXBlb2YgQmlnVWludDY0QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQmlnVWludDY0QXJyYXksXG5cdCclQm9vbGVhbiUnOiBCb29sZWFuLFxuXHQnJURhdGFWaWV3JSc6IHR5cGVvZiBEYXRhVmlldyA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBEYXRhVmlldyxcblx0JyVEYXRlJSc6IERhdGUsXG5cdCclZGVjb2RlVVJJJSc6IGRlY29kZVVSSSxcblx0JyVkZWNvZGVVUklDb21wb25lbnQlJzogZGVjb2RlVVJJQ29tcG9uZW50LFxuXHQnJWVuY29kZVVSSSUnOiBlbmNvZGVVUkksXG5cdCclZW5jb2RlVVJJQ29tcG9uZW50JSc6IGVuY29kZVVSSUNvbXBvbmVudCxcblx0JyVFcnJvciUnOiAkRXJyb3IsXG5cdCclZXZhbCUnOiBldmFsLCAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLWV2YWxcblx0JyVFdmFsRXJyb3IlJzogJEV2YWxFcnJvcixcblx0JyVGbG9hdDMyQXJyYXklJzogdHlwZW9mIEZsb2F0MzJBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBGbG9hdDMyQXJyYXksXG5cdCclRmxvYXQ2NEFycmF5JSc6IHR5cGVvZiBGbG9hdDY0QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogRmxvYXQ2NEFycmF5LFxuXHQnJUZpbmFsaXphdGlvblJlZ2lzdHJ5JSc6IHR5cGVvZiBGaW5hbGl6YXRpb25SZWdpc3RyeSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBGaW5hbGl6YXRpb25SZWdpc3RyeSxcblx0JyVGdW5jdGlvbiUnOiAkRnVuY3Rpb24sXG5cdCclR2VuZXJhdG9yRnVuY3Rpb24lJzogbmVlZHNFdmFsLFxuXHQnJUludDhBcnJheSUnOiB0eXBlb2YgSW50OEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEludDhBcnJheSxcblx0JyVJbnQxNkFycmF5JSc6IHR5cGVvZiBJbnQxNkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEludDE2QXJyYXksXG5cdCclSW50MzJBcnJheSUnOiB0eXBlb2YgSW50MzJBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBJbnQzMkFycmF5LFxuXHQnJWlzRmluaXRlJSc6IGlzRmluaXRlLFxuXHQnJWlzTmFOJSc6IGlzTmFOLFxuXHQnJUl0ZXJhdG9yUHJvdG90eXBlJSc6IGhhc1N5bWJvbHMgJiYgZ2V0UHJvdG8gPyBnZXRQcm90byhnZXRQcm90byhbXVtTeW1ib2wuaXRlcmF0b3JdKCkpKSA6IHVuZGVmaW5lZCxcblx0JyVKU09OJSc6IHR5cGVvZiBKU09OID09PSAnb2JqZWN0JyA/IEpTT04gOiB1bmRlZmluZWQsXG5cdCclTWFwJSc6IHR5cGVvZiBNYXAgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogTWFwLFxuXHQnJU1hcEl0ZXJhdG9yUHJvdG90eXBlJSc6IHR5cGVvZiBNYXAgPT09ICd1bmRlZmluZWQnIHx8ICFoYXNTeW1ib2xzIHx8ICFnZXRQcm90byA/IHVuZGVmaW5lZCA6IGdldFByb3RvKG5ldyBNYXAoKVtTeW1ib2wuaXRlcmF0b3JdKCkpLFxuXHQnJU1hdGglJzogTWF0aCxcblx0JyVOdW1iZXIlJzogTnVtYmVyLFxuXHQnJU9iamVjdCUnOiAkT2JqZWN0LFxuXHQnJU9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IlJzogJGdPUEQsXG5cdCclcGFyc2VGbG9hdCUnOiBwYXJzZUZsb2F0LFxuXHQnJXBhcnNlSW50JSc6IHBhcnNlSW50LFxuXHQnJVByb21pc2UlJzogdHlwZW9mIFByb21pc2UgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogUHJvbWlzZSxcblx0JyVQcm94eSUnOiB0eXBlb2YgUHJveHkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogUHJveHksXG5cdCclUmFuZ2VFcnJvciUnOiAkUmFuZ2VFcnJvcixcblx0JyVSZWZlcmVuY2VFcnJvciUnOiAkUmVmZXJlbmNlRXJyb3IsXG5cdCclUmVmbGVjdCUnOiB0eXBlb2YgUmVmbGVjdCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBSZWZsZWN0LFxuXHQnJVJlZ0V4cCUnOiBSZWdFeHAsXG5cdCclU2V0JSc6IHR5cGVvZiBTZXQgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogU2V0LFxuXHQnJVNldEl0ZXJhdG9yUHJvdG90eXBlJSc6IHR5cGVvZiBTZXQgPT09ICd1bmRlZmluZWQnIHx8ICFoYXNTeW1ib2xzIHx8ICFnZXRQcm90byA/IHVuZGVmaW5lZCA6IGdldFByb3RvKG5ldyBTZXQoKVtTeW1ib2wuaXRlcmF0b3JdKCkpLFxuXHQnJVNoYXJlZEFycmF5QnVmZmVyJSc6IHR5cGVvZiBTaGFyZWRBcnJheUJ1ZmZlciA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBTaGFyZWRBcnJheUJ1ZmZlcixcblx0JyVTdHJpbmclJzogU3RyaW5nLFxuXHQnJVN0cmluZ0l0ZXJhdG9yUHJvdG90eXBlJSc6IGhhc1N5bWJvbHMgJiYgZ2V0UHJvdG8gPyBnZXRQcm90bygnJ1tTeW1ib2wuaXRlcmF0b3JdKCkpIDogdW5kZWZpbmVkLFxuXHQnJVN5bWJvbCUnOiBoYXNTeW1ib2xzID8gU3ltYm9sIDogdW5kZWZpbmVkLFxuXHQnJVN5bnRheEVycm9yJSc6ICRTeW50YXhFcnJvcixcblx0JyVUaHJvd1R5cGVFcnJvciUnOiBUaHJvd1R5cGVFcnJvcixcblx0JyVUeXBlZEFycmF5JSc6IFR5cGVkQXJyYXksXG5cdCclVHlwZUVycm9yJSc6ICRUeXBlRXJyb3IsXG5cdCclVWludDhBcnJheSUnOiB0eXBlb2YgVWludDhBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50OEFycmF5LFxuXHQnJVVpbnQ4Q2xhbXBlZEFycmF5JSc6IHR5cGVvZiBVaW50OENsYW1wZWRBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50OENsYW1wZWRBcnJheSxcblx0JyVVaW50MTZBcnJheSUnOiB0eXBlb2YgVWludDE2QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogVWludDE2QXJyYXksXG5cdCclVWludDMyQXJyYXklJzogdHlwZW9mIFVpbnQzMkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQzMkFycmF5LFxuXHQnJVVSSUVycm9yJSc6ICRVUklFcnJvcixcblx0JyVXZWFrTWFwJSc6IHR5cGVvZiBXZWFrTWFwID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFdlYWtNYXAsXG5cdCclV2Vha1JlZiUnOiB0eXBlb2YgV2Vha1JlZiA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBXZWFrUmVmLFxuXHQnJVdlYWtTZXQlJzogdHlwZW9mIFdlYWtTZXQgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogV2Vha1NldCxcblxuXHQnJUZ1bmN0aW9uLnByb3RvdHlwZS5jYWxsJSc6ICRjYWxsLFxuXHQnJUZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseSUnOiAkYXBwbHksXG5cdCclT2JqZWN0LmRlZmluZVByb3BlcnR5JSc6ICRkZWZpbmVQcm9wZXJ0eSxcblx0JyVNYXRoLmFicyUnOiBhYnMsXG5cdCclTWF0aC5mbG9vciUnOiBmbG9vcixcblx0JyVNYXRoLm1heCUnOiBtYXgsXG5cdCclTWF0aC5taW4lJzogbWluLFxuXHQnJU1hdGgucG93JSc6IHBvd1xufTtcblxuaWYgKGdldFByb3RvKSB7XG5cdHRyeSB7XG5cdFx0bnVsbC5lcnJvcjsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby11bnVzZWQtZXhwcmVzc2lvbnNcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIGh0dHBzOi8vZ2l0aHViLmNvbS90YzM5L3Byb3Bvc2FsLXNoYWRvd3JlYWxtL3B1bGwvMzg0I2lzc3VlY29tbWVudC0xMzY0MjY0MjI5XG5cdFx0dmFyIGVycm9yUHJvdG8gPSBnZXRQcm90byhnZXRQcm90byhlKSk7XG5cdFx0SU5UUklOU0lDU1snJUVycm9yLnByb3RvdHlwZSUnXSA9IGVycm9yUHJvdG87XG5cdH1cbn1cblxudmFyIGRvRXZhbCA9IGZ1bmN0aW9uIGRvRXZhbChuYW1lKSB7XG5cdHZhciB2YWx1ZTtcblx0aWYgKG5hbWUgPT09ICclQXN5bmNGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2FzeW5jIGZ1bmN0aW9uICgpIHt9Jyk7XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVHZW5lcmF0b3JGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2Z1bmN0aW9uKiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNHZW5lcmF0b3JGdW5jdGlvbiUnKSB7XG5cdFx0dmFsdWUgPSBnZXRFdmFsbGVkQ29uc3RydWN0b3IoJ2FzeW5jIGZ1bmN0aW9uKiAoKSB7fScpO1xuXHR9IGVsc2UgaWYgKG5hbWUgPT09ICclQXN5bmNHZW5lcmF0b3IlJykge1xuXHRcdHZhciBmbiA9IGRvRXZhbCgnJUFzeW5jR2VuZXJhdG9yRnVuY3Rpb24lJyk7XG5cdFx0aWYgKGZuKSB7XG5cdFx0XHR2YWx1ZSA9IGZuLnByb3RvdHlwZTtcblx0XHR9XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVBc3luY0l0ZXJhdG9yUHJvdG90eXBlJScpIHtcblx0XHR2YXIgZ2VuID0gZG9FdmFsKCclQXN5bmNHZW5lcmF0b3IlJyk7XG5cdFx0aWYgKGdlbiAmJiBnZXRQcm90bykge1xuXHRcdFx0dmFsdWUgPSBnZXRQcm90byhnZW4ucHJvdG90eXBlKTtcblx0XHR9XG5cdH1cblxuXHRJTlRSSU5TSUNTW25hbWVdID0gdmFsdWU7XG5cblx0cmV0dXJuIHZhbHVlO1xufTtcblxudmFyIExFR0FDWV9BTElBU0VTID0ge1xuXHRfX3Byb3RvX186IG51bGwsXG5cdCclQXJyYXlCdWZmZXJQcm90b3R5cGUlJzogWydBcnJheUJ1ZmZlcicsICdwcm90b3R5cGUnXSxcblx0JyVBcnJheVByb3RvdHlwZSUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUFycmF5UHJvdG9fZW50cmllcyUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZScsICdlbnRyaWVzJ10sXG5cdCclQXJyYXlQcm90b19mb3JFYWNoJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ2ZvckVhY2gnXSxcblx0JyVBcnJheVByb3RvX2tleXMlJzogWydBcnJheScsICdwcm90b3R5cGUnLCAna2V5cyddLFxuXHQnJUFycmF5UHJvdG9fdmFsdWVzJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ3ZhbHVlcyddLFxuXHQnJUFzeW5jRnVuY3Rpb25Qcm90b3R5cGUlJzogWydBc3luY0Z1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUFzeW5jR2VuZXJhdG9yJSc6IFsnQXN5bmNHZW5lcmF0b3JGdW5jdGlvbicsICdwcm90b3R5cGUnXSxcblx0JyVBc3luY0dlbmVyYXRvclByb3RvdHlwZSUnOiBbJ0FzeW5jR2VuZXJhdG9yRnVuY3Rpb24nLCAncHJvdG90eXBlJywgJ3Byb3RvdHlwZSddLFxuXHQnJUJvb2xlYW5Qcm90b3R5cGUlJzogWydCb29sZWFuJywgJ3Byb3RvdHlwZSddLFxuXHQnJURhdGFWaWV3UHJvdG90eXBlJSc6IFsnRGF0YVZpZXcnLCAncHJvdG90eXBlJ10sXG5cdCclRGF0ZVByb3RvdHlwZSUnOiBbJ0RhdGUnLCAncHJvdG90eXBlJ10sXG5cdCclRXJyb3JQcm90b3R5cGUlJzogWydFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVFdmFsRXJyb3JQcm90b3R5cGUlJzogWydFdmFsRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclRmxvYXQzMkFycmF5UHJvdG90eXBlJSc6IFsnRmxvYXQzMkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUZsb2F0NjRBcnJheVByb3RvdHlwZSUnOiBbJ0Zsb2F0NjRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVGdW5jdGlvblByb3RvdHlwZSUnOiBbJ0Z1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUdlbmVyYXRvciUnOiBbJ0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUdlbmVyYXRvclByb3RvdHlwZSUnOiBbJ0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZScsICdwcm90b3R5cGUnXSxcblx0JyVJbnQ4QXJyYXlQcm90b3R5cGUlJzogWydJbnQ4QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSW50MTZBcnJheVByb3RvdHlwZSUnOiBbJ0ludDE2QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSW50MzJBcnJheVByb3RvdHlwZSUnOiBbJ0ludDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclSlNPTlBhcnNlJSc6IFsnSlNPTicsICdwYXJzZSddLFxuXHQnJUpTT05TdHJpbmdpZnklJzogWydKU09OJywgJ3N0cmluZ2lmeSddLFxuXHQnJU1hcFByb3RvdHlwZSUnOiBbJ01hcCcsICdwcm90b3R5cGUnXSxcblx0JyVOdW1iZXJQcm90b3R5cGUlJzogWydOdW1iZXInLCAncHJvdG90eXBlJ10sXG5cdCclT2JqZWN0UHJvdG90eXBlJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZSddLFxuXHQnJU9ialByb3RvX3RvU3RyaW5nJSc6IFsnT2JqZWN0JywgJ3Byb3RvdHlwZScsICd0b1N0cmluZyddLFxuXHQnJU9ialByb3RvX3ZhbHVlT2YlJzogWydPYmplY3QnLCAncHJvdG90eXBlJywgJ3ZhbHVlT2YnXSxcblx0JyVQcm9taXNlUHJvdG90eXBlJSc6IFsnUHJvbWlzZScsICdwcm90b3R5cGUnXSxcblx0JyVQcm9taXNlUHJvdG9fdGhlbiUnOiBbJ1Byb21pc2UnLCAncHJvdG90eXBlJywgJ3RoZW4nXSxcblx0JyVQcm9taXNlX2FsbCUnOiBbJ1Byb21pc2UnLCAnYWxsJ10sXG5cdCclUHJvbWlzZV9yZWplY3QlJzogWydQcm9taXNlJywgJ3JlamVjdCddLFxuXHQnJVByb21pc2VfcmVzb2x2ZSUnOiBbJ1Byb21pc2UnLCAncmVzb2x2ZSddLFxuXHQnJVJhbmdlRXJyb3JQcm90b3R5cGUlJzogWydSYW5nZUVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVJlZmVyZW5jZUVycm9yUHJvdG90eXBlJSc6IFsnUmVmZXJlbmNlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclUmVnRXhwUHJvdG90eXBlJSc6IFsnUmVnRXhwJywgJ3Byb3RvdHlwZSddLFxuXHQnJVNldFByb3RvdHlwZSUnOiBbJ1NldCcsICdwcm90b3R5cGUnXSxcblx0JyVTaGFyZWRBcnJheUJ1ZmZlclByb3RvdHlwZSUnOiBbJ1NoYXJlZEFycmF5QnVmZmVyJywgJ3Byb3RvdHlwZSddLFxuXHQnJVN0cmluZ1Byb3RvdHlwZSUnOiBbJ1N0cmluZycsICdwcm90b3R5cGUnXSxcblx0JyVTeW1ib2xQcm90b3R5cGUlJzogWydTeW1ib2wnLCAncHJvdG90eXBlJ10sXG5cdCclU3ludGF4RXJyb3JQcm90b3R5cGUlJzogWydTeW50YXhFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVUeXBlZEFycmF5UHJvdG90eXBlJSc6IFsnVHlwZWRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVUeXBlRXJyb3JQcm90b3R5cGUlJzogWydUeXBlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclVWludDhBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQ4QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVWludDhDbGFtcGVkQXJyYXlQcm90b3R5cGUlJzogWydVaW50OENsYW1wZWRBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVVaW50MTZBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQxNkFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVVpbnQzMkFycmF5UHJvdG90eXBlJSc6IFsnVWludDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVVJJRXJyb3JQcm90b3R5cGUlJzogWydVUklFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVXZWFrTWFwUHJvdG90eXBlJSc6IFsnV2Vha01hcCcsICdwcm90b3R5cGUnXSxcblx0JyVXZWFrU2V0UHJvdG90eXBlJSc6IFsnV2Vha1NldCcsICdwcm90b3R5cGUnXVxufTtcblxudmFyIGJpbmQgPSByZXF1aXJlKCdmdW5jdGlvbi1iaW5kJyk7XG52YXIgaGFzT3duID0gcmVxdWlyZSgnaGFzb3duJyk7XG52YXIgJGNvbmNhdCA9IGJpbmQuY2FsbCgkY2FsbCwgQXJyYXkucHJvdG90eXBlLmNvbmNhdCk7XG52YXIgJHNwbGljZUFwcGx5ID0gYmluZC5jYWxsKCRhcHBseSwgQXJyYXkucHJvdG90eXBlLnNwbGljZSk7XG52YXIgJHJlcGxhY2UgPSBiaW5kLmNhbGwoJGNhbGwsIFN0cmluZy5wcm90b3R5cGUucmVwbGFjZSk7XG52YXIgJHN0clNsaWNlID0gYmluZC5jYWxsKCRjYWxsLCBTdHJpbmcucHJvdG90eXBlLnNsaWNlKTtcbnZhciAkZXhlYyA9IGJpbmQuY2FsbCgkY2FsbCwgUmVnRXhwLnByb3RvdHlwZS5leGVjKTtcblxuLyogYWRhcHRlZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sb2Rhc2gvbG9kYXNoL2Jsb2IvNC4xNy4xNS9kaXN0L2xvZGFzaC5qcyNMNjczNS1MNjc0NCAqL1xudmFyIHJlUHJvcE5hbWUgPSAvW14lLltcXF1dK3xcXFsoPzooLT9cXGQrKD86XFwuXFxkKyk/KXwoW1wiJ10pKCg/Oig/IVxcMilbXlxcXFxdfFxcXFwuKSo/KVxcMilcXF18KD89KD86XFwufFxcW1xcXSkoPzpcXC58XFxbXFxdfCUkKSkvZztcbnZhciByZUVzY2FwZUNoYXIgPSAvXFxcXChcXFxcKT8vZzsgLyoqIFVzZWQgdG8gbWF0Y2ggYmFja3NsYXNoZXMgaW4gcHJvcGVydHkgcGF0aHMuICovXG52YXIgc3RyaW5nVG9QYXRoID0gZnVuY3Rpb24gc3RyaW5nVG9QYXRoKHN0cmluZykge1xuXHR2YXIgZmlyc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAwLCAxKTtcblx0dmFyIGxhc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAtMSk7XG5cdGlmIChmaXJzdCA9PT0gJyUnICYmIGxhc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgY2xvc2luZyBgJWAnKTtcblx0fSBlbHNlIGlmIChsYXN0ID09PSAnJScgJiYgZmlyc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgb3BlbmluZyBgJWAnKTtcblx0fVxuXHR2YXIgcmVzdWx0ID0gW107XG5cdCRyZXBsYWNlKHN0cmluZywgcmVQcm9wTmFtZSwgZnVuY3Rpb24gKG1hdGNoLCBudW1iZXIsIHF1b3RlLCBzdWJTdHJpbmcpIHtcblx0XHRyZXN1bHRbcmVzdWx0Lmxlbmd0aF0gPSBxdW90ZSA/ICRyZXBsYWNlKHN1YlN0cmluZywgcmVFc2NhcGVDaGFyLCAnJDEnKSA6IG51bWJlciB8fCBtYXRjaDtcblx0fSk7XG5cdHJldHVybiByZXN1bHQ7XG59O1xuLyogZW5kIGFkYXB0YXRpb24gKi9cblxudmFyIGdldEJhc2VJbnRyaW5zaWMgPSBmdW5jdGlvbiBnZXRCYXNlSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHR2YXIgaW50cmluc2ljTmFtZSA9IG5hbWU7XG5cdHZhciBhbGlhcztcblx0aWYgKGhhc093bihMRUdBQ1lfQUxJQVNFUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHRhbGlhcyA9IExFR0FDWV9BTElBU0VTW2ludHJpbnNpY05hbWVdO1xuXHRcdGludHJpbnNpY05hbWUgPSAnJScgKyBhbGlhc1swXSArICclJztcblx0fVxuXG5cdGlmIChoYXNPd24oSU5UUklOU0lDUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHR2YXIgdmFsdWUgPSBJTlRSSU5TSUNTW2ludHJpbnNpY05hbWVdO1xuXHRcdGlmICh2YWx1ZSA9PT0gbmVlZHNFdmFsKSB7XG5cdFx0XHR2YWx1ZSA9IGRvRXZhbChpbnRyaW5zaWNOYW1lKTtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ3VuZGVmaW5lZCcgJiYgIWFsbG93TWlzc2luZykge1xuXHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyAnICsgbmFtZSArICcgZXhpc3RzLCBidXQgaXMgbm90IGF2YWlsYWJsZS4gUGxlYXNlIGZpbGUgYW4gaXNzdWUhJyk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHtcblx0XHRcdGFsaWFzOiBhbGlhcyxcblx0XHRcdG5hbWU6IGludHJpbnNpY05hbWUsXG5cdFx0XHR2YWx1ZTogdmFsdWVcblx0XHR9O1xuXHR9XG5cblx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignaW50cmluc2ljICcgKyBuYW1lICsgJyBkb2VzIG5vdCBleGlzdCEnKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gR2V0SW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHRpZiAodHlwZW9mIG5hbWUgIT09ICdzdHJpbmcnIHx8IG5hbWUubGVuZ3RoID09PSAwKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyBuYW1lIG11c3QgYmUgYSBub24tZW1wdHkgc3RyaW5nJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiAxICYmIHR5cGVvZiBhbGxvd01pc3NpbmcgIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdcImFsbG93TWlzc2luZ1wiIGFyZ3VtZW50IG11c3QgYmUgYSBib29sZWFuJyk7XG5cdH1cblxuXHRpZiAoJGV4ZWMoL14lP1teJV0qJT8kLywgbmFtZSkgPT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdgJWAgbWF5IG5vdCBiZSBwcmVzZW50IGFueXdoZXJlIGJ1dCBhdCB0aGUgYmVnaW5uaW5nIGFuZCBlbmQgb2YgdGhlIGludHJpbnNpYyBuYW1lJyk7XG5cdH1cblx0dmFyIHBhcnRzID0gc3RyaW5nVG9QYXRoKG5hbWUpO1xuXHR2YXIgaW50cmluc2ljQmFzZU5hbWUgPSBwYXJ0cy5sZW5ndGggPiAwID8gcGFydHNbMF0gOiAnJztcblxuXHR2YXIgaW50cmluc2ljID0gZ2V0QmFzZUludHJpbnNpYygnJScgKyBpbnRyaW5zaWNCYXNlTmFtZSArICclJywgYWxsb3dNaXNzaW5nKTtcblx0dmFyIGludHJpbnNpY1JlYWxOYW1lID0gaW50cmluc2ljLm5hbWU7XG5cdHZhciB2YWx1ZSA9IGludHJpbnNpYy52YWx1ZTtcblx0dmFyIHNraXBGdXJ0aGVyQ2FjaGluZyA9IGZhbHNlO1xuXG5cdHZhciBhbGlhcyA9IGludHJpbnNpYy5hbGlhcztcblx0aWYgKGFsaWFzKSB7XG5cdFx0aW50cmluc2ljQmFzZU5hbWUgPSBhbGlhc1swXTtcblx0XHQkc3BsaWNlQXBwbHkocGFydHMsICRjb25jYXQoWzAsIDFdLCBhbGlhcykpO1xuXHR9XG5cblx0Zm9yICh2YXIgaSA9IDEsIGlzT3duID0gdHJ1ZTsgaSA8IHBhcnRzLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0dmFyIHBhcnQgPSBwYXJ0c1tpXTtcblx0XHR2YXIgZmlyc3QgPSAkc3RyU2xpY2UocGFydCwgMCwgMSk7XG5cdFx0dmFyIGxhc3QgPSAkc3RyU2xpY2UocGFydCwgLTEpO1xuXHRcdGlmIChcblx0XHRcdChcblx0XHRcdFx0KGZpcnN0ID09PSAnXCInIHx8IGZpcnN0ID09PSBcIidcIiB8fCBmaXJzdCA9PT0gJ2AnKVxuXHRcdFx0XHR8fCAobGFzdCA9PT0gJ1wiJyB8fCBsYXN0ID09PSBcIidcIiB8fCBsYXN0ID09PSAnYCcpXG5cdFx0XHQpXG5cdFx0XHQmJiBmaXJzdCAhPT0gbGFzdFxuXHRcdCkge1xuXHRcdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcigncHJvcGVydHkgbmFtZXMgd2l0aCBxdW90ZXMgbXVzdCBoYXZlIG1hdGNoaW5nIHF1b3RlcycpO1xuXHRcdH1cblx0XHRpZiAocGFydCA9PT0gJ2NvbnN0cnVjdG9yJyB8fCAhaXNPd24pIHtcblx0XHRcdHNraXBGdXJ0aGVyQ2FjaGluZyA9IHRydWU7XG5cdFx0fVxuXG5cdFx0aW50cmluc2ljQmFzZU5hbWUgKz0gJy4nICsgcGFydDtcblx0XHRpbnRyaW5zaWNSZWFsTmFtZSA9ICclJyArIGludHJpbnNpY0Jhc2VOYW1lICsgJyUnO1xuXG5cdFx0aWYgKGhhc093bihJTlRSSU5TSUNTLCBpbnRyaW5zaWNSZWFsTmFtZSkpIHtcblx0XHRcdHZhbHVlID0gSU5UUklOU0lDU1tpbnRyaW5zaWNSZWFsTmFtZV07XG5cdFx0fSBlbHNlIGlmICh2YWx1ZSAhPSBudWxsKSB7XG5cdFx0XHRpZiAoIShwYXJ0IGluIHZhbHVlKSkge1xuXHRcdFx0XHRpZiAoIWFsbG93TWlzc2luZykge1xuXHRcdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdiYXNlIGludHJpbnNpYyBmb3IgJyArIG5hbWUgKyAnIGV4aXN0cywgYnV0IHRoZSBwcm9wZXJ0eSBpcyBub3QgYXZhaWxhYmxlLicpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiB2b2lkIHVuZGVmaW5lZDtcblx0XHRcdH1cblx0XHRcdGlmICgkZ09QRCAmJiAoaSArIDEpID49IHBhcnRzLmxlbmd0aCkge1xuXHRcdFx0XHR2YXIgZGVzYyA9ICRnT1BEKHZhbHVlLCBwYXJ0KTtcblx0XHRcdFx0aXNPd24gPSAhIWRlc2M7XG5cblx0XHRcdFx0Ly8gQnkgY29udmVudGlvbiwgd2hlbiBhIGRhdGEgcHJvcGVydHkgaXMgY29udmVydGVkIHRvIGFuIGFjY2Vzc29yXG5cdFx0XHRcdC8vIHByb3BlcnR5IHRvIGVtdWxhdGUgYSBkYXRhIHByb3BlcnR5IHRoYXQgZG9lcyBub3Qgc3VmZmVyIGZyb21cblx0XHRcdFx0Ly8gdGhlIG92ZXJyaWRlIG1pc3Rha2UsIHRoYXQgYWNjZXNzb3IncyBnZXR0ZXIgaXMgbWFya2VkIHdpdGhcblx0XHRcdFx0Ly8gYW4gYG9yaWdpbmFsVmFsdWVgIHByb3BlcnR5LiBIZXJlLCB3aGVuIHdlIGRldGVjdCB0aGlzLCB3ZVxuXHRcdFx0XHQvLyB1cGhvbGQgdGhlIGlsbHVzaW9uIGJ5IHByZXRlbmRpbmcgdG8gc2VlIHRoYXQgb3JpZ2luYWwgZGF0YVxuXHRcdFx0XHQvLyBwcm9wZXJ0eSwgaS5lLiwgcmV0dXJuaW5nIHRoZSB2YWx1ZSByYXRoZXIgdGhhbiB0aGUgZ2V0dGVyXG5cdFx0XHRcdC8vIGl0c2VsZi5cblx0XHRcdFx0aWYgKGlzT3duICYmICdnZXQnIGluIGRlc2MgJiYgISgnb3JpZ2luYWxWYWx1ZScgaW4gZGVzYy5nZXQpKSB7XG5cdFx0XHRcdFx0dmFsdWUgPSBkZXNjLmdldDtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR2YWx1ZSA9IHZhbHVlW3BhcnRdO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpc093biA9IGhhc093bih2YWx1ZSwgcGFydCk7XG5cdFx0XHRcdHZhbHVlID0gdmFsdWVbcGFydF07XG5cdFx0XHR9XG5cblx0XHRcdGlmIChpc093biAmJiAhc2tpcEZ1cnRoZXJDYWNoaW5nKSB7XG5cdFx0XHRcdElOVFJJTlNJQ1NbaW50cmluc2ljUmVhbE5hbWVdID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB2YWx1ZTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xuXG52YXIgY2FsbEJpbmRCYXNpYyA9IHJlcXVpcmUoJ2NhbGwtYmluZC1hcHBseS1oZWxwZXJzJyk7XG5cbi8qKiBAdHlwZSB7KHRoaXNBcmc6IHN0cmluZywgc2VhcmNoU3RyaW5nOiBzdHJpbmcsIHBvc2l0aW9uPzogbnVtYmVyKSA9PiBudW1iZXJ9ICovXG52YXIgJGluZGV4T2YgPSBjYWxsQmluZEJhc2ljKFtHZXRJbnRyaW5zaWMoJyVTdHJpbmcucHJvdG90eXBlLmluZGV4T2YlJyldKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gY2FsbEJvdW5kSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXh0cmEtcGFyZW5zXG5cdHZhciBpbnRyaW5zaWMgPSAvKiogQHR5cGUge1BhcmFtZXRlcnM8dHlwZW9mIGNhbGxCaW5kQmFzaWM+WzBdWzBdfSAqLyAoR2V0SW50cmluc2ljKG5hbWUsICEhYWxsb3dNaXNzaW5nKSk7XG5cdGlmICh0eXBlb2YgaW50cmluc2ljID09PSAnZnVuY3Rpb24nICYmICRpbmRleE9mKG5hbWUsICcucHJvdG90eXBlLicpID4gLTEpIHtcblx0XHRyZXR1cm4gY2FsbEJpbmRCYXNpYyhbaW50cmluc2ljXSk7XG5cdH1cblx0cmV0dXJuIGludHJpbnNpYztcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xudmFyIGNhbGxCb3VuZCA9IHJlcXVpcmUoJ2NhbGwtYm91bmQnKTtcbnZhciBpbnNwZWN0ID0gcmVxdWlyZSgnb2JqZWN0LWluc3BlY3QnKTtcblxudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xudmFyICRNYXAgPSBHZXRJbnRyaW5zaWMoJyVNYXAlJywgdHJ1ZSk7XG5cbi8qKiBAdHlwZSB7PEssIFY+KHRoaXNBcmc6IE1hcDxLLCBWPiwga2V5OiBLKSA9PiBWfSAqL1xudmFyICRtYXBHZXQgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuZ2V0JywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLLCBWPih0aGlzQXJnOiBNYXA8SywgVj4sIGtleTogSywgdmFsdWU6IFYpID0+IHZvaWR9ICovXG52YXIgJG1hcFNldCA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5zZXQnLCB0cnVlKTtcbi8qKiBAdHlwZSB7PEssIFY+KHRoaXNBcmc6IE1hcDxLLCBWPiwga2V5OiBLKSA9PiBib29sZWFufSAqL1xudmFyICRtYXBIYXMgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuaGFzJywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLLCBWPih0aGlzQXJnOiBNYXA8SywgVj4sIGtleTogSykgPT4gYm9vbGVhbn0gKi9cbnZhciAkbWFwRGVsZXRlID0gY2FsbEJvdW5kKCdNYXAucHJvdG90eXBlLmRlbGV0ZScsIHRydWUpO1xuLyoqIEB0eXBlIHs8SywgVj4odGhpc0FyZzogTWFwPEssIFY+KSA9PiBudW1iZXJ9ICovXG52YXIgJG1hcFNpemUgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuc2l6ZScsIHRydWUpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSAhISRNYXAgJiYgLyoqIEB0eXBlIHtFeGNsdWRlPGltcG9ydCgnLicpLCBmYWxzZT59ICovIGZ1bmN0aW9uIGdldFNpZGVDaGFubmVsTWFwKCkge1xuXHQvKiogQHR5cGVkZWYge1JldHVyblR5cGU8dHlwZW9mIGdldFNpZGVDaGFubmVsTWFwPn0gQ2hhbm5lbCAqL1xuXHQvKiogQHR5cGVkZWYge1BhcmFtZXRlcnM8Q2hhbm5lbFsnZ2V0J10+WzBdfSBLICovXG5cdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydzZXQnXT5bMV19IFYgKi9cblxuXHQvKiogQHR5cGUge01hcDxLLCBWPiB8IHVuZGVmaW5lZH0gKi8gdmFyICRtO1xuXG5cdC8qKiBAdHlwZSB7Q2hhbm5lbH0gKi9cblx0dmFyIGNoYW5uZWwgPSB7XG5cdFx0YXNzZXJ0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRpZiAoIWNoYW5uZWwuaGFzKGtleSkpIHtcblx0XHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ1NpZGUgY2hhbm5lbCBkb2VzIG5vdCBjb250YWluICcgKyBpbnNwZWN0KGtleSkpO1xuXHRcdFx0fVxuXHRcdH0sXG5cdFx0J2RlbGV0ZSc6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHR2YXIgcmVzdWx0ID0gJG1hcERlbGV0ZSgkbSwga2V5KTtcblx0XHRcdFx0aWYgKCRtYXBTaXplKCRtKSA9PT0gMCkge1xuXHRcdFx0XHRcdCRtID0gdm9pZCB1bmRlZmluZWQ7XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9LFxuXHRcdGdldDogZnVuY3Rpb24gKGtleSkgeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIGNvbnNpc3RlbnQtcmV0dXJuXG5cdFx0XHRpZiAoJG0pIHtcblx0XHRcdFx0cmV0dXJuICRtYXBHZXQoJG0sIGtleSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHRoYXM6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRyZXR1cm4gJG1hcEhhcygkbSwga2V5KTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdGlmICghJG0pIHtcblx0XHRcdFx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUUyBjYW4ndCBoYW5kbGUgbmFycm93aW5nIGEgdmFyaWFibGUgaW5zaWRlIGEgY2xvc3VyZVxuXHRcdFx0XHQkbSA9IG5ldyAkTWFwKCk7XG5cdFx0XHR9XG5cdFx0XHQkbWFwU2V0KCRtLCBrZXksIHZhbHVlKTtcblx0XHR9XG5cdH07XG5cblx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUT0RPOiBmaWd1cmUgb3V0IHdoeSBUUyBpcyBlcnJvcmluZyBoZXJlXG5cdHJldHVybiBjaGFubmVsO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG52YXIgY2FsbEJvdW5kID0gcmVxdWlyZSgnY2FsbC1ib3VuZCcpO1xudmFyIGluc3BlY3QgPSByZXF1aXJlKCdvYmplY3QtaW5zcGVjdCcpO1xudmFyIGdldFNpZGVDaGFubmVsTWFwID0gcmVxdWlyZSgnc2lkZS1jaGFubmVsLW1hcCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJFdlYWtNYXAgPSBHZXRJbnRyaW5zaWMoJyVXZWFrTWFwJScsIHRydWUpO1xuXG4vKiogQHR5cGUgezxLIGV4dGVuZHMgb2JqZWN0LCBWPih0aGlzQXJnOiBXZWFrTWFwPEssIFY+LCBrZXk6IEspID0+IFZ9ICovXG52YXIgJHdlYWtNYXBHZXQgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLmdldCcsIHRydWUpO1xuLyoqIEB0eXBlIHs8SyBleHRlbmRzIG9iamVjdCwgVj4odGhpc0FyZzogV2Vha01hcDxLLCBWPiwga2V5OiBLLCB2YWx1ZTogVikgPT4gdm9pZH0gKi9cbnZhciAkd2Vha01hcFNldCA9IGNhbGxCb3VuZCgnV2Vha01hcC5wcm90b3R5cGUuc2V0JywgdHJ1ZSk7XG4vKiogQHR5cGUgezxLIGV4dGVuZHMgb2JqZWN0LCBWPih0aGlzQXJnOiBXZWFrTWFwPEssIFY+LCBrZXk6IEspID0+IGJvb2xlYW59ICovXG52YXIgJHdlYWtNYXBIYXMgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLmhhcycsIHRydWUpO1xuLyoqIEB0eXBlIHs8SyBleHRlbmRzIG9iamVjdCwgVj4odGhpc0FyZzogV2Vha01hcDxLLCBWPiwga2V5OiBLKSA9PiBib29sZWFufSAqL1xudmFyICR3ZWFrTWFwRGVsZXRlID0gY2FsbEJvdW5kKCdXZWFrTWFwLnByb3RvdHlwZS5kZWxldGUnLCB0cnVlKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gJFdlYWtNYXBcblx0PyAvKiogQHR5cGUge0V4Y2x1ZGU8aW1wb3J0KCcuJyksIGZhbHNlPn0gKi8gZnVuY3Rpb24gZ2V0U2lkZUNoYW5uZWxXZWFrTWFwKCkge1xuXHRcdC8qKiBAdHlwZWRlZiB7UmV0dXJuVHlwZTx0eXBlb2YgZ2V0U2lkZUNoYW5uZWxXZWFrTWFwPn0gQ2hhbm5lbCAqL1xuXHRcdC8qKiBAdHlwZWRlZiB7UGFyYW1ldGVyczxDaGFubmVsWydnZXQnXT5bMF19IEsgKi9cblx0XHQvKiogQHR5cGVkZWYge1BhcmFtZXRlcnM8Q2hhbm5lbFsnc2V0J10+WzFdfSBWICovXG5cblx0XHQvKiogQHR5cGUge1dlYWtNYXA8SyAmIG9iamVjdCwgVj4gfCB1bmRlZmluZWR9ICovIHZhciAkd207XG5cdFx0LyoqIEB0eXBlIHtDaGFubmVsIHwgdW5kZWZpbmVkfSAqLyB2YXIgJG07XG5cblx0XHQvKiogQHR5cGUge0NoYW5uZWx9ICovXG5cdFx0dmFyIGNoYW5uZWwgPSB7XG5cdFx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdFx0aWYgKCFjaGFubmVsLmhhcyhrZXkpKSB7XG5cdFx0XHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ1NpZGUgY2hhbm5lbCBkb2VzIG5vdCBjb250YWluICcgKyBpbnNwZWN0KGtleSkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0J2RlbGV0ZSc6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0XHRpZiAoJHdtKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJHdlYWtNYXBEZWxldGUoJHdtLCBrZXkpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIGlmIChnZXRTaWRlQ2hhbm5lbE1hcCkge1xuXHRcdFx0XHRcdGlmICgkbSkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICRtWydkZWxldGUnXShrZXkpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHR9LFxuXHRcdFx0Z2V0OiBmdW5jdGlvbiAoa2V5KSB7XG5cdFx0XHRcdGlmICgkV2Vha01hcCAmJiBrZXkgJiYgKHR5cGVvZiBrZXkgPT09ICdvYmplY3QnIHx8IHR5cGVvZiBrZXkgPT09ICdmdW5jdGlvbicpKSB7XG5cdFx0XHRcdFx0aWYgKCR3bSkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICR3ZWFrTWFwR2V0KCR3bSwga2V5KTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuICRtICYmICRtLmdldChrZXkpO1xuXHRcdFx0fSxcblx0XHRcdGhhczogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0XHRpZiAoJFdlYWtNYXAgJiYga2V5ICYmICh0eXBlb2Yga2V5ID09PSAnb2JqZWN0JyB8fCB0eXBlb2Yga2V5ID09PSAnZnVuY3Rpb24nKSkge1xuXHRcdFx0XHRcdGlmICgkd20pIHtcblx0XHRcdFx0XHRcdHJldHVybiAkd2Vha01hcEhhcygkd20sIGtleSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAhISRtICYmICRtLmhhcyhrZXkpO1xuXHRcdFx0fSxcblx0XHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0XHRpZiAoISR3bSkge1xuXHRcdFx0XHRcdFx0JHdtID0gbmV3ICRXZWFrTWFwKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdCR3ZWFrTWFwU2V0KCR3bSwga2V5LCB2YWx1ZSk7XG5cdFx0XHRcdH0gZWxzZSBpZiAoZ2V0U2lkZUNoYW5uZWxNYXApIHtcblx0XHRcdFx0XHRpZiAoISRtKSB7XG5cdFx0XHRcdFx0XHQkbSA9IGdldFNpZGVDaGFubmVsTWFwKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0XHRcdFx0XHQvKiogQHR5cGUge05vbk51bGxhYmxlPHR5cGVvZiAkbT59ICovICgkbSkuc2V0KGtleSwgdmFsdWUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fTtcblxuXHRcdC8vIEB0cy1leHBlY3QtZXJyb3IgVE9ETzogZmlndXJlIG91dCB3aHkgdGhpcyBpcyBlcnJvcmluZ1xuXHRcdHJldHVybiBjaGFubmVsO1xuXHR9XG5cdDogZ2V0U2lkZUNoYW5uZWxNYXA7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgaW5zcGVjdCA9IHJlcXVpcmUoJ29iamVjdC1pbnNwZWN0Jyk7XG52YXIgZ2V0U2lkZUNoYW5uZWxMaXN0ID0gcmVxdWlyZSgnc2lkZS1jaGFubmVsLWxpc3QnKTtcbnZhciBnZXRTaWRlQ2hhbm5lbE1hcCA9IHJlcXVpcmUoJ3NpZGUtY2hhbm5lbC1tYXAnKTtcbnZhciBnZXRTaWRlQ2hhbm5lbFdlYWtNYXAgPSByZXF1aXJlKCdzaWRlLWNoYW5uZWwtd2Vha21hcCcpO1xuXG52YXIgbWFrZUNoYW5uZWwgPSBnZXRTaWRlQ2hhbm5lbFdlYWtNYXAgfHwgZ2V0U2lkZUNoYW5uZWxNYXAgfHwgZ2V0U2lkZUNoYW5uZWxMaXN0O1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBnZXRTaWRlQ2hhbm5lbCgpIHtcblx0LyoqIEB0eXBlZGVmIHtSZXR1cm5UeXBlPHR5cGVvZiBnZXRTaWRlQ2hhbm5lbD59IENoYW5uZWwgKi9cblxuXHQvKiogQHR5cGUge0NoYW5uZWwgfCB1bmRlZmluZWR9ICovIHZhciAkY2hhbm5lbERhdGE7XG5cblx0LyoqIEB0eXBlIHtDaGFubmVsfSAqL1xuXHR2YXIgY2hhbm5lbCA9IHtcblx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICghY2hhbm5lbC5oYXMoa2V5KSkge1xuXHRcdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignU2lkZSBjaGFubmVsIGRvZXMgbm90IGNvbnRhaW4gJyArIGluc3BlY3Qoa2V5KSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHQnZGVsZXRlJzogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuICEhJGNoYW5uZWxEYXRhICYmICRjaGFubmVsRGF0YVsnZGVsZXRlJ10oa2V5KTtcblx0XHR9LFxuXHRcdGdldDogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0cmV0dXJuICRjaGFubmVsRGF0YSAmJiAkY2hhbm5lbERhdGEuZ2V0KGtleSk7XG5cdFx0fSxcblx0XHRoYXM6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdHJldHVybiAhISRjaGFubmVsRGF0YSAmJiAkY2hhbm5lbERhdGEuaGFzKGtleSk7XG5cdFx0fSxcblx0XHRzZXQ6IGZ1bmN0aW9uIChrZXksIHZhbHVlKSB7XG5cdFx0XHRpZiAoISRjaGFubmVsRGF0YSkge1xuXHRcdFx0XHQkY2hhbm5lbERhdGEgPSBtYWtlQ2hhbm5lbCgpO1xuXHRcdFx0fVxuXG5cdFx0XHQkY2hhbm5lbERhdGEuc2V0KGtleSwgdmFsdWUpO1xuXHRcdH1cblx0fTtcblx0Ly8gQHRzLWV4cGVjdC1lcnJvciBUT0RPOiBmaWd1cmUgb3V0IHdoeSB0aGlzIGlzIGVycm9yaW5nXG5cdHJldHVybiBjaGFubmVsO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciByZXBsYWNlID0gU3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlO1xudmFyIHBlcmNlbnRUd2VudGllcyA9IC8lMjAvZztcblxudmFyIEZvcm1hdCA9IHtcbiAgICBSRkMxNzM4OiAnUkZDMTczOCcsXG4gICAgUkZDMzk4NjogJ1JGQzM5ODYnXG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICAnZGVmYXVsdCc6IEZvcm1hdC5SRkMzOTg2LFxuICAgIGZvcm1hdHRlcnM6IHtcbiAgICAgICAgUkZDMTczODogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICByZXR1cm4gcmVwbGFjZS5jYWxsKHZhbHVlLCBwZXJjZW50VHdlbnRpZXMsICcrJyk7XG4gICAgICAgIH0sXG4gICAgICAgIFJGQzM5ODY6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgcmV0dXJuIFN0cmluZyh2YWx1ZSk7XG4gICAgICAgIH1cbiAgICB9LFxuICAgIFJGQzE3Mzg6IEZvcm1hdC5SRkMxNzM4LFxuICAgIFJGQzM5ODY6IEZvcm1hdC5SRkMzOTg2XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGZvcm1hdHMgPSByZXF1aXJlKCcuL2Zvcm1hdHMnKTtcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgaXNBcnJheSA9IEFycmF5LmlzQXJyYXk7XG5cbnZhciBoZXhUYWJsZSA9IChmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGFycmF5ID0gW107XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCAyNTY7ICsraSkge1xuICAgICAgICBhcnJheS5wdXNoKCclJyArICgoaSA8IDE2ID8gJzAnIDogJycpICsgaS50b1N0cmluZygxNikpLnRvVXBwZXJDYXNlKCkpO1xuICAgIH1cblxuICAgIHJldHVybiBhcnJheTtcbn0oKSk7XG5cbnZhciBjb21wYWN0UXVldWUgPSBmdW5jdGlvbiBjb21wYWN0UXVldWUocXVldWUpIHtcbiAgICB3aGlsZSAocXVldWUubGVuZ3RoID4gMSkge1xuICAgICAgICB2YXIgaXRlbSA9IHF1ZXVlLnBvcCgpO1xuICAgICAgICB2YXIgb2JqID0gaXRlbS5vYmpbaXRlbS5wcm9wXTtcblxuICAgICAgICBpZiAoaXNBcnJheShvYmopKSB7XG4gICAgICAgICAgICB2YXIgY29tcGFjdGVkID0gW107XG5cbiAgICAgICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgb2JqLmxlbmd0aDsgKytqKSB7XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBvYmpbal0gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbXBhY3RlZC5wdXNoKG9ialtqXSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpdGVtLm9ialtpdGVtLnByb3BdID0gY29tcGFjdGVkO1xuICAgICAgICB9XG4gICAgfVxufTtcblxudmFyIGFycmF5VG9PYmplY3QgPSBmdW5jdGlvbiBhcnJheVRvT2JqZWN0KHNvdXJjZSwgb3B0aW9ucykge1xuICAgIHZhciBvYmogPSBvcHRpb25zICYmIG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc291cmNlLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIGlmICh0eXBlb2Ygc291cmNlW2ldICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgb2JqW2ldID0gc291cmNlW2ldO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIG9iajtcbn07XG5cbnZhciBtZXJnZSA9IGZ1bmN0aW9uIG1lcmdlKHRhcmdldCwgc291cmNlLCBvcHRpb25zKSB7XG4gICAgLyogZXNsaW50IG5vLXBhcmFtLXJlYXNzaWduOiAwICovXG4gICAgaWYgKCFzb3VyY2UpIHtcbiAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIHNvdXJjZSAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgaWYgKGlzQXJyYXkodGFyZ2V0KSkge1xuICAgICAgICAgICAgdGFyZ2V0LnB1c2goc291cmNlKTtcbiAgICAgICAgfSBlbHNlIGlmICh0YXJnZXQgJiYgdHlwZW9mIHRhcmdldCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgIGlmICgob3B0aW9ucyAmJiAob3B0aW9ucy5wbGFpbk9iamVjdHMgfHwgb3B0aW9ucy5hbGxvd1Byb3RvdHlwZXMpKSB8fCAhaGFzLmNhbGwoT2JqZWN0LnByb3RvdHlwZSwgc291cmNlKSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFtzb3VyY2VdID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBbdGFyZ2V0LCBzb3VyY2VdO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG5cbiAgICBpZiAoIXRhcmdldCB8fCB0eXBlb2YgdGFyZ2V0ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gW3RhcmdldF0uY29uY2F0KHNvdXJjZSk7XG4gICAgfVxuXG4gICAgdmFyIG1lcmdlVGFyZ2V0ID0gdGFyZ2V0O1xuICAgIGlmIChpc0FycmF5KHRhcmdldCkgJiYgIWlzQXJyYXkoc291cmNlKSkge1xuICAgICAgICBtZXJnZVRhcmdldCA9IGFycmF5VG9PYmplY3QodGFyZ2V0LCBvcHRpb25zKTtcbiAgICB9XG5cbiAgICBpZiAoaXNBcnJheSh0YXJnZXQpICYmIGlzQXJyYXkoc291cmNlKSkge1xuICAgICAgICBzb3VyY2UuZm9yRWFjaChmdW5jdGlvbiAoaXRlbSwgaSkge1xuICAgICAgICAgICAgaWYgKGhhcy5jYWxsKHRhcmdldCwgaSkpIHtcbiAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0SXRlbSA9IHRhcmdldFtpXTtcbiAgICAgICAgICAgICAgICBpZiAodGFyZ2V0SXRlbSAmJiB0eXBlb2YgdGFyZ2V0SXRlbSA9PT0gJ29iamVjdCcgJiYgaXRlbSAmJiB0eXBlb2YgaXRlbSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0W2ldID0gbWVyZ2UodGFyZ2V0SXRlbSwgaXRlbSwgb3B0aW9ucyk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0LnB1c2goaXRlbSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRbaV0gPSBpdGVtO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRhcmdldDtcbiAgICB9XG5cbiAgICByZXR1cm4gT2JqZWN0LmtleXMoc291cmNlKS5yZWR1Y2UoZnVuY3Rpb24gKGFjYywga2V5KSB7XG4gICAgICAgIHZhciB2YWx1ZSA9IHNvdXJjZVtrZXldO1xuXG4gICAgICAgIGlmIChoYXMuY2FsbChhY2MsIGtleSkpIHtcbiAgICAgICAgICAgIGFjY1trZXldID0gbWVyZ2UoYWNjW2tleV0sIHZhbHVlLCBvcHRpb25zKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGFjY1trZXldID0gdmFsdWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICB9LCBtZXJnZVRhcmdldCk7XG59O1xuXG52YXIgYXNzaWduID0gZnVuY3Rpb24gYXNzaWduU2luZ2xlU291cmNlKHRhcmdldCwgc291cmNlKSB7XG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKHNvdXJjZSkucmVkdWNlKGZ1bmN0aW9uIChhY2MsIGtleSkge1xuICAgICAgICBhY2Nba2V5XSA9IHNvdXJjZVtrZXldO1xuICAgICAgICByZXR1cm4gYWNjO1xuICAgIH0sIHRhcmdldCk7XG59O1xuXG52YXIgZGVjb2RlID0gZnVuY3Rpb24gKHN0ciwgZGVjb2RlciwgY2hhcnNldCkge1xuICAgIHZhciBzdHJXaXRob3V0UGx1cyA9IHN0ci5yZXBsYWNlKC9cXCsvZywgJyAnKTtcbiAgICBpZiAoY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIC8vIHVuZXNjYXBlIG5ldmVyIHRocm93cywgbm8gdHJ5Li4uY2F0Y2ggbmVlZGVkOlxuICAgICAgICByZXR1cm4gc3RyV2l0aG91dFBsdXMucmVwbGFjZSgvJVswLTlhLWZdezJ9L2dpLCB1bmVzY2FwZSk7XG4gICAgfVxuICAgIC8vIHV0Zi04XG4gICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGRlY29kZVVSSUNvbXBvbmVudChzdHJXaXRob3V0UGx1cyk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICByZXR1cm4gc3RyV2l0aG91dFBsdXM7XG4gICAgfVxufTtcblxudmFyIGVuY29kZSA9IGZ1bmN0aW9uIGVuY29kZShzdHIsIGRlZmF1bHRFbmNvZGVyLCBjaGFyc2V0LCBraW5kLCBmb3JtYXQpIHtcbiAgICAvLyBUaGlzIGNvZGUgd2FzIG9yaWdpbmFsbHkgd3JpdHRlbiBieSBCcmlhbiBXaGl0ZSAobXNjZGV4KSBmb3IgdGhlIGlvLmpzIGNvcmUgcXVlcnlzdHJpbmcgbGlicmFyeS5cbiAgICAvLyBJdCBoYXMgYmVlbiBhZGFwdGVkIGhlcmUgZm9yIHN0cmljdGVyIGFkaGVyZW5jZSB0byBSRkMgMzk4NlxuICAgIGlmIChzdHIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHJldHVybiBzdHI7XG4gICAgfVxuXG4gICAgdmFyIHN0cmluZyA9IHN0cjtcbiAgICBpZiAodHlwZW9mIHN0ciA9PT0gJ3N5bWJvbCcpIHtcbiAgICAgICAgc3RyaW5nID0gU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHN0cik7XG4gICAgfSBlbHNlIGlmICh0eXBlb2Ygc3RyICE9PSAnc3RyaW5nJykge1xuICAgICAgICBzdHJpbmcgPSBTdHJpbmcoc3RyKTtcbiAgICB9XG5cbiAgICBpZiAoY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIHJldHVybiBlc2NhcGUoc3RyaW5nKS5yZXBsYWNlKC8ldVswLTlhLWZdezR9L2dpLCBmdW5jdGlvbiAoJDApIHtcbiAgICAgICAgICAgIHJldHVybiAnJTI2JTIzJyArIHBhcnNlSW50KCQwLnNsaWNlKDIpLCAxNikgKyAnJTNCJztcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdmFyIG91dCA9ICcnO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc3RyaW5nLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBjID0gc3RyaW5nLmNoYXJDb2RlQXQoaSk7XG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgYyA9PT0gMHgyRCAvLyAtXG4gICAgICAgICAgICB8fCBjID09PSAweDJFIC8vIC5cbiAgICAgICAgICAgIHx8IGMgPT09IDB4NUYgLy8gX1xuICAgICAgICAgICAgfHwgYyA9PT0gMHg3RSAvLyB+XG4gICAgICAgICAgICB8fCAoYyA+PSAweDMwICYmIGMgPD0gMHgzOSkgLy8gMC05XG4gICAgICAgICAgICB8fCAoYyA+PSAweDQxICYmIGMgPD0gMHg1QSkgLy8gYS16XG4gICAgICAgICAgICB8fCAoYyA+PSAweDYxICYmIGMgPD0gMHg3QSkgLy8gQS1aXG4gICAgICAgICAgICB8fCAoZm9ybWF0ID09PSBmb3JtYXRzLlJGQzE3MzggJiYgKGMgPT09IDB4MjggfHwgYyA9PT0gMHgyOSkpIC8vICggKVxuICAgICAgICApIHtcbiAgICAgICAgICAgIG91dCArPSBzdHJpbmcuY2hhckF0KGkpO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYyA8IDB4ODApIHtcbiAgICAgICAgICAgIG91dCA9IG91dCArIGhleFRhYmxlW2NdO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYyA8IDB4ODAwKSB7XG4gICAgICAgICAgICBvdXQgPSBvdXQgKyAoaGV4VGFibGVbMHhDMCB8IChjID4+IDYpXSArIGhleFRhYmxlWzB4ODAgfCAoYyAmIDB4M0YpXSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjIDwgMHhEODAwIHx8IGMgPj0gMHhFMDAwKSB7XG4gICAgICAgICAgICBvdXQgPSBvdXQgKyAoaGV4VGFibGVbMHhFMCB8IChjID4+IDEyKV0gKyBoZXhUYWJsZVsweDgwIHwgKChjID4+IDYpICYgMHgzRildICsgaGV4VGFibGVbMHg4MCB8IChjICYgMHgzRildKTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaSArPSAxO1xuICAgICAgICBjID0gMHgxMDAwMCArICgoKGMgJiAweDNGRikgPDwgMTApIHwgKHN0cmluZy5jaGFyQ29kZUF0KGkpICYgMHgzRkYpKTtcbiAgICAgICAgLyogZXNsaW50IG9wZXJhdG9yLWxpbmVicmVhazogWzIsIFwiYmVmb3JlXCJdICovXG4gICAgICAgIG91dCArPSBoZXhUYWJsZVsweEYwIHwgKGMgPj4gMTgpXVxuICAgICAgICAgICAgKyBoZXhUYWJsZVsweDgwIHwgKChjID4+IDEyKSAmIDB4M0YpXVxuICAgICAgICAgICAgKyBoZXhUYWJsZVsweDgwIHwgKChjID4+IDYpICYgMHgzRildXG4gICAgICAgICAgICArIGhleFRhYmxlWzB4ODAgfCAoYyAmIDB4M0YpXTtcbiAgICB9XG5cbiAgICByZXR1cm4gb3V0O1xufTtcblxudmFyIGNvbXBhY3QgPSBmdW5jdGlvbiBjb21wYWN0KHZhbHVlKSB7XG4gICAgdmFyIHF1ZXVlID0gW3sgb2JqOiB7IG86IHZhbHVlIH0sIHByb3A6ICdvJyB9XTtcbiAgICB2YXIgcmVmcyA9IFtdO1xuXG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBxdWV1ZS5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIgaXRlbSA9IHF1ZXVlW2ldO1xuICAgICAgICB2YXIgb2JqID0gaXRlbS5vYmpbaXRlbS5wcm9wXTtcblxuICAgICAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKG9iaik7XG4gICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwga2V5cy5sZW5ndGg7ICsraikge1xuICAgICAgICAgICAgdmFyIGtleSA9IGtleXNbal07XG4gICAgICAgICAgICB2YXIgdmFsID0gb2JqW2tleV07XG4gICAgICAgICAgICBpZiAodHlwZW9mIHZhbCA9PT0gJ29iamVjdCcgJiYgdmFsICE9PSBudWxsICYmIHJlZnMuaW5kZXhPZih2YWwpID09PSAtMSkge1xuICAgICAgICAgICAgICAgIHF1ZXVlLnB1c2goeyBvYmo6IG9iaiwgcHJvcDoga2V5IH0pO1xuICAgICAgICAgICAgICAgIHJlZnMucHVzaCh2YWwpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgY29tcGFjdFF1ZXVlKHF1ZXVlKTtcblxuICAgIHJldHVybiB2YWx1ZTtcbn07XG5cbnZhciBpc1JlZ0V4cCA9IGZ1bmN0aW9uIGlzUmVnRXhwKG9iaikge1xuICAgIHJldHVybiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwob2JqKSA9PT0gJ1tvYmplY3QgUmVnRXhwXSc7XG59O1xuXG52YXIgaXNCdWZmZXIgPSBmdW5jdGlvbiBpc0J1ZmZlcihvYmopIHtcbiAgICBpZiAoIW9iaiB8fCB0eXBlb2Ygb2JqICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgcmV0dXJuICEhKG9iai5jb25zdHJ1Y3RvciAmJiBvYmouY29uc3RydWN0b3IuaXNCdWZmZXIgJiYgb2JqLmNvbnN0cnVjdG9yLmlzQnVmZmVyKG9iaikpO1xufTtcblxudmFyIGNvbWJpbmUgPSBmdW5jdGlvbiBjb21iaW5lKGEsIGIpIHtcbiAgICByZXR1cm4gW10uY29uY2F0KGEsIGIpO1xufTtcblxudmFyIG1heWJlTWFwID0gZnVuY3Rpb24gbWF5YmVNYXAodmFsLCBmbikge1xuICAgIGlmIChpc0FycmF5KHZhbCkpIHtcbiAgICAgICAgdmFyIG1hcHBlZCA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHZhbC5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICAgICAgbWFwcGVkLnB1c2goZm4odmFsW2ldKSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG1hcHBlZDtcbiAgICB9XG4gICAgcmV0dXJuIGZuKHZhbCk7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICBhcnJheVRvT2JqZWN0OiBhcnJheVRvT2JqZWN0LFxuICAgIGFzc2lnbjogYXNzaWduLFxuICAgIGNvbWJpbmU6IGNvbWJpbmUsXG4gICAgY29tcGFjdDogY29tcGFjdCxcbiAgICBkZWNvZGU6IGRlY29kZSxcbiAgICBlbmNvZGU6IGVuY29kZSxcbiAgICBpc0J1ZmZlcjogaXNCdWZmZXIsXG4gICAgaXNSZWdFeHA6IGlzUmVnRXhwLFxuICAgIG1heWJlTWFwOiBtYXliZU1hcCxcbiAgICBtZXJnZTogbWVyZ2Vcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgZ2V0U2lkZUNoYW5uZWwgPSByZXF1aXJlKCdzaWRlLWNoYW5uZWwnKTtcbnZhciB1dGlscyA9IHJlcXVpcmUoJy4vdXRpbHMnKTtcbnZhciBmb3JtYXRzID0gcmVxdWlyZSgnLi9mb3JtYXRzJyk7XG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcblxudmFyIGFycmF5UHJlZml4R2VuZXJhdG9ycyA9IHtcbiAgICBicmFja2V0czogZnVuY3Rpb24gYnJhY2tldHMocHJlZml4KSB7XG4gICAgICAgIHJldHVybiBwcmVmaXggKyAnW10nO1xuICAgIH0sXG4gICAgY29tbWE6ICdjb21tYScsXG4gICAgaW5kaWNlczogZnVuY3Rpb24gaW5kaWNlcyhwcmVmaXgsIGtleSkge1xuICAgICAgICByZXR1cm4gcHJlZml4ICsgJ1snICsga2V5ICsgJ10nO1xuICAgIH0sXG4gICAgcmVwZWF0OiBmdW5jdGlvbiByZXBlYXQocHJlZml4KSB7XG4gICAgICAgIHJldHVybiBwcmVmaXg7XG4gICAgfVxufTtcblxudmFyIGlzQXJyYXkgPSBBcnJheS5pc0FycmF5O1xudmFyIHB1c2ggPSBBcnJheS5wcm90b3R5cGUucHVzaDtcbnZhciBwdXNoVG9BcnJheSA9IGZ1bmN0aW9uIChhcnIsIHZhbHVlT3JBcnJheSkge1xuICAgIHB1c2guYXBwbHkoYXJyLCBpc0FycmF5KHZhbHVlT3JBcnJheSkgPyB2YWx1ZU9yQXJyYXkgOiBbdmFsdWVPckFycmF5XSk7XG59O1xuXG52YXIgdG9JU08gPSBEYXRlLnByb3RvdHlwZS50b0lTT1N0cmluZztcblxudmFyIGRlZmF1bHRGb3JtYXQgPSBmb3JtYXRzWydkZWZhdWx0J107XG52YXIgZGVmYXVsdHMgPSB7XG4gICAgYWRkUXVlcnlQcmVmaXg6IGZhbHNlLFxuICAgIGFsbG93RG90czogZmFsc2UsXG4gICAgY2hhcnNldDogJ3V0Zi04JyxcbiAgICBjaGFyc2V0U2VudGluZWw6IGZhbHNlLFxuICAgIGRlbGltaXRlcjogJyYnLFxuICAgIGVuY29kZTogdHJ1ZSxcbiAgICBlbmNvZGVyOiB1dGlscy5lbmNvZGUsXG4gICAgZW5jb2RlVmFsdWVzT25seTogZmFsc2UsXG4gICAgZm9ybWF0OiBkZWZhdWx0Rm9ybWF0LFxuICAgIGZvcm1hdHRlcjogZm9ybWF0cy5mb3JtYXR0ZXJzW2RlZmF1bHRGb3JtYXRdLFxuICAgIC8vIGRlcHJlY2F0ZWRcbiAgICBpbmRpY2VzOiBmYWxzZSxcbiAgICBzZXJpYWxpemVEYXRlOiBmdW5jdGlvbiBzZXJpYWxpemVEYXRlKGRhdGUpIHtcbiAgICAgICAgcmV0dXJuIHRvSVNPLmNhbGwoZGF0ZSk7XG4gICAgfSxcbiAgICBza2lwTnVsbHM6IGZhbHNlLFxuICAgIHN0cmljdE51bGxIYW5kbGluZzogZmFsc2Vcbn07XG5cbnZhciBpc05vbk51bGxpc2hQcmltaXRpdmUgPSBmdW5jdGlvbiBpc05vbk51bGxpc2hQcmltaXRpdmUodikge1xuICAgIHJldHVybiB0eXBlb2YgdiA9PT0gJ3N0cmluZydcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdudW1iZXInXG4gICAgICAgIHx8IHR5cGVvZiB2ID09PSAnYm9vbGVhbidcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdzeW1ib2wnXG4gICAgICAgIHx8IHR5cGVvZiB2ID09PSAnYmlnaW50Jztcbn07XG5cbnZhciBzZW50aW5lbCA9IHt9O1xuXG52YXIgc3RyaW5naWZ5ID0gZnVuY3Rpb24gc3RyaW5naWZ5KFxuICAgIG9iamVjdCxcbiAgICBwcmVmaXgsXG4gICAgZ2VuZXJhdGVBcnJheVByZWZpeCxcbiAgICBjb21tYVJvdW5kVHJpcCxcbiAgICBzdHJpY3ROdWxsSGFuZGxpbmcsXG4gICAgc2tpcE51bGxzLFxuICAgIGVuY29kZXIsXG4gICAgZmlsdGVyLFxuICAgIHNvcnQsXG4gICAgYWxsb3dEb3RzLFxuICAgIHNlcmlhbGl6ZURhdGUsXG4gICAgZm9ybWF0LFxuICAgIGZvcm1hdHRlcixcbiAgICBlbmNvZGVWYWx1ZXNPbmx5LFxuICAgIGNoYXJzZXQsXG4gICAgc2lkZUNoYW5uZWxcbikge1xuICAgIHZhciBvYmogPSBvYmplY3Q7XG5cbiAgICB2YXIgdG1wU2MgPSBzaWRlQ2hhbm5lbDtcbiAgICB2YXIgc3RlcCA9IDA7XG4gICAgdmFyIGZpbmRGbGFnID0gZmFsc2U7XG4gICAgd2hpbGUgKCh0bXBTYyA9IHRtcFNjLmdldChzZW50aW5lbCkpICE9PSB2b2lkIHVuZGVmaW5lZCAmJiAhZmluZEZsYWcpIHtcbiAgICAgICAgLy8gV2hlcmUgb2JqZWN0IGxhc3QgYXBwZWFyZWQgaW4gdGhlIHJlZiB0cmVlXG4gICAgICAgIHZhciBwb3MgPSB0bXBTYy5nZXQob2JqZWN0KTtcbiAgICAgICAgc3RlcCArPSAxO1xuICAgICAgICBpZiAodHlwZW9mIHBvcyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIGlmIChwb3MgPT09IHN0ZXApIHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgUmFuZ2VFcnJvcignQ3ljbGljIG9iamVjdCB2YWx1ZScpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBmaW5kRmxhZyA9IHRydWU7IC8vIEJyZWFrIHdoaWxlXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHR5cGVvZiB0bXBTYy5nZXQoc2VudGluZWwpID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgc3RlcCA9IDA7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIGZpbHRlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBvYmogPSBmaWx0ZXIocHJlZml4LCBvYmopO1xuICAgIH0gZWxzZSBpZiAob2JqIGluc3RhbmNlb2YgRGF0ZSkge1xuICAgICAgICBvYmogPSBzZXJpYWxpemVEYXRlKG9iaik7XG4gICAgfSBlbHNlIGlmIChnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnY29tbWEnICYmIGlzQXJyYXkob2JqKSkge1xuICAgICAgICBvYmogPSB1dGlscy5tYXliZU1hcChvYmosIGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgaWYgKHZhbHVlIGluc3RhbmNlb2YgRGF0ZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBzZXJpYWxpemVEYXRlKHZhbHVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKG9iaiA9PT0gbnVsbCkge1xuICAgICAgICBpZiAoc3RyaWN0TnVsbEhhbmRsaW5nKSB7XG4gICAgICAgICAgICByZXR1cm4gZW5jb2RlciAmJiAhZW5jb2RlVmFsdWVzT25seSA/IGVuY29kZXIocHJlZml4LCBkZWZhdWx0cy5lbmNvZGVyLCBjaGFyc2V0LCAna2V5JywgZm9ybWF0KSA6IHByZWZpeDtcbiAgICAgICAgfVxuXG4gICAgICAgIG9iaiA9ICcnO1xuICAgIH1cblxuICAgIGlmIChpc05vbk51bGxpc2hQcmltaXRpdmUob2JqKSB8fCB1dGlscy5pc0J1ZmZlcihvYmopKSB7XG4gICAgICAgIGlmIChlbmNvZGVyKSB7XG4gICAgICAgICAgICB2YXIga2V5VmFsdWUgPSBlbmNvZGVWYWx1ZXNPbmx5ID8gcHJlZml4IDogZW5jb2RlcihwcmVmaXgsIGRlZmF1bHRzLmVuY29kZXIsIGNoYXJzZXQsICdrZXknLCBmb3JtYXQpO1xuICAgICAgICAgICAgcmV0dXJuIFtmb3JtYXR0ZXIoa2V5VmFsdWUpICsgJz0nICsgZm9ybWF0dGVyKGVuY29kZXIob2JqLCBkZWZhdWx0cy5lbmNvZGVyLCBjaGFyc2V0LCAndmFsdWUnLCBmb3JtYXQpKV07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIFtmb3JtYXR0ZXIocHJlZml4KSArICc9JyArIGZvcm1hdHRlcihTdHJpbmcob2JqKSldO1xuICAgIH1cblxuICAgIHZhciB2YWx1ZXMgPSBbXTtcblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gdmFsdWVzO1xuICAgIH1cblxuICAgIHZhciBvYmpLZXlzO1xuICAgIGlmIChnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnY29tbWEnICYmIGlzQXJyYXkob2JqKSkge1xuICAgICAgICAvLyB3ZSBuZWVkIHRvIGpvaW4gZWxlbWVudHMgaW5cbiAgICAgICAgaWYgKGVuY29kZVZhbHVlc09ubHkgJiYgZW5jb2Rlcikge1xuICAgICAgICAgICAgb2JqID0gdXRpbHMubWF5YmVNYXAob2JqLCBlbmNvZGVyKTtcbiAgICAgICAgfVxuICAgICAgICBvYmpLZXlzID0gW3sgdmFsdWU6IG9iai5sZW5ndGggPiAwID8gb2JqLmpvaW4oJywnKSB8fCBudWxsIDogdm9pZCB1bmRlZmluZWQgfV07XG4gICAgfSBlbHNlIGlmIChpc0FycmF5KGZpbHRlcikpIHtcbiAgICAgICAgb2JqS2V5cyA9IGZpbHRlcjtcbiAgICB9IGVsc2Uge1xuICAgICAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKG9iaik7XG4gICAgICAgIG9iaktleXMgPSBzb3J0ID8ga2V5cy5zb3J0KHNvcnQpIDoga2V5cztcbiAgICB9XG5cbiAgICB2YXIgYWRqdXN0ZWRQcmVmaXggPSBjb21tYVJvdW5kVHJpcCAmJiBpc0FycmF5KG9iaikgJiYgb2JqLmxlbmd0aCA9PT0gMSA/IHByZWZpeCArICdbXScgOiBwcmVmaXg7XG5cbiAgICBmb3IgKHZhciBqID0gMDsgaiA8IG9iaktleXMubGVuZ3RoOyArK2opIHtcbiAgICAgICAgdmFyIGtleSA9IG9iaktleXNbal07XG4gICAgICAgIHZhciB2YWx1ZSA9IHR5cGVvZiBrZXkgPT09ICdvYmplY3QnICYmIHR5cGVvZiBrZXkudmFsdWUgIT09ICd1bmRlZmluZWQnID8ga2V5LnZhbHVlIDogb2JqW2tleV07XG5cbiAgICAgICAgaWYgKHNraXBOdWxscyAmJiB2YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICB2YXIga2V5UHJlZml4ID0gaXNBcnJheShvYmopXG4gICAgICAgICAgICA/IHR5cGVvZiBnZW5lcmF0ZUFycmF5UHJlZml4ID09PSAnZnVuY3Rpb24nID8gZ2VuZXJhdGVBcnJheVByZWZpeChhZGp1c3RlZFByZWZpeCwga2V5KSA6IGFkanVzdGVkUHJlZml4XG4gICAgICAgICAgICA6IGFkanVzdGVkUHJlZml4ICsgKGFsbG93RG90cyA/ICcuJyArIGtleSA6ICdbJyArIGtleSArICddJyk7XG5cbiAgICAgICAgc2lkZUNoYW5uZWwuc2V0KG9iamVjdCwgc3RlcCk7XG4gICAgICAgIHZhciB2YWx1ZVNpZGVDaGFubmVsID0gZ2V0U2lkZUNoYW5uZWwoKTtcbiAgICAgICAgdmFsdWVTaWRlQ2hhbm5lbC5zZXQoc2VudGluZWwsIHNpZGVDaGFubmVsKTtcbiAgICAgICAgcHVzaFRvQXJyYXkodmFsdWVzLCBzdHJpbmdpZnkoXG4gICAgICAgICAgICB2YWx1ZSxcbiAgICAgICAgICAgIGtleVByZWZpeCxcbiAgICAgICAgICAgIGdlbmVyYXRlQXJyYXlQcmVmaXgsXG4gICAgICAgICAgICBjb21tYVJvdW5kVHJpcCxcbiAgICAgICAgICAgIHN0cmljdE51bGxIYW5kbGluZyxcbiAgICAgICAgICAgIHNraXBOdWxscyxcbiAgICAgICAgICAgIGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgZW5jb2RlVmFsdWVzT25seSAmJiBpc0FycmF5KG9iaikgPyBudWxsIDogZW5jb2RlcixcbiAgICAgICAgICAgIGZpbHRlcixcbiAgICAgICAgICAgIHNvcnQsXG4gICAgICAgICAgICBhbGxvd0RvdHMsXG4gICAgICAgICAgICBzZXJpYWxpemVEYXRlLFxuICAgICAgICAgICAgZm9ybWF0LFxuICAgICAgICAgICAgZm9ybWF0dGVyLFxuICAgICAgICAgICAgZW5jb2RlVmFsdWVzT25seSxcbiAgICAgICAgICAgIGNoYXJzZXQsXG4gICAgICAgICAgICB2YWx1ZVNpZGVDaGFubmVsXG4gICAgICAgICkpO1xuICAgIH1cblxuICAgIHJldHVybiB2YWx1ZXM7XG59O1xuXG52YXIgbm9ybWFsaXplU3RyaW5naWZ5T3B0aW9ucyA9IGZ1bmN0aW9uIG5vcm1hbGl6ZVN0cmluZ2lmeU9wdGlvbnMob3B0cykge1xuICAgIGlmICghb3B0cykge1xuICAgICAgICByZXR1cm4gZGVmYXVsdHM7XG4gICAgfVxuXG4gICAgaWYgKG9wdHMuZW5jb2RlciAhPT0gbnVsbCAmJiB0eXBlb2Ygb3B0cy5lbmNvZGVyICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2Ygb3B0cy5lbmNvZGVyICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0VuY29kZXIgaGFzIHRvIGJlIGEgZnVuY3Rpb24uJyk7XG4gICAgfVxuXG4gICAgdmFyIGNoYXJzZXQgPSBvcHRzLmNoYXJzZXQgfHwgZGVmYXVsdHMuY2hhcnNldDtcbiAgICBpZiAodHlwZW9mIG9wdHMuY2hhcnNldCAhPT0gJ3VuZGVmaW5lZCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAndXRmLTgnICYmIG9wdHMuY2hhcnNldCAhPT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBjaGFyc2V0IG9wdGlvbiBtdXN0IGJlIGVpdGhlciB1dGYtOCwgaXNvLTg4NTktMSwgb3IgdW5kZWZpbmVkJyk7XG4gICAgfVxuXG4gICAgdmFyIGZvcm1hdCA9IGZvcm1hdHNbJ2RlZmF1bHQnXTtcbiAgICBpZiAodHlwZW9mIG9wdHMuZm9ybWF0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBpZiAoIWhhcy5jYWxsKGZvcm1hdHMuZm9ybWF0dGVycywgb3B0cy5mb3JtYXQpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdVbmtub3duIGZvcm1hdCBvcHRpb24gcHJvdmlkZWQuJyk7XG4gICAgICAgIH1cbiAgICAgICAgZm9ybWF0ID0gb3B0cy5mb3JtYXQ7XG4gICAgfVxuICAgIHZhciBmb3JtYXR0ZXIgPSBmb3JtYXRzLmZvcm1hdHRlcnNbZm9ybWF0XTtcblxuICAgIHZhciBmaWx0ZXIgPSBkZWZhdWx0cy5maWx0ZXI7XG4gICAgaWYgKHR5cGVvZiBvcHRzLmZpbHRlciA9PT0gJ2Z1bmN0aW9uJyB8fCBpc0FycmF5KG9wdHMuZmlsdGVyKSkge1xuICAgICAgICBmaWx0ZXIgPSBvcHRzLmZpbHRlcjtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBhZGRRdWVyeVByZWZpeDogdHlwZW9mIG9wdHMuYWRkUXVlcnlQcmVmaXggPT09ICdib29sZWFuJyA/IG9wdHMuYWRkUXVlcnlQcmVmaXggOiBkZWZhdWx0cy5hZGRRdWVyeVByZWZpeCxcbiAgICAgICAgYWxsb3dEb3RzOiB0eXBlb2Ygb3B0cy5hbGxvd0RvdHMgPT09ICd1bmRlZmluZWQnID8gZGVmYXVsdHMuYWxsb3dEb3RzIDogISFvcHRzLmFsbG93RG90cyxcbiAgICAgICAgY2hhcnNldDogY2hhcnNldCxcbiAgICAgICAgY2hhcnNldFNlbnRpbmVsOiB0eXBlb2Ygb3B0cy5jaGFyc2V0U2VudGluZWwgPT09ICdib29sZWFuJyA/IG9wdHMuY2hhcnNldFNlbnRpbmVsIDogZGVmYXVsdHMuY2hhcnNldFNlbnRpbmVsLFxuICAgICAgICBkZWxpbWl0ZXI6IHR5cGVvZiBvcHRzLmRlbGltaXRlciA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5kZWxpbWl0ZXIgOiBvcHRzLmRlbGltaXRlcixcbiAgICAgICAgZW5jb2RlOiB0eXBlb2Ygb3B0cy5lbmNvZGUgPT09ICdib29sZWFuJyA/IG9wdHMuZW5jb2RlIDogZGVmYXVsdHMuZW5jb2RlLFxuICAgICAgICBlbmNvZGVyOiB0eXBlb2Ygb3B0cy5lbmNvZGVyID09PSAnZnVuY3Rpb24nID8gb3B0cy5lbmNvZGVyIDogZGVmYXVsdHMuZW5jb2RlcixcbiAgICAgICAgZW5jb2RlVmFsdWVzT25seTogdHlwZW9mIG9wdHMuZW5jb2RlVmFsdWVzT25seSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5lbmNvZGVWYWx1ZXNPbmx5IDogZGVmYXVsdHMuZW5jb2RlVmFsdWVzT25seSxcbiAgICAgICAgZmlsdGVyOiBmaWx0ZXIsXG4gICAgICAgIGZvcm1hdDogZm9ybWF0LFxuICAgICAgICBmb3JtYXR0ZXI6IGZvcm1hdHRlcixcbiAgICAgICAgc2VyaWFsaXplRGF0ZTogdHlwZW9mIG9wdHMuc2VyaWFsaXplRGF0ZSA9PT0gJ2Z1bmN0aW9uJyA/IG9wdHMuc2VyaWFsaXplRGF0ZSA6IGRlZmF1bHRzLnNlcmlhbGl6ZURhdGUsXG4gICAgICAgIHNraXBOdWxsczogdHlwZW9mIG9wdHMuc2tpcE51bGxzID09PSAnYm9vbGVhbicgPyBvcHRzLnNraXBOdWxscyA6IGRlZmF1bHRzLnNraXBOdWxscyxcbiAgICAgICAgc29ydDogdHlwZW9mIG9wdHMuc29ydCA9PT0gJ2Z1bmN0aW9uJyA/IG9wdHMuc29ydCA6IG51bGwsXG4gICAgICAgIHN0cmljdE51bGxIYW5kbGluZzogdHlwZW9mIG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nID09PSAnYm9vbGVhbicgPyBvcHRzLnN0cmljdE51bGxIYW5kbGluZyA6IGRlZmF1bHRzLnN0cmljdE51bGxIYW5kbGluZ1xuICAgIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChvYmplY3QsIG9wdHMpIHtcbiAgICB2YXIgb2JqID0gb2JqZWN0O1xuICAgIHZhciBvcHRpb25zID0gbm9ybWFsaXplU3RyaW5naWZ5T3B0aW9ucyhvcHRzKTtcblxuICAgIHZhciBvYmpLZXlzO1xuICAgIHZhciBmaWx0ZXI7XG5cbiAgICBpZiAodHlwZW9mIG9wdGlvbnMuZmlsdGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGZpbHRlciA9IG9wdGlvbnMuZmlsdGVyO1xuICAgICAgICBvYmogPSBmaWx0ZXIoJycsIG9iaik7XG4gICAgfSBlbHNlIGlmIChpc0FycmF5KG9wdGlvbnMuZmlsdGVyKSkge1xuICAgICAgICBmaWx0ZXIgPSBvcHRpb25zLmZpbHRlcjtcbiAgICAgICAgb2JqS2V5cyA9IGZpbHRlcjtcbiAgICB9XG5cbiAgICB2YXIga2V5cyA9IFtdO1xuXG4gICAgaWYgKHR5cGVvZiBvYmogIT09ICdvYmplY3QnIHx8IG9iaiA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gJyc7XG4gICAgfVxuXG4gICAgdmFyIGFycmF5Rm9ybWF0O1xuICAgIGlmIChvcHRzICYmIG9wdHMuYXJyYXlGb3JtYXQgaW4gYXJyYXlQcmVmaXhHZW5lcmF0b3JzKSB7XG4gICAgICAgIGFycmF5Rm9ybWF0ID0gb3B0cy5hcnJheUZvcm1hdDtcbiAgICB9IGVsc2UgaWYgKG9wdHMgJiYgJ2luZGljZXMnIGluIG9wdHMpIHtcbiAgICAgICAgYXJyYXlGb3JtYXQgPSBvcHRzLmluZGljZXMgPyAnaW5kaWNlcycgOiAncmVwZWF0JztcbiAgICB9IGVsc2Uge1xuICAgICAgICBhcnJheUZvcm1hdCA9ICdpbmRpY2VzJztcbiAgICB9XG5cbiAgICB2YXIgZ2VuZXJhdGVBcnJheVByZWZpeCA9IGFycmF5UHJlZml4R2VuZXJhdG9yc1thcnJheUZvcm1hdF07XG4gICAgaWYgKG9wdHMgJiYgJ2NvbW1hUm91bmRUcmlwJyBpbiBvcHRzICYmIHR5cGVvZiBvcHRzLmNvbW1hUm91bmRUcmlwICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignYGNvbW1hUm91bmRUcmlwYCBtdXN0IGJlIGEgYm9vbGVhbiwgb3IgYWJzZW50Jyk7XG4gICAgfVxuICAgIHZhciBjb21tYVJvdW5kVHJpcCA9IGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgb3B0cyAmJiBvcHRzLmNvbW1hUm91bmRUcmlwO1xuXG4gICAgaWYgKCFvYmpLZXlzKSB7XG4gICAgICAgIG9iaktleXMgPSBPYmplY3Qua2V5cyhvYmopO1xuICAgIH1cblxuICAgIGlmIChvcHRpb25zLnNvcnQpIHtcbiAgICAgICAgb2JqS2V5cy5zb3J0KG9wdGlvbnMuc29ydCk7XG4gICAgfVxuXG4gICAgdmFyIHNpZGVDaGFubmVsID0gZ2V0U2lkZUNoYW5uZWwoKTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IG9iaktleXMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgdmFyIGtleSA9IG9iaktleXNbaV07XG5cbiAgICAgICAgaWYgKG9wdGlvbnMuc2tpcE51bGxzICYmIG9ialtrZXldID09PSBudWxsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBwdXNoVG9BcnJheShrZXlzLCBzdHJpbmdpZnkoXG4gICAgICAgICAgICBvYmpba2V5XSxcbiAgICAgICAgICAgIGtleSxcbiAgICAgICAgICAgIGdlbmVyYXRlQXJyYXlQcmVmaXgsXG4gICAgICAgICAgICBjb21tYVJvdW5kVHJpcCxcbiAgICAgICAgICAgIG9wdGlvbnMuc3RyaWN0TnVsbEhhbmRsaW5nLFxuICAgICAgICAgICAgb3B0aW9ucy5za2lwTnVsbHMsXG4gICAgICAgICAgICBvcHRpb25zLmVuY29kZSA/IG9wdGlvbnMuZW5jb2RlciA6IG51bGwsXG4gICAgICAgICAgICBvcHRpb25zLmZpbHRlcixcbiAgICAgICAgICAgIG9wdGlvbnMuc29ydCxcbiAgICAgICAgICAgIG9wdGlvbnMuYWxsb3dEb3RzLFxuICAgICAgICAgICAgb3B0aW9ucy5zZXJpYWxpemVEYXRlLFxuICAgICAgICAgICAgb3B0aW9ucy5mb3JtYXQsXG4gICAgICAgICAgICBvcHRpb25zLmZvcm1hdHRlcixcbiAgICAgICAgICAgIG9wdGlvbnMuZW5jb2RlVmFsdWVzT25seSxcbiAgICAgICAgICAgIG9wdGlvbnMuY2hhcnNldCxcbiAgICAgICAgICAgIHNpZGVDaGFubmVsXG4gICAgICAgICkpO1xuICAgIH1cblxuICAgIHZhciBqb2luZWQgPSBrZXlzLmpvaW4ob3B0aW9ucy5kZWxpbWl0ZXIpO1xuICAgIHZhciBwcmVmaXggPSBvcHRpb25zLmFkZFF1ZXJ5UHJlZml4ID09PSB0cnVlID8gJz8nIDogJyc7XG5cbiAgICBpZiAob3B0aW9ucy5jaGFyc2V0U2VudGluZWwpIHtcbiAgICAgICAgaWYgKG9wdGlvbnMuY2hhcnNldCA9PT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgICAgICAvLyBlbmNvZGVVUklDb21wb25lbnQoJyYjMTAwMDM7JyksIHRoZSBcIm51bWVyaWMgZW50aXR5XCIgcmVwcmVzZW50YXRpb24gb2YgYSBjaGVja21hcmtcbiAgICAgICAgICAgIHByZWZpeCArPSAndXRmOD0lMjYlMjMxMDAwMyUzQiYnO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCdcdTI3MTMnKVxuICAgICAgICAgICAgcHJlZml4ICs9ICd1dGY4PSVFMiU5QyU5MyYnO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGpvaW5lZC5sZW5ndGggPiAwID8gcHJlZml4ICsgam9pbmVkIDogJyc7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHV0aWxzID0gcmVxdWlyZSgnLi91dGlscycpO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBpc0FycmF5ID0gQXJyYXkuaXNBcnJheTtcblxudmFyIGRlZmF1bHRzID0ge1xuICAgIGFsbG93RG90czogZmFsc2UsXG4gICAgYWxsb3dQcm90b3R5cGVzOiBmYWxzZSxcbiAgICBhbGxvd1NwYXJzZTogZmFsc2UsXG4gICAgYXJyYXlMaW1pdDogMjAsXG4gICAgY2hhcnNldDogJ3V0Zi04JyxcbiAgICBjaGFyc2V0U2VudGluZWw6IGZhbHNlLFxuICAgIGNvbW1hOiBmYWxzZSxcbiAgICBkZWNvZGVyOiB1dGlscy5kZWNvZGUsXG4gICAgZGVsaW1pdGVyOiAnJicsXG4gICAgZGVwdGg6IDUsXG4gICAgaWdub3JlUXVlcnlQcmVmaXg6IGZhbHNlLFxuICAgIGludGVycHJldE51bWVyaWNFbnRpdGllczogZmFsc2UsXG4gICAgcGFyYW1ldGVyTGltaXQ6IDEwMDAsXG4gICAgcGFyc2VBcnJheXM6IHRydWUsXG4gICAgcGxhaW5PYmplY3RzOiBmYWxzZSxcbiAgICBzdHJpY3ROdWxsSGFuZGxpbmc6IGZhbHNlXG59O1xuXG52YXIgaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzID0gZnVuY3Rpb24gKHN0cikge1xuICAgIHJldHVybiBzdHIucmVwbGFjZSgvJiMoXFxkKyk7L2csIGZ1bmN0aW9uICgkMCwgbnVtYmVyU3RyKSB7XG4gICAgICAgIHJldHVybiBTdHJpbmcuZnJvbUNoYXJDb2RlKHBhcnNlSW50KG51bWJlclN0ciwgMTApKTtcbiAgICB9KTtcbn07XG5cbnZhciBwYXJzZUFycmF5VmFsdWUgPSBmdW5jdGlvbiAodmFsLCBvcHRpb25zKSB7XG4gICAgaWYgKHZhbCAmJiB0eXBlb2YgdmFsID09PSAnc3RyaW5nJyAmJiBvcHRpb25zLmNvbW1hICYmIHZhbC5pbmRleE9mKCcsJykgPiAtMSkge1xuICAgICAgICByZXR1cm4gdmFsLnNwbGl0KCcsJyk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHZhbDtcbn07XG5cbi8vIFRoaXMgaXMgd2hhdCBicm93c2VycyB3aWxsIHN1Ym1pdCB3aGVuIHRoZSBcdTI3MTMgY2hhcmFjdGVyIG9jY3VycyBpbiBhblxuLy8gYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkIGJvZHkgYW5kIHRoZSBlbmNvZGluZyBvZiB0aGUgcGFnZSBjb250YWluaW5nXG4vLyB0aGUgZm9ybSBpcyBpc28tODg1OS0xLCBvciB3aGVuIHRoZSBzdWJtaXR0ZWQgZm9ybSBoYXMgYW4gYWNjZXB0LWNoYXJzZXRcbi8vIGF0dHJpYnV0ZSBvZiBpc28tODg1OS0xLiBQcmVzdW1hYmx5IGFsc28gd2l0aCBvdGhlciBjaGFyc2V0cyB0aGF0IGRvIG5vdCBjb250YWluXG4vLyB0aGUgXHUyNzEzIGNoYXJhY3Rlciwgc3VjaCBhcyB1cy1hc2NpaS5cbnZhciBpc29TZW50aW5lbCA9ICd1dGY4PSUyNiUyMzEwMDAzJTNCJzsgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCcmIzEwMDAzOycpXG5cbi8vIFRoZXNlIGFyZSB0aGUgcGVyY2VudC1lbmNvZGVkIHV0Zi04IG9jdGV0cyByZXByZXNlbnRpbmcgYSBjaGVja21hcmssIGluZGljYXRpbmcgdGhhdCB0aGUgcmVxdWVzdCBhY3R1YWxseSBpcyB1dGYtOCBlbmNvZGVkLlxudmFyIGNoYXJzZXRTZW50aW5lbCA9ICd1dGY4PSVFMiU5QyU5Myc7IC8vIGVuY29kZVVSSUNvbXBvbmVudCgnXHUyNzEzJylcblxudmFyIHBhcnNlVmFsdWVzID0gZnVuY3Rpb24gcGFyc2VRdWVyeVN0cmluZ1ZhbHVlcyhzdHIsIG9wdGlvbnMpIHtcbiAgICB2YXIgb2JqID0geyBfX3Byb3RvX186IG51bGwgfTtcblxuICAgIHZhciBjbGVhblN0ciA9IG9wdGlvbnMuaWdub3JlUXVlcnlQcmVmaXggPyBzdHIucmVwbGFjZSgvXlxcPy8sICcnKSA6IHN0cjtcbiAgICB2YXIgbGltaXQgPSBvcHRpb25zLnBhcmFtZXRlckxpbWl0ID09PSBJbmZpbml0eSA/IHVuZGVmaW5lZCA6IG9wdGlvbnMucGFyYW1ldGVyTGltaXQ7XG4gICAgdmFyIHBhcnRzID0gY2xlYW5TdHIuc3BsaXQob3B0aW9ucy5kZWxpbWl0ZXIsIGxpbWl0KTtcbiAgICB2YXIgc2tpcEluZGV4ID0gLTE7IC8vIEtlZXAgdHJhY2sgb2Ygd2hlcmUgdGhlIHV0Zjggc2VudGluZWwgd2FzIGZvdW5kXG4gICAgdmFyIGk7XG5cbiAgICB2YXIgY2hhcnNldCA9IG9wdGlvbnMuY2hhcnNldDtcbiAgICBpZiAob3B0aW9ucy5jaGFyc2V0U2VudGluZWwpIHtcbiAgICAgICAgZm9yIChpID0gMDsgaSA8IHBhcnRzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICBpZiAocGFydHNbaV0uaW5kZXhPZigndXRmOD0nKSA9PT0gMCkge1xuICAgICAgICAgICAgICAgIGlmIChwYXJ0c1tpXSA9PT0gY2hhcnNldFNlbnRpbmVsKSB7XG4gICAgICAgICAgICAgICAgICAgIGNoYXJzZXQgPSAndXRmLTgnO1xuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAocGFydHNbaV0gPT09IGlzb1NlbnRpbmVsKSB7XG4gICAgICAgICAgICAgICAgICAgIGNoYXJzZXQgPSAnaXNvLTg4NTktMSc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHNraXBJbmRleCA9IGk7XG4gICAgICAgICAgICAgICAgaSA9IHBhcnRzLmxlbmd0aDsgLy8gVGhlIGVzbGludCBzZXR0aW5ncyBkbyBub3QgYWxsb3cgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgaWYgKGkgPT09IHNraXBJbmRleCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgdmFyIHBhcnQgPSBwYXJ0c1tpXTtcblxuICAgICAgICB2YXIgYnJhY2tldEVxdWFsc1BvcyA9IHBhcnQuaW5kZXhPZignXT0nKTtcbiAgICAgICAgdmFyIHBvcyA9IGJyYWNrZXRFcXVhbHNQb3MgPT09IC0xID8gcGFydC5pbmRleE9mKCc9JykgOiBicmFja2V0RXF1YWxzUG9zICsgMTtcblxuICAgICAgICB2YXIga2V5LCB2YWw7XG4gICAgICAgIGlmIChwb3MgPT09IC0xKSB7XG4gICAgICAgICAgICBrZXkgPSBvcHRpb25zLmRlY29kZXIocGFydCwgZGVmYXVsdHMuZGVjb2RlciwgY2hhcnNldCwgJ2tleScpO1xuICAgICAgICAgICAgdmFsID0gb3B0aW9ucy5zdHJpY3ROdWxsSGFuZGxpbmcgPyBudWxsIDogJyc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBrZXkgPSBvcHRpb25zLmRlY29kZXIocGFydC5zbGljZSgwLCBwb3MpLCBkZWZhdWx0cy5kZWNvZGVyLCBjaGFyc2V0LCAna2V5Jyk7XG4gICAgICAgICAgICB2YWwgPSB1dGlscy5tYXliZU1hcChcbiAgICAgICAgICAgICAgICBwYXJzZUFycmF5VmFsdWUocGFydC5zbGljZShwb3MgKyAxKSwgb3B0aW9ucyksXG4gICAgICAgICAgICAgICAgZnVuY3Rpb24gKGVuY29kZWRWYWwpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG9wdGlvbnMuZGVjb2RlcihlbmNvZGVkVmFsLCBkZWZhdWx0cy5kZWNvZGVyLCBjaGFyc2V0LCAndmFsdWUnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHZhbCAmJiBvcHRpb25zLmludGVycHJldE51bWVyaWNFbnRpdGllcyAmJiBjaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgICAgIHZhbCA9IGludGVycHJldE51bWVyaWNFbnRpdGllcyh2YWwpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHBhcnQuaW5kZXhPZignW109JykgPiAtMSkge1xuICAgICAgICAgICAgdmFsID0gaXNBcnJheSh2YWwpID8gW3ZhbF0gOiB2YWw7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoaGFzLmNhbGwob2JqLCBrZXkpKSB7XG4gICAgICAgICAgICBvYmpba2V5XSA9IHV0aWxzLmNvbWJpbmUob2JqW2tleV0sIHZhbCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvYmpba2V5XSA9IHZhbDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBvYmo7XG59O1xuXG52YXIgcGFyc2VPYmplY3QgPSBmdW5jdGlvbiAoY2hhaW4sIHZhbCwgb3B0aW9ucywgdmFsdWVzUGFyc2VkKSB7XG4gICAgdmFyIGxlYWYgPSB2YWx1ZXNQYXJzZWQgPyB2YWwgOiBwYXJzZUFycmF5VmFsdWUodmFsLCBvcHRpb25zKTtcblxuICAgIGZvciAodmFyIGkgPSBjaGFpbi5sZW5ndGggLSAxOyBpID49IDA7IC0taSkge1xuICAgICAgICB2YXIgb2JqO1xuICAgICAgICB2YXIgcm9vdCA9IGNoYWluW2ldO1xuXG4gICAgICAgIGlmIChyb290ID09PSAnW10nICYmIG9wdGlvbnMucGFyc2VBcnJheXMpIHtcbiAgICAgICAgICAgIG9iaiA9IFtdLmNvbmNhdChsZWFmKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG9iaiA9IG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuICAgICAgICAgICAgdmFyIGNsZWFuUm9vdCA9IHJvb3QuY2hhckF0KDApID09PSAnWycgJiYgcm9vdC5jaGFyQXQocm9vdC5sZW5ndGggLSAxKSA9PT0gJ10nID8gcm9vdC5zbGljZSgxLCAtMSkgOiByb290O1xuICAgICAgICAgICAgdmFyIGluZGV4ID0gcGFyc2VJbnQoY2xlYW5Sb290LCAxMCk7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbnMucGFyc2VBcnJheXMgJiYgY2xlYW5Sb290ID09PSAnJykge1xuICAgICAgICAgICAgICAgIG9iaiA9IHsgMDogbGVhZiB9O1xuICAgICAgICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgICAgICAgICAhaXNOYU4oaW5kZXgpXG4gICAgICAgICAgICAgICAgJiYgcm9vdCAhPT0gY2xlYW5Sb290XG4gICAgICAgICAgICAgICAgJiYgU3RyaW5nKGluZGV4KSA9PT0gY2xlYW5Sb290XG4gICAgICAgICAgICAgICAgJiYgaW5kZXggPj0gMFxuICAgICAgICAgICAgICAgICYmIChvcHRpb25zLnBhcnNlQXJyYXlzICYmIGluZGV4IDw9IG9wdGlvbnMuYXJyYXlMaW1pdClcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIG9iaiA9IFtdO1xuICAgICAgICAgICAgICAgIG9ialtpbmRleF0gPSBsZWFmO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChjbGVhblJvb3QgIT09ICdfX3Byb3RvX18nKSB7XG4gICAgICAgICAgICAgICAgb2JqW2NsZWFuUm9vdF0gPSBsZWFmO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbGVhZiA9IG9iajtcbiAgICB9XG5cbiAgICByZXR1cm4gbGVhZjtcbn07XG5cbnZhciBwYXJzZUtleXMgPSBmdW5jdGlvbiBwYXJzZVF1ZXJ5U3RyaW5nS2V5cyhnaXZlbktleSwgdmFsLCBvcHRpb25zLCB2YWx1ZXNQYXJzZWQpIHtcbiAgICBpZiAoIWdpdmVuS2V5KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUcmFuc2Zvcm0gZG90IG5vdGF0aW9uIHRvIGJyYWNrZXQgbm90YXRpb25cbiAgICB2YXIga2V5ID0gb3B0aW9ucy5hbGxvd0RvdHMgPyBnaXZlbktleS5yZXBsYWNlKC9cXC4oW14uW10rKS9nLCAnWyQxXScpIDogZ2l2ZW5LZXk7XG5cbiAgICAvLyBUaGUgcmVnZXggY2h1bmtzXG5cbiAgICB2YXIgYnJhY2tldHMgPSAvKFxcW1teW1xcXV0qXSkvO1xuICAgIHZhciBjaGlsZCA9IC8oXFxbW15bXFxdXSpdKS9nO1xuXG4gICAgLy8gR2V0IHRoZSBwYXJlbnRcblxuICAgIHZhciBzZWdtZW50ID0gb3B0aW9ucy5kZXB0aCA+IDAgJiYgYnJhY2tldHMuZXhlYyhrZXkpO1xuICAgIHZhciBwYXJlbnQgPSBzZWdtZW50ID8ga2V5LnNsaWNlKDAsIHNlZ21lbnQuaW5kZXgpIDoga2V5O1xuXG4gICAgLy8gU3Rhc2ggdGhlIHBhcmVudCBpZiBpdCBleGlzdHNcblxuICAgIHZhciBrZXlzID0gW107XG4gICAgaWYgKHBhcmVudCkge1xuICAgICAgICAvLyBJZiB3ZSBhcmVuJ3QgdXNpbmcgcGxhaW4gb2JqZWN0cywgb3B0aW9uYWxseSBwcmVmaXgga2V5cyB0aGF0IHdvdWxkIG92ZXJ3cml0ZSBvYmplY3QgcHJvdG90eXBlIHByb3BlcnRpZXNcbiAgICAgICAgaWYgKCFvcHRpb25zLnBsYWluT2JqZWN0cyAmJiBoYXMuY2FsbChPYmplY3QucHJvdG90eXBlLCBwYXJlbnQpKSB7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbnMuYWxsb3dQcm90b3R5cGVzKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAga2V5cy5wdXNoKHBhcmVudCk7XG4gICAgfVxuXG4gICAgLy8gTG9vcCB0aHJvdWdoIGNoaWxkcmVuIGFwcGVuZGluZyB0byB0aGUgYXJyYXkgdW50aWwgd2UgaGl0IGRlcHRoXG5cbiAgICB2YXIgaSA9IDA7XG4gICAgd2hpbGUgKG9wdGlvbnMuZGVwdGggPiAwICYmIChzZWdtZW50ID0gY2hpbGQuZXhlYyhrZXkpKSAhPT0gbnVsbCAmJiBpIDwgb3B0aW9ucy5kZXB0aCkge1xuICAgICAgICBpICs9IDE7XG4gICAgICAgIGlmICghb3B0aW9ucy5wbGFpbk9iamVjdHMgJiYgaGFzLmNhbGwoT2JqZWN0LnByb3RvdHlwZSwgc2VnbWVudFsxXS5zbGljZSgxLCAtMSkpKSB7XG4gICAgICAgICAgICBpZiAoIW9wdGlvbnMuYWxsb3dQcm90b3R5cGVzKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGtleXMucHVzaChzZWdtZW50WzFdKTtcbiAgICB9XG5cbiAgICAvLyBJZiB0aGVyZSdzIGEgcmVtYWluZGVyLCBqdXN0IGFkZCB3aGF0ZXZlciBpcyBsZWZ0XG5cbiAgICBpZiAoc2VnbWVudCkge1xuICAgICAgICBrZXlzLnB1c2goJ1snICsga2V5LnNsaWNlKHNlZ21lbnQuaW5kZXgpICsgJ10nKTtcbiAgICB9XG5cbiAgICByZXR1cm4gcGFyc2VPYmplY3Qoa2V5cywgdmFsLCBvcHRpb25zLCB2YWx1ZXNQYXJzZWQpO1xufTtcblxudmFyIG5vcm1hbGl6ZVBhcnNlT3B0aW9ucyA9IGZ1bmN0aW9uIG5vcm1hbGl6ZVBhcnNlT3B0aW9ucyhvcHRzKSB7XG4gICAgaWYgKCFvcHRzKSB7XG4gICAgICAgIHJldHVybiBkZWZhdWx0cztcbiAgICB9XG5cbiAgICBpZiAob3B0cy5kZWNvZGVyICE9PSBudWxsICYmIG9wdHMuZGVjb2RlciAhPT0gdW5kZWZpbmVkICYmIHR5cGVvZiBvcHRzLmRlY29kZXIgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRGVjb2RlciBoYXMgdG8gYmUgYSBmdW5jdGlvbi4nKTtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9wdHMuY2hhcnNldCAhPT0gJ3VuZGVmaW5lZCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAndXRmLTgnICYmIG9wdHMuY2hhcnNldCAhPT0gJ2lzby04ODU5LTEnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBjaGFyc2V0IG9wdGlvbiBtdXN0IGJlIGVpdGhlciB1dGYtOCwgaXNvLTg4NTktMSwgb3IgdW5kZWZpbmVkJyk7XG4gICAgfVxuICAgIHZhciBjaGFyc2V0ID0gdHlwZW9mIG9wdHMuY2hhcnNldCA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5jaGFyc2V0IDogb3B0cy5jaGFyc2V0O1xuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgYWxsb3dEb3RzOiB0eXBlb2Ygb3B0cy5hbGxvd0RvdHMgPT09ICd1bmRlZmluZWQnID8gZGVmYXVsdHMuYWxsb3dEb3RzIDogISFvcHRzLmFsbG93RG90cyxcbiAgICAgICAgYWxsb3dQcm90b3R5cGVzOiB0eXBlb2Ygb3B0cy5hbGxvd1Byb3RvdHlwZXMgPT09ICdib29sZWFuJyA/IG9wdHMuYWxsb3dQcm90b3R5cGVzIDogZGVmYXVsdHMuYWxsb3dQcm90b3R5cGVzLFxuICAgICAgICBhbGxvd1NwYXJzZTogdHlwZW9mIG9wdHMuYWxsb3dTcGFyc2UgPT09ICdib29sZWFuJyA/IG9wdHMuYWxsb3dTcGFyc2UgOiBkZWZhdWx0cy5hbGxvd1NwYXJzZSxcbiAgICAgICAgYXJyYXlMaW1pdDogdHlwZW9mIG9wdHMuYXJyYXlMaW1pdCA9PT0gJ251bWJlcicgPyBvcHRzLmFycmF5TGltaXQgOiBkZWZhdWx0cy5hcnJheUxpbWl0LFxuICAgICAgICBjaGFyc2V0OiBjaGFyc2V0LFxuICAgICAgICBjaGFyc2V0U2VudGluZWw6IHR5cGVvZiBvcHRzLmNoYXJzZXRTZW50aW5lbCA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5jaGFyc2V0U2VudGluZWwgOiBkZWZhdWx0cy5jaGFyc2V0U2VudGluZWwsXG4gICAgICAgIGNvbW1hOiB0eXBlb2Ygb3B0cy5jb21tYSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5jb21tYSA6IGRlZmF1bHRzLmNvbW1hLFxuICAgICAgICBkZWNvZGVyOiB0eXBlb2Ygb3B0cy5kZWNvZGVyID09PSAnZnVuY3Rpb24nID8gb3B0cy5kZWNvZGVyIDogZGVmYXVsdHMuZGVjb2RlcixcbiAgICAgICAgZGVsaW1pdGVyOiB0eXBlb2Ygb3B0cy5kZWxpbWl0ZXIgPT09ICdzdHJpbmcnIHx8IHV0aWxzLmlzUmVnRXhwKG9wdHMuZGVsaW1pdGVyKSA/IG9wdHMuZGVsaW1pdGVyIDogZGVmYXVsdHMuZGVsaW1pdGVyLFxuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8taW1wbGljaXQtY29lcmNpb24sIG5vLWV4dHJhLXBhcmVuc1xuICAgICAgICBkZXB0aDogKHR5cGVvZiBvcHRzLmRlcHRoID09PSAnbnVtYmVyJyB8fCBvcHRzLmRlcHRoID09PSBmYWxzZSkgPyArb3B0cy5kZXB0aCA6IGRlZmF1bHRzLmRlcHRoLFxuICAgICAgICBpZ25vcmVRdWVyeVByZWZpeDogb3B0cy5pZ25vcmVRdWVyeVByZWZpeCA9PT0gdHJ1ZSxcbiAgICAgICAgaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzOiB0eXBlb2Ygb3B0cy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMgPT09ICdib29sZWFuJyA/IG9wdHMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzIDogZGVmYXVsdHMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzLFxuICAgICAgICBwYXJhbWV0ZXJMaW1pdDogdHlwZW9mIG9wdHMucGFyYW1ldGVyTGltaXQgPT09ICdudW1iZXInID8gb3B0cy5wYXJhbWV0ZXJMaW1pdCA6IGRlZmF1bHRzLnBhcmFtZXRlckxpbWl0LFxuICAgICAgICBwYXJzZUFycmF5czogb3B0cy5wYXJzZUFycmF5cyAhPT0gZmFsc2UsXG4gICAgICAgIHBsYWluT2JqZWN0czogdHlwZW9mIG9wdHMucGxhaW5PYmplY3RzID09PSAnYm9vbGVhbicgPyBvcHRzLnBsYWluT2JqZWN0cyA6IGRlZmF1bHRzLnBsYWluT2JqZWN0cyxcbiAgICAgICAgc3RyaWN0TnVsbEhhbmRsaW5nOiB0eXBlb2Ygb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgPT09ICdib29sZWFuJyA/IG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nIDogZGVmYXVsdHMuc3RyaWN0TnVsbEhhbmRsaW5nXG4gICAgfTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKHN0ciwgb3B0cykge1xuICAgIHZhciBvcHRpb25zID0gbm9ybWFsaXplUGFyc2VPcHRpb25zKG9wdHMpO1xuXG4gICAgaWYgKHN0ciA9PT0gJycgfHwgc3RyID09PSBudWxsIHx8IHR5cGVvZiBzdHIgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHJldHVybiBvcHRpb25zLnBsYWluT2JqZWN0cyA/IE9iamVjdC5jcmVhdGUobnVsbCkgOiB7fTtcbiAgICB9XG5cbiAgICB2YXIgdGVtcE9iaiA9IHR5cGVvZiBzdHIgPT09ICdzdHJpbmcnID8gcGFyc2VWYWx1ZXMoc3RyLCBvcHRpb25zKSA6IHN0cjtcbiAgICB2YXIgb2JqID0gb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG5cbiAgICAvLyBJdGVyYXRlIG92ZXIgdGhlIGtleXMgYW5kIHNldHVwIHRoZSBuZXcgb2JqZWN0XG5cbiAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKHRlbXBPYmopO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwga2V5cy5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIga2V5ID0ga2V5c1tpXTtcbiAgICAgICAgdmFyIG5ld09iaiA9IHBhcnNlS2V5cyhrZXksIHRlbXBPYmpba2V5XSwgb3B0aW9ucywgdHlwZW9mIHN0ciA9PT0gJ3N0cmluZycpO1xuICAgICAgICBvYmogPSB1dGlscy5tZXJnZShvYmosIG5ld09iaiwgb3B0aW9ucyk7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuYWxsb3dTcGFyc2UgPT09IHRydWUpIHtcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICB9XG5cbiAgICByZXR1cm4gdXRpbHMuY29tcGFjdChvYmopO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBzdHJpbmdpZnkgPSByZXF1aXJlKCcuL3N0cmluZ2lmeScpO1xudmFyIHBhcnNlID0gcmVxdWlyZSgnLi9wYXJzZScpO1xudmFyIGZvcm1hdHMgPSByZXF1aXJlKCcuL2Zvcm1hdHMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gICAgZm9ybWF0czogZm9ybWF0cyxcbiAgICBwYXJzZTogcGFyc2UsXG4gICAgc3RyaW5naWZ5OiBzdHJpbmdpZnlcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKipcbiAqIENoZWNrIGlmIHdlJ3JlIHJlcXVpcmVkIHRvIGFkZCBhIHBvcnQgbnVtYmVyLlxuICpcbiAqIEBzZWUgaHR0cHM6Ly91cmwuc3BlYy53aGF0d2cub3JnLyNkZWZhdWx0LXBvcnRcbiAqIEBwYXJhbSB7TnVtYmVyfFN0cmluZ30gcG9ydCBQb3J0IG51bWJlciB3ZSBuZWVkIHRvIGNoZWNrXG4gKiBAcGFyYW0ge1N0cmluZ30gcHJvdG9jb2wgUHJvdG9jb2wgd2UgbmVlZCB0byBjaGVjayBhZ2FpbnN0LlxuICogQHJldHVybnMge0Jvb2xlYW59IElzIGl0IGEgZGVmYXVsdCBwb3J0IGZvciB0aGUgZ2l2ZW4gcHJvdG9jb2xcbiAqIEBhcGkgcHJpdmF0ZVxuICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIHJlcXVpcmVkKHBvcnQsIHByb3RvY29sKSB7XG4gIHByb3RvY29sID0gcHJvdG9jb2wuc3BsaXQoJzonKVswXTtcbiAgcG9ydCA9ICtwb3J0O1xuXG4gIGlmICghcG9ydCkgcmV0dXJuIGZhbHNlO1xuXG4gIHN3aXRjaCAocHJvdG9jb2wpIHtcbiAgICBjYXNlICdodHRwJzpcbiAgICBjYXNlICd3cyc6XG4gICAgcmV0dXJuIHBvcnQgIT09IDgwO1xuXG4gICAgY2FzZSAnaHR0cHMnOlxuICAgIGNhc2UgJ3dzcyc6XG4gICAgcmV0dXJuIHBvcnQgIT09IDQ0MztcblxuICAgIGNhc2UgJ2Z0cCc6XG4gICAgcmV0dXJuIHBvcnQgIT09IDIxO1xuXG4gICAgY2FzZSAnZ29waGVyJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gNzA7XG5cbiAgICBjYXNlICdmaWxlJzpcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICByZXR1cm4gcG9ydCAhPT0gMDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHVuZGVmO1xuXG4vKipcbiAqIERlY29kZSBhIFVSSSBlbmNvZGVkIHN0cmluZy5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gaW5wdXQgVGhlIFVSSSBlbmNvZGVkIHN0cmluZy5cbiAqIEByZXR1cm5zIHtTdHJpbmd8TnVsbH0gVGhlIGRlY29kZWQgc3RyaW5nLlxuICogQGFwaSBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGRlY29kZShpbnB1dCkge1xuICB0cnkge1xuICAgIHJldHVybiBkZWNvZGVVUklDb21wb25lbnQoaW5wdXQucmVwbGFjZSgvXFwrL2csICcgJykpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuLyoqXG4gKiBBdHRlbXB0cyB0byBlbmNvZGUgYSBnaXZlbiBpbnB1dC5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gaW5wdXQgVGhlIHN0cmluZyB0aGF0IG5lZWRzIHRvIGJlIGVuY29kZWQuXG4gKiBAcmV0dXJucyB7U3RyaW5nfE51bGx9IFRoZSBlbmNvZGVkIHN0cmluZy5cbiAqIEBhcGkgcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBlbmNvZGUoaW5wdXQpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZW5jb2RlVVJJQ29tcG9uZW50KGlucHV0KTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbi8qKlxuICogU2ltcGxlIHF1ZXJ5IHN0cmluZyBwYXJzZXIuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IHF1ZXJ5IFRoZSBxdWVyeSBzdHJpbmcgdGhhdCBuZWVkcyB0byBiZSBwYXJzZWQuXG4gKiBAcmV0dXJucyB7T2JqZWN0fVxuICogQGFwaSBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gcXVlcnlzdHJpbmcocXVlcnkpIHtcbiAgdmFyIHBhcnNlciA9IC8oW149PyMmXSspPT8oW14mXSopL2dcbiAgICAsIHJlc3VsdCA9IHt9XG4gICAgLCBwYXJ0O1xuXG4gIHdoaWxlIChwYXJ0ID0gcGFyc2VyLmV4ZWMocXVlcnkpKSB7XG4gICAgdmFyIGtleSA9IGRlY29kZShwYXJ0WzFdKVxuICAgICAgLCB2YWx1ZSA9IGRlY29kZShwYXJ0WzJdKTtcblxuICAgIC8vXG4gICAgLy8gUHJldmVudCBvdmVycmlkaW5nIG9mIGV4aXN0aW5nIHByb3BlcnRpZXMuIFRoaXMgZW5zdXJlcyB0aGF0IGJ1aWxkLWluXG4gICAgLy8gbWV0aG9kcyBsaWtlIGB0b1N0cmluZ2Agb3IgX19wcm90b19fIGFyZSBub3Qgb3ZlcnJpZGVuIGJ5IG1hbGljaW91c1xuICAgIC8vIHF1ZXJ5c3RyaW5ncy5cbiAgICAvL1xuICAgIC8vIEluIHRoZSBjYXNlIGlmIGZhaWxlZCBkZWNvZGluZywgd2Ugd2FudCB0byBvbWl0IHRoZSBrZXkvdmFsdWUgcGFpcnNcbiAgICAvLyBmcm9tIHRoZSByZXN1bHQuXG4gICAgLy9cbiAgICBpZiAoa2V5ID09PSBudWxsIHx8IHZhbHVlID09PSBudWxsIHx8IGtleSBpbiByZXN1bHQpIGNvbnRpbnVlO1xuICAgIHJlc3VsdFtrZXldID0gdmFsdWU7XG4gIH1cblxuICByZXR1cm4gcmVzdWx0O1xufVxuXG4vKipcbiAqIFRyYW5zZm9ybSBhIHF1ZXJ5IHN0cmluZyB0byBhbiBvYmplY3QuXG4gKlxuICogQHBhcmFtIHtPYmplY3R9IG9iaiBPYmplY3QgdGhhdCBzaG91bGQgYmUgdHJhbnNmb3JtZWQuXG4gKiBAcGFyYW0ge1N0cmluZ30gcHJlZml4IE9wdGlvbmFsIHByZWZpeC5cbiAqIEByZXR1cm5zIHtTdHJpbmd9XG4gKiBAYXBpIHB1YmxpY1xuICovXG5mdW5jdGlvbiBxdWVyeXN0cmluZ2lmeShvYmosIHByZWZpeCkge1xuICBwcmVmaXggPSBwcmVmaXggfHwgJyc7XG5cbiAgdmFyIHBhaXJzID0gW11cbiAgICAsIHZhbHVlXG4gICAgLCBrZXk7XG5cbiAgLy9cbiAgLy8gT3B0aW9uYWxseSBwcmVmaXggd2l0aCBhICc/JyBpZiBuZWVkZWRcbiAgLy9cbiAgaWYgKCdzdHJpbmcnICE9PSB0eXBlb2YgcHJlZml4KSBwcmVmaXggPSAnPyc7XG5cbiAgZm9yIChrZXkgaW4gb2JqKSB7XG4gICAgaWYgKGhhcy5jYWxsKG9iaiwga2V5KSkge1xuICAgICAgdmFsdWUgPSBvYmpba2V5XTtcblxuICAgICAgLy9cbiAgICAgIC8vIEVkZ2UgY2FzZXMgd2hlcmUgd2UgYWN0dWFsbHkgd2FudCB0byBlbmNvZGUgdGhlIHZhbHVlIHRvIGFuIGVtcHR5XG4gICAgICAvLyBzdHJpbmcgaW5zdGVhZCBvZiB0aGUgc3RyaW5naWZpZWQgdmFsdWUuXG4gICAgICAvL1xuICAgICAgaWYgKCF2YWx1ZSAmJiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmIHx8IGlzTmFOKHZhbHVlKSkpIHtcbiAgICAgICAgdmFsdWUgPSAnJztcbiAgICAgIH1cblxuICAgICAga2V5ID0gZW5jb2RlKGtleSk7XG4gICAgICB2YWx1ZSA9IGVuY29kZSh2YWx1ZSk7XG5cbiAgICAgIC8vXG4gICAgICAvLyBJZiB3ZSBmYWlsZWQgdG8gZW5jb2RlIHRoZSBzdHJpbmdzLCB3ZSBzaG91bGQgYmFpbCBvdXQgYXMgd2UgZG9uJ3RcbiAgICAgIC8vIHdhbnQgdG8gYWRkIGludmFsaWQgc3RyaW5ncyB0byB0aGUgcXVlcnkuXG4gICAgICAvL1xuICAgICAgaWYgKGtleSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gbnVsbCkgY29udGludWU7XG4gICAgICBwYWlycy5wdXNoKGtleSArJz0nKyB2YWx1ZSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHBhaXJzLmxlbmd0aCA/IHByZWZpeCArIHBhaXJzLmpvaW4oJyYnKSA6ICcnO1xufVxuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuZXhwb3J0cy5zdHJpbmdpZnkgPSBxdWVyeXN0cmluZ2lmeTtcbmV4cG9ydHMucGFyc2UgPSBxdWVyeXN0cmluZztcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciByZXF1aXJlZCA9IHJlcXVpcmUoJ3JlcXVpcmVzLXBvcnQnKVxuICAsIHFzID0gcmVxdWlyZSgncXVlcnlzdHJpbmdpZnknKVxuICAsIGNvbnRyb2xPcldoaXRlc3BhY2UgPSAvXltcXHgwMC1cXHgyMFxcdTAwYTBcXHUxNjgwXFx1MjAwMC1cXHUyMDBhXFx1MjAyOFxcdTIwMjlcXHUyMDJmXFx1MjA1ZlxcdTMwMDBcXHVmZWZmXSsvXG4gICwgQ1JIVExGID0gL1tcXG5cXHJcXHRdL2dcbiAgLCBzbGFzaGVzID0gL15bQS1aYS16XVtBLVphLXowLTkrLS5dKjpcXC9cXC8vXG4gICwgcG9ydCA9IC86XFxkKyQvXG4gICwgcHJvdG9jb2xyZSA9IC9eKFthLXpdW2EtejAtOS4rLV0qOik/KFxcL1xcLyk/KFtcXFxcL10rKT8oW1xcU1xcc10qKS9pXG4gICwgd2luZG93c0RyaXZlTGV0dGVyID0gL15bYS16QS1aXTovO1xuXG4vKipcbiAqIFJlbW92ZSBjb250cm9sIGNoYXJhY3RlcnMgYW5kIHdoaXRlc3BhY2UgZnJvbSB0aGUgYmVnaW5uaW5nIG9mIGEgc3RyaW5nLlxuICpcbiAqIEBwYXJhbSB7T2JqZWN0fFN0cmluZ30gc3RyIFN0cmluZyB0byB0cmltLlxuICogQHJldHVybnMge1N0cmluZ30gQSBuZXcgc3RyaW5nIHJlcHJlc2VudGluZyBgc3RyYCBzdHJpcHBlZCBvZiBjb250cm9sXG4gKiAgICAgY2hhcmFjdGVycyBhbmQgd2hpdGVzcGFjZSBmcm9tIGl0cyBiZWdpbm5pbmcuXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIHRyaW1MZWZ0KHN0cikge1xuICByZXR1cm4gKHN0ciA/IHN0ciA6ICcnKS50b1N0cmluZygpLnJlcGxhY2UoY29udHJvbE9yV2hpdGVzcGFjZSwgJycpO1xufVxuXG4vKipcbiAqIFRoZXNlIGFyZSB0aGUgcGFyc2UgcnVsZXMgZm9yIHRoZSBVUkwgcGFyc2VyLCBpdCBpbmZvcm1zIHRoZSBwYXJzZXJcbiAqIGFib3V0OlxuICpcbiAqIDAuIFRoZSBjaGFyIGl0IE5lZWRzIHRvIHBhcnNlLCBpZiBpdCdzIGEgc3RyaW5nIGl0IHNob3VsZCBiZSBkb25lIHVzaW5nXG4gKiAgICBpbmRleE9mLCBSZWdFeHAgdXNpbmcgZXhlYyBhbmQgTmFOIG1lYW5zIHNldCBhcyBjdXJyZW50IHZhbHVlLlxuICogMS4gVGhlIHByb3BlcnR5IHdlIHNob3VsZCBzZXQgd2hlbiBwYXJzaW5nIHRoaXMgdmFsdWUuXG4gKiAyLiBJbmRpY2F0aW9uIGlmIGl0J3MgYmFja3dhcmRzIG9yIGZvcndhcmQgcGFyc2luZywgd2hlbiBzZXQgYXMgbnVtYmVyIGl0J3NcbiAqICAgIHRoZSB2YWx1ZSBvZiBleHRyYSBjaGFycyB0aGF0IHNob3VsZCBiZSBzcGxpdCBvZmYuXG4gKiAzLiBJbmhlcml0IGZyb20gbG9jYXRpb24gaWYgbm9uIGV4aXN0aW5nIGluIHRoZSBwYXJzZXIuXG4gKiA0LiBgdG9Mb3dlckNhc2VgIHRoZSByZXN1bHRpbmcgdmFsdWUuXG4gKi9cbnZhciBydWxlcyA9IFtcbiAgWycjJywgJ2hhc2gnXSwgICAgICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGJhY2suXG4gIFsnPycsICdxdWVyeSddLCAgICAgICAgICAgICAgICAgICAgICAgLy8gRXh0cmFjdCBmcm9tIHRoZSBiYWNrLlxuICBmdW5jdGlvbiBzYW5pdGl6ZShhZGRyZXNzLCB1cmwpIHsgICAgIC8vIFNhbml0aXplIHdoYXQgaXMgbGVmdCBvZiB0aGUgYWRkcmVzc1xuICAgIHJldHVybiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSA/IGFkZHJlc3MucmVwbGFjZSgvXFxcXC9nLCAnLycpIDogYWRkcmVzcztcbiAgfSxcbiAgWycvJywgJ3BhdGhuYW1lJ10sICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGJhY2suXG4gIFsnQCcsICdhdXRoJywgMV0sICAgICAgICAgICAgICAgICAgICAgLy8gRXh0cmFjdCBmcm9tIHRoZSBmcm9udC5cbiAgW05hTiwgJ2hvc3QnLCB1bmRlZmluZWQsIDEsIDFdLCAgICAgICAvLyBTZXQgbGVmdCBvdmVyIHZhbHVlLlxuICBbLzooXFxkKikkLywgJ3BvcnQnLCB1bmRlZmluZWQsIDFdLCAgICAvLyBSZWdFeHAgdGhlIGJhY2suXG4gIFtOYU4sICdob3N0bmFtZScsIHVuZGVmaW5lZCwgMSwgMV0gICAgLy8gU2V0IGxlZnQgb3Zlci5cbl07XG5cbi8qKlxuICogVGhlc2UgcHJvcGVydGllcyBzaG91bGQgbm90IGJlIGNvcGllZCBvciBpbmhlcml0ZWQgZnJvbS4gVGhpcyBpcyBvbmx5IG5lZWRlZFxuICogZm9yIGFsbCBub24gYmxvYiBVUkwncyBhcyBhIGJsb2IgVVJMIGRvZXMgbm90IGluY2x1ZGUgYSBoYXNoLCBvbmx5IHRoZVxuICogb3JpZ2luLlxuICpcbiAqIEB0eXBlIHtPYmplY3R9XG4gKiBAcHJpdmF0ZVxuICovXG52YXIgaWdub3JlID0geyBoYXNoOiAxLCBxdWVyeTogMSB9O1xuXG4vKipcbiAqIFRoZSBsb2NhdGlvbiBvYmplY3QgZGlmZmVycyB3aGVuIHlvdXIgY29kZSBpcyBsb2FkZWQgdGhyb3VnaCBhIG5vcm1hbCBwYWdlLFxuICogV29ya2VyIG9yIHRocm91Z2ggYSB3b3JrZXIgdXNpbmcgYSBibG9iLiBBbmQgd2l0aCB0aGUgYmxvYmJsZSBiZWdpbnMgdGhlXG4gKiB0cm91YmxlIGFzIHRoZSBsb2NhdGlvbiBvYmplY3Qgd2lsbCBjb250YWluIHRoZSBVUkwgb2YgdGhlIGJsb2IsIG5vdCB0aGVcbiAqIGxvY2F0aW9uIG9mIHRoZSBwYWdlIHdoZXJlIG91ciBjb2RlIGlzIGxvYWRlZCBpbi4gVGhlIGFjdHVhbCBvcmlnaW4gaXNcbiAqIGVuY29kZWQgaW4gdGhlIGBwYXRobmFtZWAgc28gd2UgY2FuIHRoYW5rZnVsbHkgZ2VuZXJhdGUgYSBnb29kIFwiZGVmYXVsdFwiXG4gKiBsb2NhdGlvbiBmcm9tIGl0IHNvIHdlIGNhbiBnZW5lcmF0ZSBwcm9wZXIgcmVsYXRpdmUgVVJMJ3MgYWdhaW4uXG4gKlxuICogQHBhcmFtIHtPYmplY3R8U3RyaW5nfSBsb2MgT3B0aW9uYWwgZGVmYXVsdCBsb2NhdGlvbiBvYmplY3QuXG4gKiBAcmV0dXJucyB7T2JqZWN0fSBsb2xjYXRpb24gb2JqZWN0LlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBsb2xjYXRpb24obG9jKSB7XG4gIHZhciBnbG9iYWxWYXI7XG5cbiAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnKSBnbG9iYWxWYXIgPSB3aW5kb3c7XG4gIGVsc2UgaWYgKHR5cGVvZiBnbG9iYWwgIT09ICd1bmRlZmluZWQnKSBnbG9iYWxWYXIgPSBnbG9iYWw7XG4gIGVsc2UgaWYgKHR5cGVvZiBzZWxmICE9PSAndW5kZWZpbmVkJykgZ2xvYmFsVmFyID0gc2VsZjtcbiAgZWxzZSBnbG9iYWxWYXIgPSB7fTtcblxuICB2YXIgbG9jYXRpb24gPSBnbG9iYWxWYXIubG9jYXRpb24gfHwge307XG4gIGxvYyA9IGxvYyB8fCBsb2NhdGlvbjtcblxuICB2YXIgZmluYWxkZXN0aW5hdGlvbiA9IHt9XG4gICAgLCB0eXBlID0gdHlwZW9mIGxvY1xuICAgICwga2V5O1xuXG4gIGlmICgnYmxvYjonID09PSBsb2MucHJvdG9jb2wpIHtcbiAgICBmaW5hbGRlc3RpbmF0aW9uID0gbmV3IFVybCh1bmVzY2FwZShsb2MucGF0aG5hbWUpLCB7fSk7XG4gIH0gZWxzZSBpZiAoJ3N0cmluZycgPT09IHR5cGUpIHtcbiAgICBmaW5hbGRlc3RpbmF0aW9uID0gbmV3IFVybChsb2MsIHt9KTtcbiAgICBmb3IgKGtleSBpbiBpZ25vcmUpIGRlbGV0ZSBmaW5hbGRlc3RpbmF0aW9uW2tleV07XG4gIH0gZWxzZSBpZiAoJ29iamVjdCcgPT09IHR5cGUpIHtcbiAgICBmb3IgKGtleSBpbiBsb2MpIHtcbiAgICAgIGlmIChrZXkgaW4gaWdub3JlKSBjb250aW51ZTtcbiAgICAgIGZpbmFsZGVzdGluYXRpb25ba2V5XSA9IGxvY1trZXldO1xuICAgIH1cblxuICAgIGlmIChmaW5hbGRlc3RpbmF0aW9uLnNsYXNoZXMgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZmluYWxkZXN0aW5hdGlvbi5zbGFzaGVzID0gc2xhc2hlcy50ZXN0KGxvYy5ocmVmKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmluYWxkZXN0aW5hdGlvbjtcbn1cblxuLyoqXG4gKiBDaGVjayB3aGV0aGVyIGEgcHJvdG9jb2wgc2NoZW1lIGlzIHNwZWNpYWwuXG4gKlxuICogQHBhcmFtIHtTdHJpbmd9IFRoZSBwcm90b2NvbCBzY2hlbWUgb2YgdGhlIFVSTFxuICogQHJldHVybiB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBwcm90b2NvbCBzY2hlbWUgaXMgc3BlY2lhbCwgZWxzZSBgZmFsc2VgXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBpc1NwZWNpYWwoc2NoZW1lKSB7XG4gIHJldHVybiAoXG4gICAgc2NoZW1lID09PSAnZmlsZTonIHx8XG4gICAgc2NoZW1lID09PSAnZnRwOicgfHxcbiAgICBzY2hlbWUgPT09ICdodHRwOicgfHxcbiAgICBzY2hlbWUgPT09ICdodHRwczonIHx8XG4gICAgc2NoZW1lID09PSAnd3M6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ3dzczonXG4gICk7XG59XG5cbi8qKlxuICogQHR5cGVkZWYgUHJvdG9jb2xFeHRyYWN0XG4gKiBAdHlwZSBPYmplY3RcbiAqIEBwcm9wZXJ0eSB7U3RyaW5nfSBwcm90b2NvbCBQcm90b2NvbCBtYXRjaGVkIGluIHRoZSBVUkwsIGluIGxvd2VyY2FzZS5cbiAqIEBwcm9wZXJ0eSB7Qm9vbGVhbn0gc2xhc2hlcyBgdHJ1ZWAgaWYgcHJvdG9jb2wgaXMgZm9sbG93ZWQgYnkgXCIvL1wiLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHJvcGVydHkge1N0cmluZ30gcmVzdCBSZXN0IG9mIHRoZSBVUkwgdGhhdCBpcyBub3QgcGFydCBvZiB0aGUgcHJvdG9jb2wuXG4gKi9cblxuLyoqXG4gKiBFeHRyYWN0IHByb3RvY29sIGluZm9ybWF0aW9uIGZyb20gYSBVUkwgd2l0aC93aXRob3V0IGRvdWJsZSBzbGFzaCAoXCIvL1wiKS5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gYWRkcmVzcyBVUkwgd2Ugd2FudCB0byBleHRyYWN0IGZyb20uXG4gKiBAcGFyYW0ge09iamVjdH0gbG9jYXRpb25cbiAqIEByZXR1cm4ge1Byb3RvY29sRXh0cmFjdH0gRXh0cmFjdGVkIGluZm9ybWF0aW9uLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gZXh0cmFjdFByb3RvY29sKGFkZHJlc3MsIGxvY2F0aW9uKSB7XG4gIGFkZHJlc3MgPSB0cmltTGVmdChhZGRyZXNzKTtcbiAgYWRkcmVzcyA9IGFkZHJlc3MucmVwbGFjZShDUkhUTEYsICcnKTtcbiAgbG9jYXRpb24gPSBsb2NhdGlvbiB8fCB7fTtcblxuICB2YXIgbWF0Y2ggPSBwcm90b2NvbHJlLmV4ZWMoYWRkcmVzcyk7XG4gIHZhciBwcm90b2NvbCA9IG1hdGNoWzFdID8gbWF0Y2hbMV0udG9Mb3dlckNhc2UoKSA6ICcnO1xuICB2YXIgZm9yd2FyZFNsYXNoZXMgPSAhIW1hdGNoWzJdO1xuICB2YXIgb3RoZXJTbGFzaGVzID0gISFtYXRjaFszXTtcbiAgdmFyIHNsYXNoZXNDb3VudCA9IDA7XG4gIHZhciByZXN0O1xuXG4gIGlmIChmb3J3YXJkU2xhc2hlcykge1xuICAgIGlmIChvdGhlclNsYXNoZXMpIHtcbiAgICAgIHJlc3QgPSBtYXRjaFsyXSArIG1hdGNoWzNdICsgbWF0Y2hbNF07XG4gICAgICBzbGFzaGVzQ291bnQgPSBtYXRjaFsyXS5sZW5ndGggKyBtYXRjaFszXS5sZW5ndGg7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlc3QgPSBtYXRjaFsyXSArIG1hdGNoWzRdO1xuICAgICAgc2xhc2hlc0NvdW50ID0gbWF0Y2hbMl0ubGVuZ3RoO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBpZiAob3RoZXJTbGFzaGVzKSB7XG4gICAgICByZXN0ID0gbWF0Y2hbM10gKyBtYXRjaFs0XTtcbiAgICAgIHNsYXNoZXNDb3VudCA9IG1hdGNoWzNdLmxlbmd0aDtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzdCA9IG1hdGNoWzRdXG4gICAgfVxuICB9XG5cbiAgaWYgKHByb3RvY29sID09PSAnZmlsZTonKSB7XG4gICAgaWYgKHNsYXNoZXNDb3VudCA+PSAyKSB7XG4gICAgICByZXN0ID0gcmVzdC5zbGljZSgyKTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoaXNTcGVjaWFsKHByb3RvY29sKSkge1xuICAgIHJlc3QgPSBtYXRjaFs0XTtcbiAgfSBlbHNlIGlmIChwcm90b2NvbCkge1xuICAgIGlmIChmb3J3YXJkU2xhc2hlcykge1xuICAgICAgcmVzdCA9IHJlc3Quc2xpY2UoMik7XG4gICAgfVxuICB9IGVsc2UgaWYgKHNsYXNoZXNDb3VudCA+PSAyICYmIGlzU3BlY2lhbChsb2NhdGlvbi5wcm90b2NvbCkpIHtcbiAgICByZXN0ID0gbWF0Y2hbNF07XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHByb3RvY29sOiBwcm90b2NvbCxcbiAgICBzbGFzaGVzOiBmb3J3YXJkU2xhc2hlcyB8fCBpc1NwZWNpYWwocHJvdG9jb2wpLFxuICAgIHNsYXNoZXNDb3VudDogc2xhc2hlc0NvdW50LFxuICAgIHJlc3Q6IHJlc3RcbiAgfTtcbn1cblxuLyoqXG4gKiBSZXNvbHZlIGEgcmVsYXRpdmUgVVJMIHBhdGhuYW1lIGFnYWluc3QgYSBiYXNlIFVSTCBwYXRobmFtZS5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gcmVsYXRpdmUgUGF0aG5hbWUgb2YgdGhlIHJlbGF0aXZlIFVSTC5cbiAqIEBwYXJhbSB7U3RyaW5nfSBiYXNlIFBhdGhuYW1lIG9mIHRoZSBiYXNlIFVSTC5cbiAqIEByZXR1cm4ge1N0cmluZ30gUmVzb2x2ZWQgcGF0aG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiByZXNvbHZlKHJlbGF0aXZlLCBiYXNlKSB7XG4gIGlmIChyZWxhdGl2ZSA9PT0gJycpIHJldHVybiBiYXNlO1xuXG4gIHZhciBwYXRoID0gKGJhc2UgfHwgJy8nKS5zcGxpdCgnLycpLnNsaWNlKDAsIC0xKS5jb25jYXQocmVsYXRpdmUuc3BsaXQoJy8nKSlcbiAgICAsIGkgPSBwYXRoLmxlbmd0aFxuICAgICwgbGFzdCA9IHBhdGhbaSAtIDFdXG4gICAgLCB1bnNoaWZ0ID0gZmFsc2VcbiAgICAsIHVwID0gMDtcblxuICB3aGlsZSAoaS0tKSB7XG4gICAgaWYgKHBhdGhbaV0gPT09ICcuJykge1xuICAgICAgcGF0aC5zcGxpY2UoaSwgMSk7XG4gICAgfSBlbHNlIGlmIChwYXRoW2ldID09PSAnLi4nKSB7XG4gICAgICBwYXRoLnNwbGljZShpLCAxKTtcbiAgICAgIHVwKys7XG4gICAgfSBlbHNlIGlmICh1cCkge1xuICAgICAgaWYgKGkgPT09IDApIHVuc2hpZnQgPSB0cnVlO1xuICAgICAgcGF0aC5zcGxpY2UoaSwgMSk7XG4gICAgICB1cC0tO1xuICAgIH1cbiAgfVxuXG4gIGlmICh1bnNoaWZ0KSBwYXRoLnVuc2hpZnQoJycpO1xuICBpZiAobGFzdCA9PT0gJy4nIHx8IGxhc3QgPT09ICcuLicpIHBhdGgucHVzaCgnJyk7XG5cbiAgcmV0dXJuIHBhdGguam9pbignLycpO1xufVxuXG4vKipcbiAqIFRoZSBhY3R1YWwgVVJMIGluc3RhbmNlLiBJbnN0ZWFkIG9mIHJldHVybmluZyBhbiBvYmplY3Qgd2UndmUgb3B0ZWQtaW4gdG9cbiAqIGNyZWF0ZSBhbiBhY3R1YWwgY29uc3RydWN0b3IgYXMgaXQncyBtdWNoIG1vcmUgbWVtb3J5IGVmZmljaWVudCBhbmRcbiAqIGZhc3RlciBhbmQgaXQgcGxlYXNlcyBteSBPQ0QuXG4gKlxuICogSXQgaXMgd29ydGggbm90aW5nIHRoYXQgd2Ugc2hvdWxkIG5vdCB1c2UgYFVSTGAgYXMgY2xhc3MgbmFtZSB0byBwcmV2ZW50XG4gKiBjbGFzaGVzIHdpdGggdGhlIGdsb2JhbCBVUkwgaW5zdGFuY2UgdGhhdCBnb3QgaW50cm9kdWNlZCBpbiBicm93c2Vycy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwYXJhbSB7U3RyaW5nfSBhZGRyZXNzIFVSTCB3ZSB3YW50IHRvIHBhcnNlLlxuICogQHBhcmFtIHtPYmplY3R8U3RyaW5nfSBbbG9jYXRpb25dIExvY2F0aW9uIGRlZmF1bHRzIGZvciByZWxhdGl2ZSBwYXRocy5cbiAqIEBwYXJhbSB7Qm9vbGVhbnxGdW5jdGlvbn0gW3BhcnNlcl0gUGFyc2VyIGZvciB0aGUgcXVlcnkgc3RyaW5nLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gVXJsKGFkZHJlc3MsIGxvY2F0aW9uLCBwYXJzZXIpIHtcbiAgYWRkcmVzcyA9IHRyaW1MZWZ0KGFkZHJlc3MpO1xuICBhZGRyZXNzID0gYWRkcmVzcy5yZXBsYWNlKENSSFRMRiwgJycpO1xuXG4gIGlmICghKHRoaXMgaW5zdGFuY2VvZiBVcmwpKSB7XG4gICAgcmV0dXJuIG5ldyBVcmwoYWRkcmVzcywgbG9jYXRpb24sIHBhcnNlcik7XG4gIH1cblxuICB2YXIgcmVsYXRpdmUsIGV4dHJhY3RlZCwgcGFyc2UsIGluc3RydWN0aW9uLCBpbmRleCwga2V5XG4gICAgLCBpbnN0cnVjdGlvbnMgPSBydWxlcy5zbGljZSgpXG4gICAgLCB0eXBlID0gdHlwZW9mIGxvY2F0aW9uXG4gICAgLCB1cmwgPSB0aGlzXG4gICAgLCBpID0gMDtcblxuICAvL1xuICAvLyBUaGUgZm9sbG93aW5nIGlmIHN0YXRlbWVudHMgYWxsb3dzIHRoaXMgbW9kdWxlIHR3byBoYXZlIGNvbXBhdGliaWxpdHkgd2l0aFxuICAvLyAyIGRpZmZlcmVudCBBUEk6XG4gIC8vXG4gIC8vIDEuIE5vZGUuanMncyBgdXJsLnBhcnNlYCBhcGkgd2hpY2ggYWNjZXB0cyBhIFVSTCwgYm9vbGVhbiBhcyBhcmd1bWVudHNcbiAgLy8gICAgd2hlcmUgdGhlIGJvb2xlYW4gaW5kaWNhdGVzIHRoYXQgdGhlIHF1ZXJ5IHN0cmluZyBzaG91bGQgYWxzbyBiZSBwYXJzZWQuXG4gIC8vXG4gIC8vIDIuIFRoZSBgVVJMYCBpbnRlcmZhY2Ugb2YgdGhlIGJyb3dzZXIgd2hpY2ggYWNjZXB0cyBhIFVSTCwgb2JqZWN0IGFzXG4gIC8vICAgIGFyZ3VtZW50cy4gVGhlIHN1cHBsaWVkIG9iamVjdCB3aWxsIGJlIHVzZWQgYXMgZGVmYXVsdCB2YWx1ZXMgLyBmYWxsLWJhY2tcbiAgLy8gICAgZm9yIHJlbGF0aXZlIHBhdGhzLlxuICAvL1xuICBpZiAoJ29iamVjdCcgIT09IHR5cGUgJiYgJ3N0cmluZycgIT09IHR5cGUpIHtcbiAgICBwYXJzZXIgPSBsb2NhdGlvbjtcbiAgICBsb2NhdGlvbiA9IG51bGw7XG4gIH1cblxuICBpZiAocGFyc2VyICYmICdmdW5jdGlvbicgIT09IHR5cGVvZiBwYXJzZXIpIHBhcnNlciA9IHFzLnBhcnNlO1xuXG4gIGxvY2F0aW9uID0gbG9sY2F0aW9uKGxvY2F0aW9uKTtcblxuICAvL1xuICAvLyBFeHRyYWN0IHByb3RvY29sIGluZm9ybWF0aW9uIGJlZm9yZSBydW5uaW5nIHRoZSBpbnN0cnVjdGlvbnMuXG4gIC8vXG4gIGV4dHJhY3RlZCA9IGV4dHJhY3RQcm90b2NvbChhZGRyZXNzIHx8ICcnLCBsb2NhdGlvbik7XG4gIHJlbGF0aXZlID0gIWV4dHJhY3RlZC5wcm90b2NvbCAmJiAhZXh0cmFjdGVkLnNsYXNoZXM7XG4gIHVybC5zbGFzaGVzID0gZXh0cmFjdGVkLnNsYXNoZXMgfHwgcmVsYXRpdmUgJiYgbG9jYXRpb24uc2xhc2hlcztcbiAgdXJsLnByb3RvY29sID0gZXh0cmFjdGVkLnByb3RvY29sIHx8IGxvY2F0aW9uLnByb3RvY29sIHx8ICcnO1xuICBhZGRyZXNzID0gZXh0cmFjdGVkLnJlc3Q7XG5cbiAgLy9cbiAgLy8gV2hlbiB0aGUgYXV0aG9yaXR5IGNvbXBvbmVudCBpcyBhYnNlbnQgdGhlIFVSTCBzdGFydHMgd2l0aCBhIHBhdGhcbiAgLy8gY29tcG9uZW50LlxuICAvL1xuICBpZiAoXG4gICAgZXh0cmFjdGVkLnByb3RvY29sID09PSAnZmlsZTonICYmIChcbiAgICAgIGV4dHJhY3RlZC5zbGFzaGVzQ291bnQgIT09IDIgfHwgd2luZG93c0RyaXZlTGV0dGVyLnRlc3QoYWRkcmVzcykpIHx8XG4gICAgKCFleHRyYWN0ZWQuc2xhc2hlcyAmJlxuICAgICAgKGV4dHJhY3RlZC5wcm90b2NvbCB8fFxuICAgICAgICBleHRyYWN0ZWQuc2xhc2hlc0NvdW50IDwgMiB8fFxuICAgICAgICAhaXNTcGVjaWFsKHVybC5wcm90b2NvbCkpKVxuICApIHtcbiAgICBpbnN0cnVjdGlvbnNbM10gPSBbLyguKikvLCAncGF0aG5hbWUnXTtcbiAgfVxuXG4gIGZvciAoOyBpIDwgaW5zdHJ1Y3Rpb25zLmxlbmd0aDsgaSsrKSB7XG4gICAgaW5zdHJ1Y3Rpb24gPSBpbnN0cnVjdGlvbnNbaV07XG5cbiAgICBpZiAodHlwZW9mIGluc3RydWN0aW9uID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBhZGRyZXNzID0gaW5zdHJ1Y3Rpb24oYWRkcmVzcywgdXJsKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIHBhcnNlID0gaW5zdHJ1Y3Rpb25bMF07XG4gICAga2V5ID0gaW5zdHJ1Y3Rpb25bMV07XG5cbiAgICBpZiAocGFyc2UgIT09IHBhcnNlKSB7XG4gICAgICB1cmxba2V5XSA9IGFkZHJlc3M7XG4gICAgfSBlbHNlIGlmICgnc3RyaW5nJyA9PT0gdHlwZW9mIHBhcnNlKSB7XG4gICAgICBpbmRleCA9IHBhcnNlID09PSAnQCdcbiAgICAgICAgPyBhZGRyZXNzLmxhc3RJbmRleE9mKHBhcnNlKVxuICAgICAgICA6IGFkZHJlc3MuaW5kZXhPZihwYXJzZSk7XG5cbiAgICAgIGlmICh+aW5kZXgpIHtcbiAgICAgICAgaWYgKCdudW1iZXInID09PSB0eXBlb2YgaW5zdHJ1Y3Rpb25bMl0pIHtcbiAgICAgICAgICB1cmxba2V5XSA9IGFkZHJlc3Muc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgICAgIGFkZHJlc3MgPSBhZGRyZXNzLnNsaWNlKGluZGV4ICsgaW5zdHJ1Y3Rpb25bMl0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHVybFtrZXldID0gYWRkcmVzcy5zbGljZShpbmRleCk7XG4gICAgICAgICAgYWRkcmVzcyA9IGFkZHJlc3Muc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICgoaW5kZXggPSBwYXJzZS5leGVjKGFkZHJlc3MpKSkge1xuICAgICAgdXJsW2tleV0gPSBpbmRleFsxXTtcbiAgICAgIGFkZHJlc3MgPSBhZGRyZXNzLnNsaWNlKDAsIGluZGV4LmluZGV4KTtcbiAgICB9XG5cbiAgICB1cmxba2V5XSA9IHVybFtrZXldIHx8IChcbiAgICAgIHJlbGF0aXZlICYmIGluc3RydWN0aW9uWzNdID8gbG9jYXRpb25ba2V5XSB8fCAnJyA6ICcnXG4gICAgKTtcblxuICAgIC8vXG4gICAgLy8gSG9zdG5hbWUsIGhvc3QgYW5kIHByb3RvY29sIHNob3VsZCBiZSBsb3dlcmNhc2VkIHNvIHRoZXkgY2FuIGJlIHVzZWQgdG9cbiAgICAvLyBjcmVhdGUgYSBwcm9wZXIgYG9yaWdpbmAuXG4gICAgLy9cbiAgICBpZiAoaW5zdHJ1Y3Rpb25bNF0pIHVybFtrZXldID0gdXJsW2tleV0udG9Mb3dlckNhc2UoKTtcbiAgfVxuXG4gIC8vXG4gIC8vIEFsc28gcGFyc2UgdGhlIHN1cHBsaWVkIHF1ZXJ5IHN0cmluZyBpbiB0byBhbiBvYmplY3QuIElmIHdlJ3JlIHN1cHBsaWVkXG4gIC8vIHdpdGggYSBjdXN0b20gcGFyc2VyIGFzIGZ1bmN0aW9uIHVzZSB0aGF0IGluc3RlYWQgb2YgdGhlIGRlZmF1bHQgYnVpbGQtaW5cbiAgLy8gcGFyc2VyLlxuICAvL1xuICBpZiAocGFyc2VyKSB1cmwucXVlcnkgPSBwYXJzZXIodXJsLnF1ZXJ5KTtcblxuICAvL1xuICAvLyBJZiB0aGUgVVJMIGlzIHJlbGF0aXZlLCByZXNvbHZlIHRoZSBwYXRobmFtZSBhZ2FpbnN0IHRoZSBiYXNlIFVSTC5cbiAgLy9cbiAgaWYgKFxuICAgICAgcmVsYXRpdmVcbiAgICAmJiBsb2NhdGlvbi5zbGFzaGVzXG4gICAgJiYgdXJsLnBhdGhuYW1lLmNoYXJBdCgwKSAhPT0gJy8nXG4gICAgJiYgKHVybC5wYXRobmFtZSAhPT0gJycgfHwgbG9jYXRpb24ucGF0aG5hbWUgIT09ICcnKVxuICApIHtcbiAgICB1cmwucGF0aG5hbWUgPSByZXNvbHZlKHVybC5wYXRobmFtZSwgbG9jYXRpb24ucGF0aG5hbWUpO1xuICB9XG5cbiAgLy9cbiAgLy8gRGVmYXVsdCB0byBhIC8gZm9yIHBhdGhuYW1lIGlmIG5vbmUgZXhpc3RzLiBUaGlzIG5vcm1hbGl6ZXMgdGhlIFVSTFxuICAvLyB0byBhbHdheXMgaGF2ZSBhIC9cbiAgLy9cbiAgaWYgKHVybC5wYXRobmFtZS5jaGFyQXQoMCkgIT09ICcvJyAmJiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSkge1xuICAgIHVybC5wYXRobmFtZSA9ICcvJyArIHVybC5wYXRobmFtZTtcbiAgfVxuXG4gIC8vXG4gIC8vIFdlIHNob3VsZCBub3QgYWRkIHBvcnQgbnVtYmVycyBpZiB0aGV5IGFyZSBhbHJlYWR5IHRoZSBkZWZhdWx0IHBvcnQgbnVtYmVyXG4gIC8vIGZvciBhIGdpdmVuIHByb3RvY29sLiBBcyB0aGUgaG9zdCBhbHNvIGNvbnRhaW5zIHRoZSBwb3J0IG51bWJlciB3ZSdyZSBnb2luZ1xuICAvLyBvdmVycmlkZSBpdCB3aXRoIHRoZSBob3N0bmFtZSB3aGljaCBjb250YWlucyBubyBwb3J0IG51bWJlci5cbiAgLy9cbiAgaWYgKCFyZXF1aXJlZCh1cmwucG9ydCwgdXJsLnByb3RvY29sKSkge1xuICAgIHVybC5ob3N0ID0gdXJsLmhvc3RuYW1lO1xuICAgIHVybC5wb3J0ID0gJyc7XG4gIH1cblxuICAvL1xuICAvLyBQYXJzZSBkb3duIHRoZSBgYXV0aGAgZm9yIHRoZSB1c2VybmFtZSBhbmQgcGFzc3dvcmQuXG4gIC8vXG4gIHVybC51c2VybmFtZSA9IHVybC5wYXNzd29yZCA9ICcnO1xuXG4gIGlmICh1cmwuYXV0aCkge1xuICAgIGluZGV4ID0gdXJsLmF1dGguaW5kZXhPZignOicpO1xuXG4gICAgaWYgKH5pbmRleCkge1xuICAgICAgdXJsLnVzZXJuYW1lID0gdXJsLmF1dGguc2xpY2UoMCwgaW5kZXgpO1xuICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwudXNlcm5hbWUpKTtcblxuICAgICAgdXJsLnBhc3N3b3JkID0gdXJsLmF1dGguc2xpY2UoaW5kZXggKyAxKTtcbiAgICAgIHVybC5wYXNzd29yZCA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLnBhc3N3b3JkKSlcbiAgICB9IGVsc2Uge1xuICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwuYXV0aCkpO1xuICAgIH1cblxuICAgIHVybC5hdXRoID0gdXJsLnBhc3N3b3JkID8gdXJsLnVzZXJuYW1lICsnOicrIHVybC5wYXNzd29yZCA6IHVybC51c2VybmFtZTtcbiAgfVxuXG4gIHVybC5vcmlnaW4gPSB1cmwucHJvdG9jb2wgIT09ICdmaWxlOicgJiYgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgJiYgdXJsLmhvc3RcbiAgICA/IHVybC5wcm90b2NvbCArJy8vJysgdXJsLmhvc3RcbiAgICA6ICdudWxsJztcblxuICAvL1xuICAvLyBUaGUgaHJlZiBpcyBqdXN0IHRoZSBjb21waWxlZCByZXN1bHQuXG4gIC8vXG4gIHVybC5ocmVmID0gdXJsLnRvU3RyaW5nKCk7XG59XG5cbi8qKlxuICogVGhpcyBpcyBjb252ZW5pZW5jZSBtZXRob2QgZm9yIGNoYW5naW5nIHByb3BlcnRpZXMgaW4gdGhlIFVSTCBpbnN0YW5jZSB0b1xuICogaW5zdXJlIHRoYXQgdGhleSBhbGwgcHJvcGFnYXRlIGNvcnJlY3RseS5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gcGFydCAgICAgICAgICBQcm9wZXJ0eSB3ZSBuZWVkIHRvIGFkanVzdC5cbiAqIEBwYXJhbSB7TWl4ZWR9IHZhbHVlICAgICAgICAgIFRoZSBuZXdseSBhc3NpZ25lZCB2YWx1ZS5cbiAqIEBwYXJhbSB7Qm9vbGVhbnxGdW5jdGlvbn0gZm4gIFdoZW4gc2V0dGluZyB0aGUgcXVlcnksIGl0IHdpbGwgYmUgdGhlIGZ1bmN0aW9uXG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1c2VkIHRvIHBhcnNlIHRoZSBxdWVyeS5cbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFdoZW4gc2V0dGluZyB0aGUgcHJvdG9jb2wsIGRvdWJsZSBzbGFzaCB3aWxsIGJlXG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZW1vdmVkIGZyb20gdGhlIGZpbmFsIHVybCBpZiBpdCBpcyB0cnVlLlxuICogQHJldHVybnMge1VSTH0gVVJMIGluc3RhbmNlIGZvciBjaGFpbmluZy5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gc2V0KHBhcnQsIHZhbHVlLCBmbikge1xuICB2YXIgdXJsID0gdGhpcztcblxuICBzd2l0Y2ggKHBhcnQpIHtcbiAgICBjYXNlICdxdWVyeSc6XG4gICAgICBpZiAoJ3N0cmluZycgPT09IHR5cGVvZiB2YWx1ZSAmJiB2YWx1ZS5sZW5ndGgpIHtcbiAgICAgICAgdmFsdWUgPSAoZm4gfHwgcXMucGFyc2UpKHZhbHVlKTtcbiAgICAgIH1cblxuICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3BvcnQnOlxuICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG5cbiAgICAgIGlmICghcmVxdWlyZWQodmFsdWUsIHVybC5wcm90b2NvbCkpIHtcbiAgICAgICAgdXJsLmhvc3QgPSB1cmwuaG9zdG5hbWU7XG4gICAgICAgIHVybFtwYXJ0XSA9ICcnO1xuICAgICAgfSBlbHNlIGlmICh2YWx1ZSkge1xuICAgICAgICB1cmwuaG9zdCA9IHVybC5ob3N0bmFtZSArJzonKyB2YWx1ZTtcbiAgICAgIH1cblxuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdob3N0bmFtZSc6XG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcblxuICAgICAgaWYgKHVybC5wb3J0KSB2YWx1ZSArPSAnOicrIHVybC5wb3J0O1xuICAgICAgdXJsLmhvc3QgPSB2YWx1ZTtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAnaG9zdCc6XG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcblxuICAgICAgaWYgKHBvcnQudGVzdCh2YWx1ZSkpIHtcbiAgICAgICAgdmFsdWUgPSB2YWx1ZS5zcGxpdCgnOicpO1xuICAgICAgICB1cmwucG9ydCA9IHZhbHVlLnBvcCgpO1xuICAgICAgICB1cmwuaG9zdG5hbWUgPSB2YWx1ZS5qb2luKCc6Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB1cmwuaG9zdG5hbWUgPSB2YWx1ZTtcbiAgICAgICAgdXJsLnBvcnQgPSAnJztcbiAgICAgIH1cblxuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdwcm90b2NvbCc6XG4gICAgICB1cmwucHJvdG9jb2wgPSB2YWx1ZS50b0xvd2VyQ2FzZSgpO1xuICAgICAgdXJsLnNsYXNoZXMgPSAhZm47XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3BhdGhuYW1lJzpcbiAgICBjYXNlICdoYXNoJzpcbiAgICAgIGlmICh2YWx1ZSkge1xuICAgICAgICB2YXIgY2hhciA9IHBhcnQgPT09ICdwYXRobmFtZScgPyAnLycgOiAnIyc7XG4gICAgICAgIHVybFtwYXJ0XSA9IHZhbHVlLmNoYXJBdCgwKSAhPT0gY2hhciA/IGNoYXIgKyB2YWx1ZSA6IHZhbHVlO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdXJsW3BhcnRdID0gdmFsdWU7XG4gICAgICB9XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3VzZXJuYW1lJzpcbiAgICBjYXNlICdwYXNzd29yZCc6XG4gICAgICB1cmxbcGFydF0gPSBlbmNvZGVVUklDb21wb25lbnQodmFsdWUpO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdhdXRoJzpcbiAgICAgIHZhciBpbmRleCA9IHZhbHVlLmluZGV4T2YoJzonKTtcblxuICAgICAgaWYgKH5pbmRleCkge1xuICAgICAgICB1cmwudXNlcm5hbWUgPSB2YWx1ZS5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgIHVybC51c2VybmFtZSA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodXJsLnVzZXJuYW1lKSk7XG5cbiAgICAgICAgdXJsLnBhc3N3b3JkID0gdmFsdWUuc2xpY2UoaW5kZXggKyAxKTtcbiAgICAgICAgdXJsLnBhc3N3b3JkID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwucGFzc3dvcmQpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVybC51c2VybmFtZSA9IGVuY29kZVVSSUNvbXBvbmVudChkZWNvZGVVUklDb21wb25lbnQodmFsdWUpKTtcbiAgICAgIH1cbiAgfVxuXG4gIGZvciAodmFyIGkgPSAwOyBpIDwgcnVsZXMubGVuZ3RoOyBpKyspIHtcbiAgICB2YXIgaW5zID0gcnVsZXNbaV07XG5cbiAgICBpZiAoaW5zWzRdKSB1cmxbaW5zWzFdXSA9IHVybFtpbnNbMV1dLnRvTG93ZXJDYXNlKCk7XG4gIH1cblxuICB1cmwuYXV0aCA9IHVybC5wYXNzd29yZCA/IHVybC51c2VybmFtZSArJzonKyB1cmwucGFzc3dvcmQgOiB1cmwudXNlcm5hbWU7XG5cbiAgdXJsLm9yaWdpbiA9IHVybC5wcm90b2NvbCAhPT0gJ2ZpbGU6JyAmJiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSAmJiB1cmwuaG9zdFxuICAgID8gdXJsLnByb3RvY29sICsnLy8nKyB1cmwuaG9zdFxuICAgIDogJ251bGwnO1xuXG4gIHVybC5ocmVmID0gdXJsLnRvU3RyaW5nKCk7XG5cbiAgcmV0dXJuIHVybDtcbn1cblxuLyoqXG4gKiBUcmFuc2Zvcm0gdGhlIHByb3BlcnRpZXMgYmFjayBpbiB0byBhIHZhbGlkIGFuZCBmdWxsIFVSTCBzdHJpbmcuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gc3RyaW5naWZ5IE9wdGlvbmFsIHF1ZXJ5IHN0cmluZ2lmeSBmdW5jdGlvbi5cbiAqIEByZXR1cm5zIHtTdHJpbmd9IENvbXBpbGVkIHZlcnNpb24gb2YgdGhlIFVSTC5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gdG9TdHJpbmcoc3RyaW5naWZ5KSB7XG4gIGlmICghc3RyaW5naWZ5IHx8ICdmdW5jdGlvbicgIT09IHR5cGVvZiBzdHJpbmdpZnkpIHN0cmluZ2lmeSA9IHFzLnN0cmluZ2lmeTtcblxuICB2YXIgcXVlcnlcbiAgICAsIHVybCA9IHRoaXNcbiAgICAsIGhvc3QgPSB1cmwuaG9zdFxuICAgICwgcHJvdG9jb2wgPSB1cmwucHJvdG9jb2w7XG5cbiAgaWYgKHByb3RvY29sICYmIHByb3RvY29sLmNoYXJBdChwcm90b2NvbC5sZW5ndGggLSAxKSAhPT0gJzonKSBwcm90b2NvbCArPSAnOic7XG5cbiAgdmFyIHJlc3VsdCA9XG4gICAgcHJvdG9jb2wgK1xuICAgICgodXJsLnByb3RvY29sICYmIHVybC5zbGFzaGVzKSB8fCBpc1NwZWNpYWwodXJsLnByb3RvY29sKSA/ICcvLycgOiAnJyk7XG5cbiAgaWYgKHVybC51c2VybmFtZSkge1xuICAgIHJlc3VsdCArPSB1cmwudXNlcm5hbWU7XG4gICAgaWYgKHVybC5wYXNzd29yZCkgcmVzdWx0ICs9ICc6JysgdXJsLnBhc3N3b3JkO1xuICAgIHJlc3VsdCArPSAnQCc7XG4gIH0gZWxzZSBpZiAodXJsLnBhc3N3b3JkKSB7XG4gICAgcmVzdWx0ICs9ICc6JysgdXJsLnBhc3N3b3JkO1xuICAgIHJlc3VsdCArPSAnQCc7XG4gIH0gZWxzZSBpZiAoXG4gICAgdXJsLnByb3RvY29sICE9PSAnZmlsZTonICYmXG4gICAgaXNTcGVjaWFsKHVybC5wcm90b2NvbCkgJiZcbiAgICAhaG9zdCAmJlxuICAgIHVybC5wYXRobmFtZSAhPT0gJy8nXG4gICkge1xuICAgIC8vXG4gICAgLy8gQWRkIGJhY2sgdGhlIGVtcHR5IHVzZXJpbmZvLCBvdGhlcndpc2UgdGhlIG9yaWdpbmFsIGludmFsaWQgVVJMXG4gICAgLy8gbWlnaHQgYmUgdHJhbnNmb3JtZWQgaW50byBhIHZhbGlkIG9uZSB3aXRoIGB1cmwucGF0aG5hbWVgIGFzIGhvc3QuXG4gICAgLy9cbiAgICByZXN1bHQgKz0gJ0AnO1xuICB9XG5cbiAgLy9cbiAgLy8gVHJhaWxpbmcgY29sb24gaXMgcmVtb3ZlZCBmcm9tIGB1cmwuaG9zdGAgd2hlbiBpdCBpcyBwYXJzZWQuIElmIGl0IHN0aWxsXG4gIC8vIGVuZHMgd2l0aCBhIGNvbG9uLCB0aGVuIGFkZCBiYWNrIHRoZSB0cmFpbGluZyBjb2xvbiB0aGF0IHdhcyByZW1vdmVkLiBUaGlzXG4gIC8vIHByZXZlbnRzIGFuIGludmFsaWQgVVJMIGZyb20gYmVpbmcgdHJhbnNmb3JtZWQgaW50byBhIHZhbGlkIG9uZS5cbiAgLy9cbiAgaWYgKGhvc3RbaG9zdC5sZW5ndGggLSAxXSA9PT0gJzonIHx8IChwb3J0LnRlc3QodXJsLmhvc3RuYW1lKSAmJiAhdXJsLnBvcnQpKSB7XG4gICAgaG9zdCArPSAnOic7XG4gIH1cblxuICByZXN1bHQgKz0gaG9zdCArIHVybC5wYXRobmFtZTtcblxuICBxdWVyeSA9ICdvYmplY3QnID09PSB0eXBlb2YgdXJsLnF1ZXJ5ID8gc3RyaW5naWZ5KHVybC5xdWVyeSkgOiB1cmwucXVlcnk7XG4gIGlmIChxdWVyeSkgcmVzdWx0ICs9ICc/JyAhPT0gcXVlcnkuY2hhckF0KDApID8gJz8nKyBxdWVyeSA6IHF1ZXJ5O1xuXG4gIGlmICh1cmwuaGFzaCkgcmVzdWx0ICs9IHVybC5oYXNoO1xuXG4gIHJldHVybiByZXN1bHQ7XG59XG5cblVybC5wcm90b3R5cGUgPSB7IHNldDogc2V0LCB0b1N0cmluZzogdG9TdHJpbmcgfTtcblxuLy9cbi8vIEV4cG9zZSB0aGUgVVJMIHBhcnNlciBhbmQgc29tZSBhZGRpdGlvbmFsIHByb3BlcnRpZXMgdGhhdCBtaWdodCBiZSB1c2VmdWwgZm9yXG4vLyBvdGhlcnMgb3IgdGVzdGluZy5cbi8vXG5VcmwuZXh0cmFjdFByb3RvY29sID0gZXh0cmFjdFByb3RvY29sO1xuVXJsLmxvY2F0aW9uID0gbG9sY2F0aW9uO1xuVXJsLnRyaW1MZWZ0ID0gdHJpbUxlZnQ7XG5VcmwucXMgPSBxcztcblxubW9kdWxlLmV4cG9ydHMgPSBVcmw7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG52YXIgX19pbXBvcnREZWZhdWx0ID0gKHRoaXMgJiYgdGhpcy5fX2ltcG9ydERlZmF1bHQpIHx8IGZ1bmN0aW9uIChtb2QpIHtcbiAgICByZXR1cm4gKG1vZCAmJiBtb2QuX19lc01vZHVsZSkgPyBtb2QgOiB7IFwiZGVmYXVsdFwiOiBtb2QgfTtcbn07XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmpvaW4gPSBleHBvcnRzLmdldFF1ZXJ5UGFyYW1zID0gZXhwb3J0cy53aXRoUXVlcnlQYXJhbXMgPSB2b2lkIDA7XG5jb25zdCBlbnN1cmVfMSA9IHJlcXVpcmUoXCIuL2Vuc3VyZVwiKTtcbmNvbnN0IHFzXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInFzXCIpKTtcbmNvbnN0IHVybF9wYXJzZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJ1cmwtcGFyc2VcIikpO1xuLyoqXG4gKiBIZWxwZXIgdG8gY3JlYXRlIGEgbmV3IFVSTCBieSBhcHBlbmRpbmcgcGFyYW1ldGVycyB0byBhIGJhc2UgVVJMLlxuICpcbiAqIFRoZSBpbnB1dCBVUkwgbWF5IG9yIG1heSBub3QgaGF2aW5nIGV4aXN0aW5nIHBhcmFtZXRlcnMuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogLy8gUmV0dXJucyBgXCIvc29tZUFwaS9zb21lRW5kcG9pbnQ/dG9rZW49YXNkZiZsaW1pdD01XCJgXG4gKiBsZXQgdXJsID0gd2l0aFF1ZXJ5UGFyYW1zKFwiL3NvbWVBcGkvc29tZUVuZHBvaW50XCIsIHt0b2tlbjogXCJhc2RmXCIsIGxpbWl0OiA1fSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gd2l0aFF1ZXJ5UGFyYW1zKHVybCwgcGFyYW1zKSB7XG4gICAgaWYgKCFwYXJhbXMpIHtcbiAgICAgICAgcmV0dXJuIHVybDtcbiAgICB9XG4gICAgY29uc3QgcGFyc2VkVXJsID0gKDAsIHVybF9wYXJzZV8xLmRlZmF1bHQpKHVybCk7XG4gICAgLy8gTWVyZ2UgdGhlIHBhcmFtcyB0b2dldGhlclxuICAgIGNvbnN0IHVwZGF0ZWRQYXJhbXMgPSBPYmplY3QuYXNzaWduKHt9LCBxc18xLmRlZmF1bHQucGFyc2UocGFyc2VkVXJsLnF1ZXJ5LCB7IGlnbm9yZVF1ZXJ5UHJlZml4OiB0cnVlIH0pLCBwYXJhbXMpO1xuICAgIHBhcnNlZFVybC5zZXQoJ3F1ZXJ5JywgcXNfMS5kZWZhdWx0LnN0cmluZ2lmeShKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KHVwZGF0ZWRQYXJhbXMpKSwgeyBhZGRRdWVyeVByZWZpeDogdHJ1ZSB9KSk7XG4gICAgcmV0dXJuIHBhcnNlZFVybC50b1N0cmluZygpO1xufVxuZXhwb3J0cy53aXRoUXVlcnlQYXJhbXMgPSB3aXRoUXVlcnlQYXJhbXM7XG4vKipcbiAqIEhlbHBlciB0byB0YWtlIGEgVVJMIHN0cmluZyBhbmQgcmV0dXJuIHRoZSBwYXJhbWV0ZXJzIChpZiBhbnkpIGFzIGEgSmF2YVNjcmlwdCBvYmplY3QuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogLy8gUmV0dXJucyBge3Rva2VuOiBcImFzZGZcIiwgbGltaXQ6IFwiNVwifWBcbiAqIGxldCBwYXJhbXMgPSBnZXRRdWVyeVBhcmFtcyhcIi9zb21lQXBpL3NvbWVFbmRwb2ludD90b2tlbj1hc2RmJmxpbWl0PTVcIik7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gZ2V0UXVlcnlQYXJhbXModXJsKSB7XG4gICAgY29uc3QgcGFyc2VkVXJsID0gKDAsIHVybF9wYXJzZV8xLmRlZmF1bHQpKHVybCk7XG4gICAgLy8gTWVyZ2UgdGhlIHBhcmFtcyB0b2dldGhlclxuICAgIHJldHVybiBxc18xLmRlZmF1bHQucGFyc2UocGFyc2VkVXJsLnF1ZXJ5LCB7IGlnbm9yZVF1ZXJ5UHJlZml4OiB0cnVlIH0pO1xufVxuZXhwb3J0cy5nZXRRdWVyeVBhcmFtcyA9IGdldFF1ZXJ5UGFyYW1zO1xuLyoqXG4gKiBKb2lucyBhbGwgdGhlIHRva2VucyBpbnRvIGEgc2luZ2xlIFVSTCBzdHJpbmcgc2VwYXJhdGVkIGJ5ICcvJy4gWmVybyBsZW5ndGggdG9rZW5zIGNhdXNlIGVycm9ycy5cbiAqIEBwYXJhbSB0b2tlbnMgWmVybyBvciBtb3JlIHRva2VucyB0byBiZSBjb21iaW5lZC4gSWYgdG9rZW4gZG9lc24ndCBlbmQgd2l0aCAnLycsIG9uZSB3aWxsIGJlIGFkZGVkIGFzIHRoZSBzZXBhcmF0b3JcbiAqL1xuZnVuY3Rpb24gam9pbiguLi50b2tlbnMpIHtcbiAgICBpZiAoIXRva2VucyB8fCAhdG9rZW5zLmxlbmd0aCkge1xuICAgICAgICByZXR1cm4gJyc7XG4gICAgfVxuICAgIGNvbnN0IGNvbWJpbmVkVG9rZW5zID0gW107XG4gICAgZm9yIChjb25zdCB0b2tlbiBvZiB0b2tlbnMpIHtcbiAgICAgICAgKDAsIGVuc3VyZV8xLmVuc3VyZU5vbkVtcHR5U3RyaW5nKSh0b2tlbik7XG4gICAgICAgIGlmIChjb21iaW5lZFRva2Vucy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIGNvbWJpbmVkVG9rZW5zLnB1c2godG9rZW4pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgLy8gRW5zdXJlIHRva2VucyAob3RoZXIgdGhhbiB0aGUgZmlyc3QpIGRvbid0IGhhdmUgbGVhZGluZyBzbGFzaGVzXG4gICAgICAgICAgICBjb21iaW5lZFRva2Vucy5wdXNoKHRva2VuLnJlcGxhY2UoL15cXC8rLywgJycpKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRva2VuLmVuZHNXaXRoKCcvJykpIHtcbiAgICAgICAgICAgIGNvbWJpbmVkVG9rZW5zLnB1c2goJy8nKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBjb21iaW5lZCA9IGNvbWJpbmVkVG9rZW5zLmpvaW4oJycpO1xuICAgIGlmICghdG9rZW5zW3Rva2Vucy5sZW5ndGggLSAxXS5lbmRzV2l0aCgnLycpKSB7XG4gICAgICAgIC8vIFVzZXIgZGlkbid0IHByb3ZpZGUgdG9rZW4gd2l0aCAvLCBzdHJpcCBvdXQgdGhlIGxhc3Qgb25lXG4gICAgICAgIHJldHVybiBjb21iaW5lZC5zbGljZSgwLCBjb21iaW5lZC5sZW5ndGggLSAxKTtcbiAgICB9XG4gICAgcmV0dXJuIGNvbWJpbmVkO1xufVxuZXhwb3J0cy5qb2luID0gam9pbjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIgPSBleHBvcnRzLnVudHJhbnNmb3JtS2V5cyA9IGV4cG9ydHMudW50cmFuc2Zvcm1Cb2R5ID0gZXhwb3J0cy50cmFuc2Zvcm1Cb2R5ID0gZXhwb3J0cy5nZW5lcmF0ZVJlcXVlc3RIYW5kbGVyID0gdm9pZCAwO1xuY29uc3QgY2xvbmVfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwiY2xvbmVcIikpO1xuY29uc3Qgb2JqZWN0X3V0aWxzXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL29iamVjdF91dGlsc1wiKTtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV8yID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3QgdXJsXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3VybFwiKTtcbmZ1bmN0aW9uIGdlbmVyYXRlUGFyYW1NYXAoa2V5cywgbmFtZVRvVmFsdWVNYXAsIG9wdGlvbmFsTmFtZXMpIHtcbiAgICBjb25zdCBtYXAgPSB7fTtcbiAgICBrZXlzLmZvckVhY2goa2V5ID0+IHtcbiAgICAgICAgbGV0IHZhbCA9IG5hbWVUb1ZhbHVlTWFwW2tleV07XG4gICAgICAgIGlmICh0eXBlb2YgdmFsID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgaWYgKG9wdGlvbmFsTmFtZXMgJiYgb3B0aW9uYWxOYW1lcy5oYXMoa2V5KSkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIE5ldmVyIHBhc3MgdW5kZWZpbmVkO1xuICAgICAgICAgICAgdmFsID0gJyc7XG4gICAgICAgIH1cbiAgICAgICAgbWFwW2tleV0gPSB2YWw7XG4gICAgfSk7XG4gICAgcmV0dXJuIG1hcDtcbn1cbmZ1bmN0aW9uIGdlbmVyYXRlUXVlcnlQYXJhbU1hcChrZXlzLCBuYW1lVG9WYWx1ZU1hcCwgb3B0aW9uYWxOYW1lcykge1xuICAgIGNvbnN0IG1hcCA9IHt9O1xuICAgIGtleXMuZm9yRWFjaChrZXkgPT4ge1xuICAgICAgICBsZXQgdmFsID0gbmFtZVRvVmFsdWVNYXBba2V5XTtcbiAgICAgICAgaWYgKHR5cGVvZiB2YWwgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBpZiAob3B0aW9uYWxOYW1lcyAmJiBvcHRpb25hbE5hbWVzLmhhcyhrZXkpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gTmV2ZXIgcGFzcyB1bmRlZmluZWQ7XG4gICAgICAgICAgICB2YWwgPSAnJztcbiAgICAgICAgfVxuICAgICAgICBtYXBba2V5XSA9IGVuY29kZVVSSUNvbXBvbmVudChTdHJpbmcodmFsKSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIG1hcDtcbn1cbi8vIEEgcXVpY2sgaW1wbGVtZW5hdGlvbiBvZiBzdHJpbmctdGVtcGxhdGUuIE5lZWQgdG8gcmVtb3ZlIHRoZSBwYWNrYWdlIGJlY2F1c2UgaXQgdXNlcyB0aGVcbi8vIGBuZXcgRnVuY3Rpb24oPGNvZGU+KWAgc3ludGF4LlxuZnVuY3Rpb24gZm9ybWF0U3RyaW5nKHRlbXBsYXRlLCBwYXJhbXMpIHtcbiAgICBsZXQgcmVzdWx0ID0gdGVtcGxhdGU7XG4gICAgZm9yIChjb25zdCBba2V5LCB2YWx1ZV0gb2YgT2JqZWN0LmVudHJpZXMocGFyYW1zKSkge1xuICAgICAgICByZXN1bHQgPSByZXN1bHQucmVwbGFjZShgeyR7a2V5fX1gLCB2YWx1ZSk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBnZW5lcmF0ZVJlcXVlc3RIYW5kbGVyKHJlcXVlc3QsIHBhcmFtZXRlcnMpIHtcbiAgICBjb25zdCB7IHVybCwgcXVlcnlQYXJhbXMsIG5hbWVNYXBwaW5nOiBwYXJhbU5hbWVNYXBwaW5nLCBib2R5VGVtcGxhdGUsIGJvZHlQYXJhbXMsIG1ldGhvZCwgaGVhZGVycywgdHJhbnNmb3JtcywgfSA9IHJlcXVlc3Q7XG4gICAgLy8gR2VuZXJhdGUgYSBtYXAgZnJvbSBpbmRleCB0byBuYW1lIHRoYXQgd2Ugd2lsbCB1c2UgdG8gYmluZCBhcmdzIHRvIHRoZSBhcHByb3ByaWF0ZSBzcG90cy5cbiAgICBjb25zdCBpbmRleFRvTmFtZU1hcCA9IG5ldyBNYXAoKTtcbiAgICBjb25zdCBuYW1lcyA9IG5ldyBTZXQoKTtcbiAgICBjb25zdCBvcHRpb25hbE5hbWVzID0gbmV3IFNldCgpO1xuICAgIC8vIFRPRE86IFJlbW92ZSB0aGlzIGNhc3Qgb25jZSBUUyB1bmRlcnN0YW5kcyBhbiBhcnJheSBvZiBzaXplIDAgaW4gdGhlIHR5cGVkZWYuXG4gICAgcGFyYW1ldGVycy5mb3JFYWNoKChhcmcsIGluZGV4KSA9PiB7XG4gICAgICAgIC8vIENvbnZlcnQgcGFyYW1ldGVyIG5hbWUgdG8gaW50ZXJuYWwgbmFtZSwgaWYgbmVjZXNzYXJ5LlxuICAgICAgICBjb25zdCBuYW1lID0gKHBhcmFtTmFtZU1hcHBpbmcgJiYgcGFyYW1OYW1lTWFwcGluZ1thcmcubmFtZV0pIHx8IGFyZy5uYW1lO1xuICAgICAgICBpZiAobmFtZXMuaGFzKG5hbWUpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYER1cGxpY2F0ZSBuYW1lICR7bmFtZX0gZGV0ZWN0ZWRgKTtcbiAgICAgICAgfVxuICAgICAgICBuYW1lcy5hZGQobmFtZSk7XG4gICAgICAgIGlmIChhcmcub3B0aW9uYWwpIHtcbiAgICAgICAgICAgIG9wdGlvbmFsTmFtZXMuYWRkKG5hbWUpO1xuICAgICAgICB9XG4gICAgICAgIGluZGV4VG9OYW1lTWFwLnNldChpbmRleCwgbmFtZSk7XG4gICAgfSk7XG4gICAgY29uc3QgaGFzUXVlcnlQYXJhbXMgPSBCb29sZWFuKHF1ZXJ5UGFyYW1zICYmIHF1ZXJ5UGFyYW1zLmxlbmd0aCk7XG4gICAgY29uc3QgaGFzQm9keVBhcmFtcyA9IEJvb2xlYW4oYm9keVBhcmFtcyAmJiBib2R5UGFyYW1zLmxlbmd0aCk7XG4gICAgcmV0dXJuIGZ1bmN0aW9uIHJlcXVlc3RIYW5kbGVyKHBhcmFtcykge1xuICAgICAgICBjb25zdCBuYW1lTWFwcGluZyA9IHt9O1xuICAgICAgICBwYXJhbXMuZm9yRWFjaCgocGFyYW0sIGluZGV4KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBwYXJhbU5hbWUgPSAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShpbmRleFRvTmFtZU1hcC5nZXQoaW5kZXgpKTtcbiAgICAgICAgICAgIGNvbnN0IHBhcmFtVHJhbnNmb3JtID0gdHJhbnNmb3JtcyA/IHRyYW5zZm9ybXNbcGFyYW1OYW1lXSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIGlmIChwYXJhbVRyYW5zZm9ybSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IHRyYW5zZm9ybVJlc3VsdCA9IHBhcmFtVHJhbnNmb3JtKHBhcmFtKTtcbiAgICAgICAgICAgICAgICBpZiAodHJhbnNmb3JtUmVzdWx0ICYmIHR5cGVvZiB0cmFuc2Zvcm1SZXN1bHQgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIE1lcmdlIHRoZXNlIHJlc3VsdHMgaW50byB0aGUgbmFtZSBtYXBwaW5nIHNpbmNlIHdlIGFyZSBzcGxheWluZyBvdXQgcmVzdWx0cy5cbiAgICAgICAgICAgICAgICAgICAgT2JqZWN0LmFzc2lnbihuYW1lTWFwcGluZywgdHJhbnNmb3JtUmVzdWx0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIG5hbWVNYXBwaW5nW3BhcmFtTmFtZV0gPSB0cmFuc2Zvcm1SZXN1bHQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgbmFtZU1hcHBpbmdbcGFyYW1OYW1lXSA9IHBhcmFtO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgLy8gV2UgZG9uJ3Qga25vdyBhIHByaW9yaSB3aGljaCBwYXJhbXMgYXJlIHVzZWQgd2l0aGluIHRoZSBVUkwsIHNvIGdlbmVyYXRlIGEgbWFwIGZvciBhbGwgb2YgdGhlbS5cbiAgICAgICAgY29uc3QgYmFzZVVybCA9IGZvcm1hdFN0cmluZyh1cmwsIGdlbmVyYXRlUXVlcnlQYXJhbU1hcChPYmplY3Qua2V5cyhuYW1lTWFwcGluZyksIG5hbWVNYXBwaW5nKSk7XG4gICAgICAgIGNvbnN0IGZ1bGxVcmwgPSBoYXNRdWVyeVBhcmFtc1xuICAgICAgICAgICAgPyAoMCwgdXJsXzEud2l0aFF1ZXJ5UGFyYW1zKShiYXNlVXJsLCBnZW5lcmF0ZVF1ZXJ5UGFyYW1NYXAoKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykocXVlcnlQYXJhbXMpLCBuYW1lTWFwcGluZywgb3B0aW9uYWxOYW1lcykpXG4gICAgICAgICAgICA6IGJhc2VVcmw7XG4gICAgICAgIGxldCBib2R5O1xuICAgICAgICBpZiAoYm9keVRlbXBsYXRlKSB7XG4gICAgICAgICAgICBib2R5ID0gKDAsIGNsb25lXzEuZGVmYXVsdCkoYm9keVRlbXBsYXRlKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoaGFzQm9keVBhcmFtcykge1xuICAgICAgICAgICAgY29uc3QgY3VycmVudEJvZHlQYXJhbXMgPSBnZW5lcmF0ZVBhcmFtTWFwKCgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKGJvZHlQYXJhbXMpLCBuYW1lTWFwcGluZywgb3B0aW9uYWxOYW1lcyk7XG4gICAgICAgICAgICAvLyBNZXJnZSB0aGUgcGFyYW0gaWYgbmVlZGVkLlxuICAgICAgICAgICAgYm9keSA9IGJvZHkgPyB7IC4uLmJvZHksIC4uLmN1cnJlbnRCb2R5UGFyYW1zIH0gOiBjdXJyZW50Qm9keVBhcmFtcztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdXJsOiBmdWxsVXJsLFxuICAgICAgICAgICAgbWV0aG9kLFxuICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgIEFjY2VwdDogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgLi4uaGVhZGVycyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBib2R5OiBib2R5ID8gSlNPTi5zdHJpbmdpZnkoYm9keSkgOiB1bmRlZmluZWQsXG4gICAgICAgIH07XG4gICAgfTtcbn1cbmV4cG9ydHMuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlciA9IGdlbmVyYXRlUmVxdWVzdEhhbmRsZXI7XG5mdW5jdGlvbiBtYXBLZXlzKG9iaiwgc2NoZW1hKSB7XG4gICAgaWYgKCEoc2NoZW1hICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkpIHtcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICB9XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzIH0gPSBzY2hlbWE7XG4gICAgLy8gTG9vayBhdCB0aGUgcHJvcGVydGllcyBvZiB0aGUgc2NoZW1hIGFuZCBpbnZlcnQgYW55IGtleXMgaWYgcHJlc2VudC5cbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBuZXcgTWFwKCk7XG4gICAgZm9yIChjb25zdCBrZXkgaW4gcHJvcGVydGllcykge1xuICAgICAgICBpZiAocHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShrZXkpICYmIHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KSB7XG4gICAgICAgICAgICBjb25zdCBmcm9tS2V5ID0gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1trZXldLmZyb21LZXkpO1xuICAgICAgICAgICAgcmVtYXBwZWRLZXlzLnNldChmcm9tS2V5LCBbLi4uKHJlbWFwcGVkS2V5cy5nZXQoZnJvbUtleSkgfHwgW10pLCBrZXldKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjb25zdCByZW1hcHBlZE9iamVjdCA9IHt9O1xuICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgICBpZiAoIW9iai5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBtYXBwZWRLZXlzID0gcmVtYXBwZWRLZXlzLmdldChrZXkpIHx8IFtrZXldO1xuICAgICAgICBmb3IgKGNvbnN0IG5ld0tleSBvZiBtYXBwZWRLZXlzKSB7XG4gICAgICAgICAgICBpZiAoIXNjaGVtYS5wcm9wZXJ0aWVzW25ld0tleV0gJiYgIXNjaGVtYS5pbmNsdWRlVW5rbm93blByb3BlcnRpZXMpIHtcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBtYXBwZWRLZXlzLmxlbmd0aCA+IDEgPyAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKG9ialtrZXldKSA6IG9ialtrZXldO1xuICAgICAgICAgICAgY29uc3Qga2V5U2NoZW1hID0gc2NoZW1hLnByb3BlcnRpZXNbbmV3S2V5XTtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRWYWx1ZSA9IHJlbWFwcGVkT2JqZWN0W25ld0tleV07XG4gICAgICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShjdXJyZW50VmFsdWUpICYmICgwLCBzY2hlbWFfMS5pc0FycmF5KShrZXlTY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hLml0ZW1zKSkge1xuICAgICAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBjdXJyZW50VmFsdWUubWFwKHZhbCA9PiBtYXBLZXlzKHZhbCwga2V5U2NoZW1hLml0ZW1zKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmICh0eXBlb2YgY3VycmVudFZhbHVlID09PSAnb2JqZWN0JyAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKGtleVNjaGVtYSkpIHtcbiAgICAgICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gbWFwS2V5cyhjdXJyZW50VmFsdWUsIGtleVNjaGVtYSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlbWFwcGVkT2JqZWN0O1xufVxuZnVuY3Rpb24gdHJhbnNmb3JtQm9keShib2R5LCBzY2hlbWEpIHtcbiAgICBpZiAoKDAsIHNjaGVtYV8xLmlzQXJyYXkpKHNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgIGNvbnN0IG9iamVjdHMgPSBib2R5O1xuICAgICAgICBjb25zdCBtYXBwZWRPYmpzID0gb2JqZWN0cy5tYXAob2JqID0+IG1hcEtleXMob2JqLCBzY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgcmV0dXJuIG1hcHBlZE9ianM7XG4gICAgfVxuICAgIGlmICgoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpIHtcbiAgICAgICAgcmV0dXJuIG1hcEtleXMoYm9keSwgc2NoZW1hKTtcbiAgICB9XG4gICAgcmV0dXJuIGJvZHk7XG59XG5leHBvcnRzLnRyYW5zZm9ybUJvZHkgPSB0cmFuc2Zvcm1Cb2R5O1xuZnVuY3Rpb24gZ2V0VW5tYXBLZXlMb29rdXAoc2NoZW1hKSB7XG4gICAgY29uc3QgcmVtYXBwZWRLZXlzID0gbmV3IE1hcCgpO1xuICAgIGlmICghKHNjaGVtYSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpKSB7XG4gICAgICAgIHJldHVybiByZW1hcHBlZEtleXM7XG4gICAgfVxuICAgIGNvbnN0IHsgcHJvcGVydGllcyB9ID0gc2NoZW1hO1xuICAgIGZvciAoY29uc3Qga2V5IGluIHByb3BlcnRpZXMpIHtcbiAgICAgICAgaWYgKHByb3BlcnRpZXMuaGFzT3duUHJvcGVydHkoa2V5KSAmJiBwcm9wZXJ0aWVzW2tleV0uZnJvbUtleSkge1xuICAgICAgICAgICAgY29uc3QgZnJvbUtleSA9ICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KTtcbiAgICAgICAgICAgIHJlbWFwcGVkS2V5cy5zZXQoa2V5LCBmcm9tS2V5KTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVtYXBwZWRLZXlzO1xufVxuZnVuY3Rpb24gdW5tYXBLZXlzKG9iaiwgc2NoZW1hKSB7XG4gICAgaWYgKCEoc2NoZW1hICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkpIHtcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICB9XG4gICAgLy8gTG9vayBhdCB0aGUgcHJvcGVydGllcyBvZiB0aGUgc2NoZW1hIGFuZCBpbnZlcnQgYW55IGtleXMgaWYgcHJlc2VudC5cbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBnZXRVbm1hcEtleUxvb2t1cChzY2hlbWEpO1xuICAgIGNvbnN0IHJlbWFwcGVkT2JqZWN0ID0ge307XG4gICAgZm9yIChjb25zdCBrZXkgaW4gb2JqKSB7XG4gICAgICAgIGlmICghb2JqLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG5ld0tleSA9IHJlbWFwcGVkS2V5cy5nZXQoa2V5KSB8fCBrZXk7XG4gICAgICAgIGlmICghc2NoZW1hLnByb3BlcnRpZXNba2V5XSAmJiAhc2NoZW1hLmluY2x1ZGVVbmtub3duUHJvcGVydGllcykge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkob2JqW2tleV0pO1xuICAgICAgICBjb25zdCBrZXlTY2hlbWEgPSBzY2hlbWEucHJvcGVydGllc1trZXldO1xuICAgICAgICBjb25zdCBjdXJyZW50VmFsdWUgPSByZW1hcHBlZE9iamVjdFtuZXdLZXldO1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShjdXJyZW50VmFsdWUpICYmICgwLCBzY2hlbWFfMS5pc0FycmF5KShrZXlTY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hLml0ZW1zKSkge1xuICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IGN1cnJlbnRWYWx1ZS5tYXAodmFsID0+IHVubWFwS2V5cyh2YWwsIGtleVNjaGVtYS5pdGVtcykpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKHR5cGVvZiBjdXJyZW50VmFsdWUgPT09ICdvYmplY3QnICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hKSkge1xuICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IHVubWFwS2V5cyhjdXJyZW50VmFsdWUsIGtleVNjaGVtYSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlbWFwcGVkT2JqZWN0O1xufVxuZnVuY3Rpb24gdW50cmFuc2Zvcm1Cb2R5KGJvZHksIHNjaGVtYSkge1xuICAgIGlmICgoMCwgc2NoZW1hXzEuaXNBcnJheSkoc2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYS5pdGVtcykpIHtcbiAgICAgICAgY29uc3Qgb2JqZWN0cyA9IGJvZHk7XG4gICAgICAgIGNvbnN0IG1hcHBlZE9ianMgPSBvYmplY3RzLm1hcChvYmogPT4gdW5tYXBLZXlzKG9iaiwgc2NoZW1hLml0ZW1zKSk7XG4gICAgICAgIHJldHVybiBtYXBwZWRPYmpzO1xuICAgIH1cbiAgICBpZiAoKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB1bm1hcEtleXMoYm9keSwgc2NoZW1hKTtcbiAgICB9XG4gICAgcmV0dXJuIGJvZHk7XG59XG5leHBvcnRzLnVudHJhbnNmb3JtQm9keSA9IHVudHJhbnNmb3JtQm9keTtcbi8qKlxuICogUmV2ZXJzZXMgdGhlIHRyYW5zZm9ybWF0aW9uIG9mIHNjaGVtYSBvYmplY3Qga2V5cyB0byB0aGUgdmFsdWVzIGV4cGVjdGVkIGJ5IHRoZSBwYWNrLlxuICogVXNlZnVsIHdoZW4gcGFzc2luZyBpbiBhIGxpc3Qgb2Yga2V5cyBmcm9tIENvZGEgLT4gUGFjaywgc3VjaCBhcyB3aGVuIHNlbmRpbmcgdGhlIGFnZ3JlZ2F0ZWRcbiAqIHN5bmMgdGFibGUgdXBkYXRlIHBheWxvYWQuXG4gKi9cbmZ1bmN0aW9uIHVudHJhbnNmb3JtS2V5cyhrZXlzLCBzY2hlbWEpIHtcbiAgICBjb25zdCBzY2hlbWFPYmplY3QgPSAoMCwgc2NoZW1hXzEuaXNBcnJheSkoc2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYS5pdGVtcykgPyBzY2hlbWEuaXRlbXMgOiBzY2hlbWE7XG4gICAgY29uc3QgcmVtYXBwZWRLZXlzID0gZ2V0VW5tYXBLZXlMb29rdXAoc2NoZW1hT2JqZWN0KTtcbiAgICByZXR1cm4ga2V5cy5tYXAoa2V5ID0+IHJlbWFwcGVkS2V5cy5nZXQoa2V5KSB8fCBrZXkpO1xufVxuZXhwb3J0cy51bnRyYW5zZm9ybUtleXMgPSB1bnRyYW5zZm9ybUtleXM7XG5mdW5jdGlvbiBnZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcihyZXNwb25zZSkge1xuICAgIGNvbnN0IHsgcHJvamVjdEtleSB9ID0gcmVzcG9uc2U7XG4gICAgcmV0dXJuIGZ1bmN0aW9uIG9iamVjdFJlc3BvbnNlSGFuZGxlcihyZXNwKSB7XG4gICAgICAgIGNvbnN0IHsgYm9keSB9ID0gcmVzcDtcbiAgICAgICAgaWYgKHR5cGVvZiBib2R5ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgLy8gVGhpcyBpcyBhbiBlcnJvciwgd2UnbGwgZmxhZyBpdCBkdXJpbmcgdmFsaWRhdGlvbi5cbiAgICAgICAgICAgIHJldHVybiBib2R5O1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHByb2plY3RlZEJvZHkgPSBwcm9qZWN0S2V5ID8gYm9keVtwcm9qZWN0S2V5XSA6IGJvZHk7XG4gICAgICAgIHJldHVybiBwcm9qZWN0ZWRCb2R5O1xuICAgIH07XG59XG5leHBvcnRzLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyID0gZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhID0gZXhwb3J0cy5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSBleHBvcnRzLm1ha2VFbXB0eUZvcm11bGEgPSBleHBvcnRzLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhID0gZXhwb3J0cy5tYWtlRHluYW1pY1N5bmNUYWJsZSA9IGV4cG9ydHMubWFrZVN5bmNUYWJsZUxlZ2FjeSA9IGV4cG9ydHMubWFrZVN5bmNUYWJsZSA9IGV4cG9ydHMubWFrZU9iamVjdEZvcm11bGEgPSBleHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMgPSBleHBvcnRzLnNpbXBsZUF1dG9jb21wbGV0ZSA9IGV4cG9ydHMubWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEgPSBleHBvcnRzLm1ha2VNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHMgPSBleHBvcnRzLm1ha2VGb3JtdWxhID0gZXhwb3J0cy5tYWtlU3RyaW5nRm9ybXVsYSA9IGV4cG9ydHMubWFrZU51bWVyaWNGb3JtdWxhID0gZXhwb3J0cy5VcGRhdGVPdXRjb21lID0gZXhwb3J0cy5pc1N5bmNQYWNrRm9ybXVsYSA9IGV4cG9ydHMuaXNTdHJpbmdQYWNrRm9ybXVsYSA9IGV4cG9ydHMuaXNPYmplY3RQYWNrRm9ybXVsYSA9IGV4cG9ydHMuY2hlY2sgPSBleHBvcnRzLm1ha2VVc2VyVmlzaWJsZUVycm9yID0gZXhwb3J0cy5tYWtlRmlsZUFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlRmlsZVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUltYWdlQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VJbWFnZVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUh0bWxBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUh0bWxQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VEYXRlQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VEYXRlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlQm9vbGVhblBhcmFtZXRlciA9IGV4cG9ydHMubWFrZU51bWVyaWNBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZU51bWVyaWNQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VTdHJpbmdBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZVN0cmluZ1BhcmFtZXRlciA9IGV4cG9ydHMubWFrZVBhcmFtZXRlciA9IGV4cG9ydHMud3JhcEdldFNjaGVtYSA9IGV4cG9ydHMud3JhcE1ldGFkYXRhRnVuY3Rpb24gPSBleHBvcnRzLmlzRHluYW1pY1N5bmNUYWJsZSA9IGV4cG9ydHMuaXNVc2VyVmlzaWJsZUVycm9yID0gZXhwb3J0cy5SZXNwb25zZVNpemVUb29MYXJnZUVycm9yID0gZXhwb3J0cy5NaXNzaW5nU2NvcGVzRXJyb3IgPSBleHBvcnRzLlN0YXR1c0NvZGVFcnJvciA9IGV4cG9ydHMuVXNlclZpc2libGVFcnJvciA9IHZvaWQgMDtcbmNvbnN0IGFwaV90eXBlc18xID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzIgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc180ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzUgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfNiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IHNjaGVtYV8xID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzIgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBlbnN1cmVfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgYXBpX3R5cGVzXzcgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfOCA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IG9iamVjdF91dGlsc18xID0gcmVxdWlyZShcIi4vaGVscGVycy9vYmplY3RfdXRpbHNcIik7XG5jb25zdCBlbnN1cmVfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgYXBpX3R5cGVzXzkgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBoYW5kbGVyX3RlbXBsYXRlc18xID0gcmVxdWlyZShcIi4vaGFuZGxlcl90ZW1wbGF0ZXNcIik7XG5jb25zdCBoYW5kbGVyX3RlbXBsYXRlc18yID0gcmVxdWlyZShcIi4vaGFuZGxlcl90ZW1wbGF0ZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMTAgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMTEgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3Qgc2NoZW1hXzMgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfNCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV81ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzYgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBhcGlfdHlwZXNfMTIgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBtaWdyYXRpb25fMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvbWlncmF0aW9uXCIpO1xuY29uc3QgYXBpX3R5cGVzXzEzID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgc2NoZW1hXzcgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG4vKipcbiAqIEFuIGVycm9yIHdob3NlIG1lc3NhZ2Ugd2lsbCBiZSBzaG93biB0byB0aGUgZW5kIHVzZXIgaW4gdGhlIFVJIHdoZW4gaXQgb2NjdXJzLlxuICogSWYgYW4gZXJyb3IgaXMgZW5jb3VudGVyZWQgaW4gYSBmb3JtdWxhIGFuZCB5b3Ugd2FudCB0byBkZXNjcmliZSB0aGUgZXJyb3JcbiAqIHRvIHRoZSBlbmQgdXNlciwgdGhyb3cgYSBVc2VyVmlzaWJsZUVycm9yIHdpdGggYSB1c2VyLWZyaWVuZGx5IG1lc3NhZ2VcbiAqIGFuZCB0aGUgQ29kYSBVSSB3aWxsIGRpc3BsYXkgdGhlIG1lc3NhZ2UuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogaWYgKCF1cmwuc3RhcnRzV2l0aChcImh0dHBzOi8vXCIpKSB7XG4gKiAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoXCJQbGVhc2UgcHJvdmlkZSBhIHZhbGlkIHVybC5cIik7XG4gKiB9XG4gKiBgYGBcbiAqXG4gKiBAc2VlXG4gKiAtIFtIYW5kbGluZyBlcnJvcnMgLSBVc2VyLXZpc2libGUgZXJyb3JzXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9hZHZhbmNlZC9lcnJvcnMvI3VzZXItdmlzaWJsZS1lcnJvcnMpXG4gKi9cbmNsYXNzIFVzZXJWaXNpYmxlRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gICAgLyoqXG4gICAgICogVXNlIHRvIGNvbnN0cnVjdCBhIHVzZXItdmlzaWJsZSBlcnJvci5cbiAgICAgKi9cbiAgICBjb25zdHJ1Y3RvcihtZXNzYWdlLCBpbnRlcm5hbEVycm9yKSB7XG4gICAgICAgIHN1cGVyKG1lc3NhZ2UpO1xuICAgICAgICAvKiogQGhpZGRlbiAqL1xuICAgICAgICB0aGlzLmlzVXNlclZpc2libGUgPSB0cnVlO1xuICAgICAgICB0aGlzLmludGVybmFsRXJyb3IgPSBpbnRlcm5hbEVycm9yO1xuICAgIH1cbn1cbmV4cG9ydHMuVXNlclZpc2libGVFcnJvciA9IFVzZXJWaXNpYmxlRXJyb3I7XG4vLyBTdGF0dXNDb2RlRXJyb3IgaXMgYSBzaW1wbGUgdmVyc2lvbiBvZiBTdGF0dXNDb2RlRXJyb3IgaW4gcmVxdWVzdC1wcm9taXNlIHRvIGtlZXAgYmFja3dhcmRzIGNvbXBhdGliaWxpdHkuXG4vLyBUaGlzIHRyaWVzIHRvIHJlcGxpY2F0ZSBpdHMgZXhhY3Qgc3RydWN0dXJlLCBtYXNzYWdpbmcgYXMgbmVjZXNzYXJ5IHRvIGhhbmRsZSB0aGUgdmFyaW91cyB0cmFuc2Zvcm1zXG4vLyBpbiBvdXIgc3RhY2suXG4vL1xuLy8gaHR0cHM6Ly9naXRodWIuY29tL3JlcXVlc3QvcHJvbWlzZS1jb3JlL2Jsb2IvbWFzdGVyL2xpYi9lcnJvcnMuanMjTDIyXG4vKipcbiAqIEFuIGVycm9yIHRoYXQgd2lsbCBiZSB0aHJvd24gYnkge0BsaW5rIEZldGNoZXIuZmV0Y2h9IHdoZW4gdGhlIGZldGNoZXIgcmVzcG9uc2UgaGFzIGFuXG4gKiBIVFRQIHN0YXR1cyBjb2RlIG9mIDQwMCBvciBncmVhdGVyLlxuICpcbiAqIFRoaXMgY2xhc3MgbGFyZ2VseSBtb2RlbHMgdGhlIGBTdGF0dXNDb2RlRXJyb3JgIGZyb20gdGhlIChub3cgZGVwcmVjYXRlZCkgYHJlcXVlc3QtcHJvbWlzZWAgbGlicmFyeSxcbiAqIHdoaWNoIGhhcyBhIHF1aXJreSBzdHJ1Y3R1cmUuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYHRzXG4gKiBsZXQgcmVzcG9uc2U7XG4gKiB0cnkge1xuICogICByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gKiAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICogICAgIC8vIE9wZW4gdGhpcyBVUkwgaW4geW91ciBicm93c2VyIHRvIHNlZSB3aGF0IHRoZSBkYXRhIGxvb2tzIGxpa2UuXG4gKiAgICAgdXJsOiBcImh0dHBzOi8vYXBpLmFydGljLmVkdS9hcGkvdjEvYXJ0d29ya3MvMTIzXCIsXG4gKiAgIH0pO1xuICogfSBjYXRjaCAoZXJyb3IpIHtcbiAqICAgLy8gSWYgdGhlIHJlcXVlc3QgZmFpbGVkIGJlY2F1c2UgdGhlIHNlcnZlciByZXR1cm5lZCBhIDMwMCsgc3RhdHVzIGNvZGUuXG4gKiAgIGlmIChjb2RhLlN0YXR1c0NvZGVFcnJvci5pc1N0YXR1c0NvZGVFcnJvcihlcnJvcikpIHtcbiAqICAgICAvLyBDYXN0IHRoZSBlcnJvciBhcyBhIFN0YXR1c0NvZGVFcnJvciwgZm9yIGJldHRlciBpbnRlbGxpc2Vuc2UuXG4gKiAgICAgbGV0IHN0YXR1c0Vycm9yID0gZXJyb3IgYXMgY29kYS5TdGF0dXNDb2RlRXJyb3I7XG4gKiAgICAgLy8gSWYgdGhlIEFQSSByZXR1cm5lZCBhbiBlcnJvciBtZXNzYWdlIGluIHRoZSBib2R5LCBzaG93IGl0IHRvIHRoZSB1c2VyLlxuICogICAgIGxldCBtZXNzYWdlID0gc3RhdHVzRXJyb3IuYm9keT8uZGV0YWlsO1xuICogICAgIGlmIChtZXNzYWdlKSB7XG4gKiAgICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKG1lc3NhZ2UpO1xuICogICAgIH1cbiAqICAgfVxuICogICAvLyBUaGUgcmVxdWVzdCBmYWlsZWQgZm9yIHNvbWUgb3RoZXIgcmVhc29uLiBSZS10aHJvdyB0aGUgZXJyb3Igc28gdGhhdCBpdFxuICogICAvLyBidWJibGVzIHVwLlxuICogICB0aHJvdyBlcnJvcjtcbiAqIH1cbiAqIGBgYFxuICpcbiAqIEBzZWUgW0ZldGNoaW5nIHJlbW90ZSBkYXRhIC0gRXJyb3JzXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9iYXNpY3MvZmV0Y2hlci8jZXJyb3JzKVxuICovXG5jbGFzcyBTdGF0dXNDb2RlRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gICAgLyoqIEBoaWRkZW4gKi9cbiAgICBjb25zdHJ1Y3RvcihzdGF0dXNDb2RlLCBib2R5LCBvcHRpb25zLCByZXNwb25zZSkge1xuICAgICAgICBzdXBlcihgJHtzdGF0dXNDb2RlfSAtICR7SlNPTi5zdHJpbmdpZnkoYm9keSl9YCk7XG4gICAgICAgIC8qKlxuICAgICAgICAgKiBUaGUgbmFtZSBvZiB0aGUgZXJyb3IsIGZvciBpZGVudGlmaWNhdGlvbiBwdXJwb3Nlcy5cbiAgICAgICAgICovXG4gICAgICAgIHRoaXMubmFtZSA9ICdTdGF0dXNDb2RlRXJyb3InO1xuICAgICAgICB0aGlzLnN0YXR1c0NvZGUgPSBzdGF0dXNDb2RlO1xuICAgICAgICB0aGlzLmJvZHkgPSBib2R5O1xuICAgICAgICB0aGlzLmVycm9yID0gYm9keTtcbiAgICAgICAgdGhpcy5vcHRpb25zID0gb3B0aW9ucztcbiAgICAgICAgbGV0IHJlc3BvbnNlQm9keSA9IHJlc3BvbnNlID09PSBudWxsIHx8IHJlc3BvbnNlID09PSB2b2lkIDAgPyB2b2lkIDAgOiByZXNwb25zZS5ib2R5O1xuICAgICAgICBpZiAodHlwZW9mIHJlc3BvbnNlQm9keSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgIC8vIFwicmVxdWVzdC1wcm9taXNlXCIncyBlcnJvci5yZXNwb25zZS5ib2R5IGlzIGFsd2F5cyB0aGUgb3JpZ2luYWwsIHVucGFyc2VkIHJlc3BvbnNlIGJvZHksXG4gICAgICAgICAgICAvLyB3aGlsZSBvdXIgZmV0Y2hlciBzZXJ2aWNlIG1heSBhdHRlbXB0IGEgSlNPTi5wYXJzZSBmb3IgYW55IHJlc3BvbnNlIGJvZHkgYW5kIGFsdGVyIHRoZSBiZWhhdmlvci5cbiAgICAgICAgICAgIC8vIEhlcmUgd2UgYXR0ZW1wdCB0byByZXN0b3JlIHRoZSBvcmlnaW5hbCByZXNwb25zZSBib2R5IGZvciBhIGZldyB2MSBwYWNrcyBjb21wYXRpYmlsaXR5LlxuICAgICAgICAgICAgcmVzcG9uc2VCb2R5ID0gSlNPTi5zdHJpbmdpZnkocmVzcG9uc2VCb2R5KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlc3BvbnNlID0geyAuLi5yZXNwb25zZSwgYm9keTogcmVzcG9uc2VCb2R5IH07XG4gICAgfVxuICAgIC8qKiBSZXR1cm5zIGlmIHRoZSBlcnJvciBpcyBhbiBpbnN0YW5jZSBvZiBTdGF0dXNDb2RlRXJyb3IuIE5vdGUgdGhhdCBgaW5zdGFuY2VvZmAgbWF5IG5vdCB3b3JrLiAqL1xuICAgIHN0YXRpYyBpc1N0YXR1c0NvZGVFcnJvcihlcnIpIHtcbiAgICAgICAgcmV0dXJuICduYW1lJyBpbiBlcnIgJiYgZXJyLm5hbWUgPT09IFN0YXR1c0NvZGVFcnJvci5uYW1lO1xuICAgIH1cbn1cbmV4cG9ydHMuU3RhdHVzQ29kZUVycm9yID0gU3RhdHVzQ29kZUVycm9yO1xuLyoqXG4gKiBUaHJvdyB0aGlzIGVycm9yIGlmIHRoZSB1c2VyIG5lZWRzIHRvIHJlLWF1dGhlbnRpY2F0ZSB0byBnYWluIE9BdXRoIHNjb3BlcyB0aGF0IGhhdmUgYmVlbiBhZGRlZFxuICogdG8gdGhlIHBhY2sgc2luY2UgdGhlaXIgY29ubmVjdGlvbiB3YXMgY3JlYXRlZCwgb3Igc2NvcGVzIHRoYXQgYXJlIHNwZWNpZmljIHRvIGEgY2VydGFpbiBmb3JtdWxhLlxuICogVGhpcyBpcyB1c2VmdWwgYmVjYXVzZSBDb2RhIHdpbGwgYWx3YXlzIGF0dGVtcHQgdG8gZXhlY3V0ZSBhIGZvcm11bGEgZXZlbiBpZiBhIHVzZXIgaGFzIG5vdCB5ZXRcbiAqIHJlLWF1dGhlbnRpY2F0ZWQgd2l0aCBhbGwgcmVsZXZhbnQgc2NvcGVzLlxuICpcbiAqIFlvdSBkb24ndCAqYWx3YXlzKiBuZWVkIHRvIHRocm93IHRoaXMgc3BlY2lmaWMgZXJyb3IsIGFzIENvZGEgd2lsbCBpbnRlcnByZXQgYSA0MDMgKEZvcmJpZGRlbilcbiAqIHN0YXR1cyBjb2RlIGVycm9yIGFzIGEgTWlzc2luZ1Njb3Blc0Vycm9yIHdoZW4gdGhlIHVzZXIncyBjb25uZWN0aW9uIHdhcyBtYWRlIHdpdGhvdXQgYWxsXG4gKiBjdXJyZW50bHkgcmVsZXZhbnQgc2NvcGVzLiBUaGlzIGVycm9yIGV4aXN0cyBiZWNhdXNlIHRoYXQgZGVmYXVsdCBiZWhhdmlvciBpcyBpbnN1ZmZpY2llbnQgaWZcbiAqIHRoZSBPQXV0aCBzZXJ2aWNlIGRvZXMgbm90IHNldCBhIDQwMyBzdGF0dXMgY29kZSAodGhlIE9BdXRoIHNwZWMgZG9lc24ndCBzcGVjaWZpY2FsbHkgcmVxdWlyZVxuICogdGhlbSB0bywgYWZ0ZXIgYWxsKS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgdHNcbiAqIHRyeSB7XG4gKiAgIGxldCByZXNwb25zZSA9IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gKiAgICAgLy8gLi4uXG4gKiAgIH0pO1xuICogfSBjYXRjaCAoZXJyb3IpIHtcbiAqICAgLy8gRGV0ZXJtaW5lIGlmIHRoZSBlcnJvciBpcyBkdWUgdG8gbWlzc2luZyBzY29wZXMuXG4gKiAgIGlmIChlcnJvci5zdGF0dXNDb2RlID09IDQwMCAmJiBlcnJvci5ib2R5Py5tZXNzYWdlLmluY2x1ZGVzKFwicGVybWlzc2lvblwiKSkge1xuICogICAgIHRocm93IG5ldyBjb2RhLk1pc3NpbmdTY29wZXNFcnJvcigpO1xuICogICB9XG4gKiAgIC8vIEVsc2UgaGFuZGxlIG9yIHRocm93IHRoZSBlcnJvciBhcyBub3JtYWwuXG4gKiB9XG4gKiBgYGBcbiAqXG4gKiBAc2VlXG4gKiAtIFtHdWlkZTogQXV0aGVudGljYXRpbmcgdXNpbmcgT0F1dGhdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2Jhc2ljcy9hdXRoZW50aWNhdGlvbi9vYXV0aDIvI3RyaWdnZXJpbmctYS1wcm9tcHQpXG4gKi9cbmNsYXNzIE1pc3NpbmdTY29wZXNFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKiogQGhpZGRlbiAqL1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UpIHtcbiAgICAgICAgc3VwZXIobWVzc2FnZSB8fCAnQWRkaXRpb25hbCBwZXJtaXNzaW9ucyBhcmUgcmVxdWlyZWQnKTtcbiAgICAgICAgLyoqXG4gICAgICAgICAqIFRoZSBuYW1lIG9mIHRoZSBlcnJvciwgZm9yIGlkZW50aWZpY2F0aW9uIHB1cnBvc2VzLlxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5uYW1lID0gJ01pc3NpbmdTY29wZXNFcnJvcic7XG4gICAgfVxuICAgIC8qKiBSZXR1cm5zIGlmIHRoZSBlcnJvciBpcyBhbiBpbnN0YW5jZSBvZiBNaXNzaW5nU2NvcGVzRXJyb3IuIE5vdGUgdGhhdCBgaW5zdGFuY2VvZmAgbWF5IG5vdCB3b3JrLiAqL1xuICAgIHN0YXRpYyBpc01pc3NpbmdTY29wZXNFcnJvcihlcnIpIHtcbiAgICAgICAgcmV0dXJuICduYW1lJyBpbiBlcnIgJiYgZXJyLm5hbWUgPT09IE1pc3NpbmdTY29wZXNFcnJvci5uYW1lO1xuICAgIH1cbn1cbmV4cG9ydHMuTWlzc2luZ1Njb3Blc0Vycm9yID0gTWlzc2luZ1Njb3Blc0Vycm9yO1xuLyoqXG4gKiBBbiBlcnJvciB0aGF0IHdpbGwgYmUgdGhyb3duIGJ5IHtAbGluayBGZXRjaGVyLmZldGNofSB3aGVuIHRoZSByZXNwb25zZSBib2R5IGZyb20gdGhlIGV4dGVybmFsIHN5c3RlbVxuICogZXhjZWVkcyBwYWNrcyBwbGF0Zm9ybSBsaW1pdHNcbiAqXG4gKiBUaGlzIGVycm9yIGNhbiBiZSBjYXVnaHQgYW5kIHJldHJpZWQgYnkgcmVxdWVzdGluZyBsZXNzIGRhdGEgZnJvbSB0aGUgZXh0ZXJuYWwgc3lzdGVtIHRocm91Z2hcbiAqIGEgc21hbGxlciBwYWdlIHNpemUgb3Igb21pdHRpbmcgbGFyZ2UgZmllbGRzLlxuICpcbiAqIEBoaWRkZW5cbiAqL1xuY2xhc3MgUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKiogQGhpZGRlbiAqL1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UpIHtcbiAgICAgICAgc3VwZXIobWVzc2FnZSB8fCAnUmVzcG9uc2Ugc2l6ZSB0b28gbGFyZ2UnKTtcbiAgICAgICAgLyoqXG4gICAgICAgICAqIFRoZSBuYW1lIG9mIHRoZSBlcnJvciwgZm9yIGlkZW50aWZpY2F0aW9uIHB1cnBvc2VzLlxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5uYW1lID0gJ1Jlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3InO1xuICAgIH1cbiAgICAvKiogUmV0dXJucyBpZiB0aGUgZXJyb3IgaXMgYW4gaW5zdGFuY2Ugb2YgUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvci4gTm90ZSB0aGF0IGBpbnN0YW5jZW9mYCBtYXkgbm90IHdvcmsuICovXG4gICAgc3RhdGljIGlzUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvcihlcnIpIHtcbiAgICAgICAgcmV0dXJuICduYW1lJyBpbiBlcnIgJiYgZXJyLm5hbWUgPT09IFJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IubmFtZTtcbiAgICB9XG59XG5leHBvcnRzLlJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IgPSBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yO1xuLyoqXG4gKiBIZWxwZXIgdG8gZGV0ZXJtaW5lIGlmIGFuIGVycm9yIGlzIGNvbnNpZGVyZWQgdXNlci12aXNpYmxlIGFuZCBjYW4gYmUgc2hvd24gaW4gdGhlIFVJLlxuICogU2VlIHtAbGluayBVc2VyVmlzaWJsZUVycm9yfS5cbiAqIEBwYXJhbSBlcnJvciBBbnkgZXJyb3Igb2JqZWN0LlxuICovXG5mdW5jdGlvbiBpc1VzZXJWaXNpYmxlRXJyb3IoZXJyb3IpIHtcbiAgICByZXR1cm4gJ2lzVXNlclZpc2libGUnIGluIGVycm9yICYmIGVycm9yLmlzVXNlclZpc2libGU7XG59XG5leHBvcnRzLmlzVXNlclZpc2libGVFcnJvciA9IGlzVXNlclZpc2libGVFcnJvcjtcbmZ1bmN0aW9uIGlzRHluYW1pY1N5bmNUYWJsZShzeW5jVGFibGUpIHtcbiAgICByZXR1cm4gJ2lzRHluYW1pYycgaW4gc3luY1RhYmxlO1xufVxuZXhwb3J0cy5pc0R5bmFtaWNTeW5jVGFibGUgPSBpc0R5bmFtaWNTeW5jVGFibGU7XG5mdW5jdGlvbiB3cmFwTWV0YWRhdGFGdW5jdGlvbihmbk9yRm9ybXVsYSkge1xuICAgIHJldHVybiB0eXBlb2YgZm5PckZvcm11bGEgPT09ICdmdW5jdGlvbicgPyBtYWtlTWV0YWRhdGFGb3JtdWxhKGZuT3JGb3JtdWxhKSA6IGZuT3JGb3JtdWxhO1xufVxuZXhwb3J0cy53cmFwTWV0YWRhdGFGdW5jdGlvbiA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uO1xuZnVuY3Rpb24gdHJhbnNmb3JtVG9BcnJheVNjaGVtYShzY2hlbWEpIHtcbiAgICBpZiAoKHNjaGVtYSA9PT0gbnVsbCB8fCBzY2hlbWEgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHNjaGVtYS50eXBlKSA9PT0gc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5KSB7XG4gICAgICAgIHJldHVybiBzY2hlbWE7XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IHNjaGVtYSxcbiAgICAgICAgfTtcbiAgICB9XG59XG5mdW5jdGlvbiB3cmFwR2V0U2NoZW1hKGdldFNjaGVtYSkge1xuICAgIGlmICghZ2V0U2NoZW1hKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgLi4uZ2V0U2NoZW1hLFxuICAgICAgICBleGVjdXRlKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgY29uc3Qgc2NoZW1hID0gZ2V0U2NoZW1hLmV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIGlmICgoMCwgb2JqZWN0X3V0aWxzXzIuaXNQcm9taXNlKShzY2hlbWEpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHNjaGVtYS50aGVuKHZhbHVlID0+IHRyYW5zZm9ybVRvQXJyYXlTY2hlbWEodmFsdWUpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cmFuc2Zvcm1Ub0FycmF5U2NoZW1hKHNjaGVtYSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgfTtcbn1cbmV4cG9ydHMud3JhcEdldFNjaGVtYSA9IHdyYXBHZXRTY2hlbWE7XG4vKipcbiAqIENyZWF0ZSBhIGRlZmluaXRpb24gZm9yIGEgcGFyYW1ldGVyIGZvciBhIGZvcm11bGEgb3Igc3luYy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlUGFyYW1ldGVyKHt0eXBlOiBQYXJhbWV0ZXJUeXBlLlN0cmluZywgbmFtZTogJ215UGFyYW0nLCBkZXNjcmlwdGlvbjogJ015IGRlc2NyaXB0aW9uJ30pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZVBhcmFtZXRlcih7dHlwZTogUGFyYW1ldGVyVHlwZS5TdHJpbmdBcnJheSwgbmFtZTogJ215QXJyYXlQYXJhbScsIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24nfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZVBhcmFtZXRlcihwYXJhbURlZmluaXRpb24pIHtcbiAgICBjb25zdCB7IHR5cGUsIGF1dG9jb21wbGV0ZTogYXV0b2NvbXBsZXRlRGVmT3JJdGVtcywgY3Jhd2xTdHJhdGVneTogY3Jhd2xTdHJhdGVneURlZiwgYWxsb3dNYW51YWxJbnB1dDogYWxsb3dNYW51YWxJbnB1dERlZiwgLi4ucmVzdCB9ID0gcGFyYW1EZWZpbml0aW9uO1xuICAgIGNvbnN0IGFjdHVhbFR5cGUgPSBhcGlfdHlwZXNfNC5QYXJhbWV0ZXJUeXBlSW5wdXRNYXBbdHlwZV07XG4gICAgbGV0IGF1dG9jb21wbGV0ZTtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShhdXRvY29tcGxldGVEZWZPckl0ZW1zKSkge1xuICAgICAgICBjb25zdCBhdXRvY29tcGxldGVEZWYgPSBtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhKGF1dG9jb21wbGV0ZURlZk9ySXRlbXMpO1xuICAgICAgICBhdXRvY29tcGxldGUgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihhdXRvY29tcGxldGVEZWYpO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgYXV0b2NvbXBsZXRlID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oYXV0b2NvbXBsZXRlRGVmT3JJdGVtcyk7XG4gICAgfVxuICAgIGxldCBjcmF3bFN0cmF0ZWd5O1xuICAgIGlmIChjcmF3bFN0cmF0ZWd5RGVmKSB7XG4gICAgICAgIGlmIChjcmF3bFN0cmF0ZWd5RGVmLnBhcmVudFRhYmxlKSB7XG4gICAgICAgICAgICBjb25zdCB7IHRhYmxlTmFtZSwgcHJvcGVydHlLZXksIGluaGVyaXRQZXJtaXNzaW9ucyB9ID0gY3Jhd2xTdHJhdGVneURlZi5wYXJlbnRUYWJsZTtcbiAgICAgICAgICAgIGNyYXdsU3RyYXRlZ3kgPSB7XG4gICAgICAgICAgICAgICAgcGFyZW50VGFibGU6IHtcbiAgICAgICAgICAgICAgICAgICAgdGFibGVOYW1lLFxuICAgICAgICAgICAgICAgICAgICBwcm9wZXJ0eUtleTogKDAsIHNjaGVtYV82Lm5vcm1hbGl6ZVNjaGVtYUtleSkocHJvcGVydHlLZXkpLFxuICAgICAgICAgICAgICAgICAgICBpbmhlcml0UGVybWlzc2lvbnMsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBjcmF3bFN0cmF0ZWd5ID0gY3Jhd2xTdHJhdGVneURlZjtcbiAgICAgICAgfVxuICAgIH1cbiAgICAvLyBEZWZhdWx0IHRvIHRydWUgaWYgbm90IHNwZWNpZmllZC5cbiAgICBjb25zdCBhbGxvd01hbnVhbElucHV0ID0gIShhbGxvd01hbnVhbElucHV0RGVmID09PSBmYWxzZSk7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoe1xuICAgICAgICAuLi5yZXN0LFxuICAgICAgICBhbGxvd01hbnVhbElucHV0LFxuICAgICAgICBhdXRvY29tcGxldGUsXG4gICAgICAgIHR5cGU6IGFjdHVhbFR5cGUsXG4gICAgICAgIGNyYXdsU3RyYXRlZ3ksXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VQYXJhbWV0ZXIgPSBtYWtlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlU3RyaW5nUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZyB9KTtcbn1cbmV4cG9ydHMubWFrZVN0cmluZ1BhcmFtZXRlciA9IG1ha2VTdHJpbmdQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VTdHJpbmdBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEzLnN0cmluZ0FycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXIgPSBtYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VOdW1lcmljUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlciB9KTtcbn1cbmV4cG9ydHMubWFrZU51bWVyaWNQYXJhbWV0ZXIgPSBtYWtlTnVtZXJpY1BhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEyLm51bWJlckFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyID0gbWFrZU51bWVyaWNBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUJvb2xlYW5QYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuYm9vbGVhbiB9KTtcbn1cbmV4cG9ydHMubWFrZUJvb2xlYW5QYXJhbWV0ZXIgPSBtYWtlQm9vbGVhblBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzcuYm9vbGVhbkFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlQm9vbGVhbkFycmF5UGFyYW1ldGVyID0gbWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZURhdGVQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuZGF0ZSB9KTtcbn1cbmV4cG9ydHMubWFrZURhdGVQYXJhbWV0ZXIgPSBtYWtlRGF0ZVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZURhdGVBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzguZGF0ZUFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlRGF0ZUFycmF5UGFyYW1ldGVyID0gbWFrZURhdGVBcnJheVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUh0bWxQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuaHRtbCB9KTtcbn1cbmV4cG9ydHMubWFrZUh0bWxQYXJhbWV0ZXIgPSBtYWtlSHRtbFBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUh0bWxBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzEwLmh0bWxBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUh0bWxBcnJheVBhcmFtZXRlciA9IG1ha2VIdG1sQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VJbWFnZVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5pbWFnZSB9KTtcbn1cbmV4cG9ydHMubWFrZUltYWdlUGFyYW1ldGVyID0gbWFrZUltYWdlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlSW1hZ2VBcnJheVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzExLmltYWdlQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VJbWFnZUFycmF5UGFyYW1ldGVyID0gbWFrZUltYWdlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VGaWxlUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmZpbGUgfSk7XG59XG5leHBvcnRzLm1ha2VGaWxlUGFyYW1ldGVyID0gbWFrZUZpbGVQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VGaWxlQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc185LmZpbGVBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUZpbGVBcnJheVBhcmFtZXRlciA9IG1ha2VGaWxlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VVc2VyVmlzaWJsZUVycm9yKG1zZykge1xuICAgIHJldHVybiBuZXcgVXNlclZpc2libGVFcnJvcihtc2cpO1xufVxuZXhwb3J0cy5tYWtlVXNlclZpc2libGVFcnJvciA9IG1ha2VVc2VyVmlzaWJsZUVycm9yO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBjaGVjayhjb25kaXRpb24sIG1zZykge1xuICAgIGlmICghY29uZGl0aW9uKSB7XG4gICAgICAgIHRocm93IG1ha2VVc2VyVmlzaWJsZUVycm9yKG1zZyk7XG4gICAgfVxufVxuZXhwb3J0cy5jaGVjayA9IGNoZWNrO1xuZnVuY3Rpb24gaXNPYmplY3RQYWNrRm9ybXVsYShmbikge1xuICAgIHJldHVybiBmbi5yZXN1bHRUeXBlID09PSBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdDtcbn1cbmV4cG9ydHMuaXNPYmplY3RQYWNrRm9ybXVsYSA9IGlzT2JqZWN0UGFja0Zvcm11bGE7XG5mdW5jdGlvbiBpc1N0cmluZ1BhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIGZuLnJlc3VsdFR5cGUgPT09IGFwaV90eXBlc182LlR5cGUuc3RyaW5nO1xufVxuZXhwb3J0cy5pc1N0cmluZ1BhY2tGb3JtdWxhID0gaXNTdHJpbmdQYWNrRm9ybXVsYTtcbmZ1bmN0aW9uIGlzU3luY1BhY2tGb3JtdWxhKGZuKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4oZm4uaXNTeW5jRm9ybXVsYSk7XG59XG5leHBvcnRzLmlzU3luY1BhY2tGb3JtdWxhID0gaXNTeW5jUGFja0Zvcm11bGE7XG4vKipcbiAqIFBvc3NpYmxlIG91dGNvbWVzIGZvciBhIHNpbmdsZSBzeW5jIHVwZGF0ZS5cbiAqIEBoaWRkZW5cbiAqL1xudmFyIFVwZGF0ZU91dGNvbWU7XG4oZnVuY3Rpb24gKFVwZGF0ZU91dGNvbWUpIHtcbiAgICBVcGRhdGVPdXRjb21lW1wiU3VjY2Vzc1wiXSA9IFwic3VjY2Vzc1wiO1xuICAgIFVwZGF0ZU91dGNvbWVbXCJFcnJvclwiXSA9IFwiZXJyb3JcIjtcbn0pKFVwZGF0ZU91dGNvbWUgfHwgKGV4cG9ydHMuVXBkYXRlT3V0Y29tZSA9IFVwZGF0ZU91dGNvbWUgPSB7fSkpO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICpcbiAqIEhlbHBlciBmb3IgcmV0dXJuaW5nIHRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBudW1iZXIuIEFkZHMgcmVzdWx0IHR5cGUgaW5mb3JtYXRpb25cbiAqIHRvIGEgZ2VuZXJpYyBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogQHBhcmFtIGRlZmluaXRpb24gVGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIG51bWJlci5cbiAqL1xuZnVuY3Rpb24gbWFrZU51bWVyaWNGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwgeyByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm51bWJlciB9KTtcbn1cbmV4cG9ydHMubWFrZU51bWVyaWNGb3JtdWxhID0gbWFrZU51bWVyaWNGb3JtdWxhO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICpcbiAqIEhlbHBlciBmb3IgcmV0dXJuaW5nIHRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBzdHJpbmcuIEFkZHMgcmVzdWx0IHR5cGUgaW5mb3JtYXRpb25cbiAqIHRvIGEgZ2VuZXJpYyBmb3JtdWxhIGRlZmluaXRpb24uXG4gKlxuICogQHBhcmFtIGRlZmluaXRpb24gVGhlIGRlZmluaXRpb24gb2YgYSBmb3JtdWxhIHRoYXQgcmV0dXJucyBhIHN0cmluZy5cbiAqL1xuZnVuY3Rpb24gbWFrZVN0cmluZ0Zvcm11bGEoZGVmaW5pdGlvbikge1xuICAgIGNvbnN0IHsgcmVzcG9uc2UgfSA9IGRlZmluaXRpb247XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIGRlZmluaXRpb24sIHtcbiAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmcsXG4gICAgICAgIC4uLihyZXNwb25zZSAmJiB7IHNjaGVtYTogcmVzcG9uc2Uuc2NoZW1hIH0pLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlU3RyaW5nRm9ybXVsYSA9IG1ha2VTdHJpbmdGb3JtdWxhO1xuLyoqXG4gKiBDcmVhdGVzIGEgZm9ybXVsYSBkZWZpbml0aW9uLlxuICpcbiAqIFlvdSBtdXN0IGluZGljYXRlIHRoZSBraW5kIG9mIHZhbHVlIHRoYXQgdGhpcyBmb3JtdWxhIHJldHVybnMgKHN0cmluZywgbnVtYmVyLCBib29sZWFuLCBhcnJheSwgb3Igb2JqZWN0KVxuICogdXNpbmcgdGhlIGByZXN1bHRUeXBlYCBmaWVsZC5cbiAqXG4gKiBGb3JtdWxhcyBhbHdheXMgcmV0dXJuIGJhc2ljIHR5cGVzLCBidXQgeW91IG1heSBvcHRpb25hbGx5IGdpdmUgYSB0eXBlIGhpbnQgdXNpbmdcbiAqIGBjb2RhVHlwZWAgdG8gdGVsbCBDb2RhIGhvdyB0byBpbnRlcnByZXQgYSBnaXZlbiB2YWx1ZS4gRm9yIGV4YW1wbGUsIHlvdSBjYW4gcmV0dXJuXG4gKiBhIHN0cmluZyB0aGF0IHJlcHJlc2VudHMgYSBkYXRlLCBidXQgdXNlIGBjb2RhVHlwZTogVmFsdWVUeXBlLkRhdGVgIHRvIHRlbGwgQ29kYVxuICogdG8gaW50ZXJwcmV0IGFzIGEgZGF0ZSBpbiBhIGRvY3VtZW50LlxuICpcbiAqIElmIHlvdXIgZm9ybXVsYSByZXR1cm5zIGFuIG9iamVjdCwgeW91IG11c3QgcHJvdmlkZSBhIGBzY2hlbWFgIHByb3BlcnR5IHRoYXQgZGVzY3JpYmVzXG4gKiB0aGUgc3RydWN0dXJlIG9mIHRoZSBvYmplY3QuIFNlZSB7QGxpbmsgbWFrZU9iamVjdFNjaGVtYX0gZm9yIGhvdyB0byBjb25zdHJ1Y3QgYW4gb2JqZWN0IHNjaGVtYS5cbiAqXG4gKiBJZiB5b3VyIGZvcm11bGEgcmV0dXJucyBhIGxpc3QgKGFycmF5KSwgeW91IG11c3QgcHJvdmlkZSBhbiBgaXRlbXNgIHByb3BlcnR5IHRoYXQgZGVzY3JpYmVzXG4gKiB3aGF0IHRoZSBlbGVtZW50cyBvZiB0aGUgYXJyYXkgYXJlLiBUaGlzIGNvdWxkIGJlIGEgc2ltcGxlIHNjaGVtYSBsaWtlIGB7dHlwZTogVmFsdWVUeXBlLlN0cmluZ31gXG4gKiBpbmRpY2F0aW5nIHRoYXQgdGhlIGFycmF5IGVsZW1lbnRzIGFyZSBhbGwganVzdCBzdHJpbmdzLCBvciBpdCBjb3VsZCBiZSBhbiBvYmplY3Qgc2NoZW1hXG4gKiBjcmVhdGVkIHVzaW5nIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfSBpZiB0aGUgZWxlbWVudHMgYXJlIG9iamVjdHMuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIG5hbWU6ICdIZWxsbycsIC4uLn0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIGNvZGFUeXBlOiBWYWx1ZVR5cGUuSHRtbCwgbmFtZTogJ0hlbGxvSHRtbCcsIC4uLn0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5BcnJheSwgaXRlbXM6IHt0eXBlOiBWYWx1ZVR5cGUuU3RyaW5nfSwgbmFtZTogJ0hlbGxvU3RyaW5nQXJyYXknLCAuLi59KTtcbiAqIGBgYFxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VGb3JtdWxhKHtcbiAqICAgcmVzdWx0VHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAqICAgc2NoZW1hOiBtYWtlT2JqZWN0U2NoZW1hKHt0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LCBwcm9wZXJ0aWVzOiB7Li4ufX0pLFxuICogICBuYW1lOiAnSGVsbG9PYmplY3QnLFxuICogICAuLi5cbiAqIH0pO1xuICogYGBgXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZUZvcm11bGEoe1xuICogICByZXN1bHRUeXBlOiBWYWx1ZVR5cGUuQXJyYXksXG4gKiAgIGl0ZW1zOiBtYWtlT2JqZWN0U2NoZW1hKHt0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LCBwcm9wZXJ0aWVzOiB7Li4ufX0pLFxuICogICBuYW1lOiAnSGVsbG9PYmplY3RBcnJheScsXG4gKiAgIC4uLlxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZUZvcm11bGEoZnVsbERlZmluaXRpb24pIHtcbiAgICBsZXQgZm9ybXVsYTtcbiAgICBzd2l0Y2ggKGZ1bGxEZWZpbml0aW9uLnJlc3VsdFR5cGUpIHtcbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuU3RyaW5nOiB7XG4gICAgICAgICAgICAvLyB2ZXJ5IHN0cmFuZ2UgdHMga25vd3MgdGhhdCBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSBpcyBTdHJpbmdIaW50VHlwZXMgYnV0IGRvZXNuJ3Qga25vdyBpZlxuICAgICAgICAgICAgLy8gZnVsbERlZmluaXRpb24gaXMgU3RyaW5nRm9ybXVsYURlZlYyLlxuICAgICAgICAgICAgY29uc3QgZGVmID0ge1xuICAgICAgICAgICAgICAgIC4uLmZ1bGxEZWZpbml0aW9uLFxuICAgICAgICAgICAgICAgIGNvZGFUeXBlOiAnY29kYVR5cGUnIGluIGZ1bGxEZWZpbml0aW9uID8gZnVsbERlZmluaXRpb24uY29kYVR5cGUgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgZm9ybXVsYVNjaGVtYTogJ3NjaGVtYScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5zY2hlbWEgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGNvZGFUeXBlLCBmb3JtdWxhU2NoZW1hLCAuLi5yZXN0IH0gPSBkZWY7XG4gICAgICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKShjb2RhVHlwZSAhPT0gc2NoZW1hXzEuVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LCAnVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0IGlzIG5vdCBzdXBwb3J0ZWQgZm9yIGZvcm11bGEgcmVzdWx0IHR5cGVzLicpO1xuICAgICAgICAgICAgY29uc3Qgc3RyaW5nRm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgICAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSB8fCAoY29kYVR5cGUgPyB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5TdHJpbmcsIGNvZGFUeXBlIH0gOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBzdHJpbmdGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuTnVtYmVyOiB7XG4gICAgICAgICAgICBjb25zdCBkZWYgPSB7XG4gICAgICAgICAgICAgICAgLi4uZnVsbERlZmluaXRpb24sXG4gICAgICAgICAgICAgICAgY29kYVR5cGU6ICdjb2RhVHlwZScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5jb2RhVHlwZSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmb3JtdWxhU2NoZW1hOiAnc2NoZW1hJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLnNjaGVtYSA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBjb25zdCB7IG9uRXJyb3I6IF8sIHJlc3VsdFR5cGU6IHVudXNlZCwgY29kYVR5cGUsIGZvcm11bGFTY2hlbWEsIC4uLnJlc3QgfSA9IGRlZjtcbiAgICAgICAgICAgIGNvbnN0IG51bWVyaWNGb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5udW1iZXIsXG4gICAgICAgICAgICAgICAgc2NoZW1hOiBmb3JtdWxhU2NoZW1hIHx8IChjb2RhVHlwZSA/IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLk51bWJlciwgY29kYVR5cGUgfSA6IHVuZGVmaW5lZCksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IG51bWVyaWNGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuQm9vbGVhbjoge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIC4uLnJlc3QgfSA9IGZ1bGxEZWZpbml0aW9uO1xuICAgICAgICAgICAgY29uc3QgYm9vbGVhbkZvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLmJvb2xlYW4sXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IGJvb2xlYW5Gb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgY2FzZSBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXk6IHtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCBpdGVtcywgLi4ucmVzdCB9ID0gZnVsbERlZmluaXRpb247XG4gICAgICAgICAgICBjb25zdCBhcnJheUZvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICAvLyBUeXBlT2Y8U2NoZW1hVHlwZTxBcnJheVNjaGVtYTxTY2hlbWFUPj4+IGlzIGFsd2F5cyBUeXBlLm9iamVjdCBidXQgVFMgY2FuJ3QgaW5mZXIgdGhpcy5cbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgICAgICAgICAvLyBUaGUgZGVlcENvcHkoKSBpcyBoZXJlIHRvIGRyb3AgcHJvcGVydHkgb3B0aW9uIGZ1bmN0aW9ucywgd2hpY2ggaGF2ZSBubyBlZmZlY3Qgb24gbm9uLXN5bmMgZm9ybXVsYXMuXG4gICAgICAgICAgICAgICAgc2NoZW1hOiAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKCgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LCBpdGVtcyB9KSksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IGFycmF5Rm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLk9iamVjdDoge1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIHNjaGVtYSwgLi4ucmVzdCB9ID0gZnVsbERlZmluaXRpb247XG4gICAgICAgICAgICAvLyBuZWVkIGEgZm9yY2UgY2FzdCBzaW5jZSBleGVjdXRlIGhhcyBhIGRpZmZlcmVudCByZXR1cm4gdmFsdWUgZHVlIHRvIGtleSBub3JtYWxpemF0aW9uLlxuICAgICAgICAgICAgY29uc3Qgb2JqZWN0Rm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICAgICAgICAgIC8vIFRoZSBkZWVwQ29weSgpIGlzIGhlcmUgdG8gZHJvcCBwcm9wZXJ0eSBvcHRpb24gZnVuY3Rpb25zLCB3aGljaCBoYXZlIG5vIGVmZmVjdCBvbiBub24tc3luYyBmb3JtdWxhcy5cbiAgICAgICAgICAgICAgICBzY2hlbWE6ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoc2NoZW1hKSksXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZm9ybXVsYSA9IG9iamVjdEZvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgcmV0dXJuICgwLCBlbnN1cmVfMi5lbnN1cmVVbnJlYWNoYWJsZSkoZnVsbERlZmluaXRpb24pO1xuICAgIH1cbiAgICBjb25zdCBvbkVycm9yID0gZnVsbERlZmluaXRpb24ub25FcnJvcjtcbiAgICBpZiAob25FcnJvcikge1xuICAgICAgICBjb25zdCB3cmFwcGVkRXhlY3V0ZSA9IGZvcm11bGEuZXhlY3V0ZTtcbiAgICAgICAgZm9ybXVsYS5leGVjdXRlID0gYXN5bmMgZnVuY3Rpb24gKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gb25FcnJvcihlcnIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZm9ybXVsYSwgZnVsbERlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbn1cbmV4cG9ydHMubWFrZUZvcm11bGEgPSBtYWtlRm9ybXVsYTtcbmZ1bmN0aW9uIG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHNBcnJheShyZXN1bHRzKSB7XG4gICAgcmV0dXJuIHJlc3VsdHMubWFwKHIgPT4ge1xuICAgICAgICBpZiAodHlwZW9mIHIgPT09ICdvYmplY3QnICYmIE9iamVjdC5rZXlzKHIpLmxlbmd0aCA9PT0gMiAmJiAnZGlzcGxheScgaW4gciAmJiAndmFsdWUnIGluIHIpIHtcbiAgICAgICAgICAgIHJldHVybiB7IGRpc3BsYXk6IHIuZGlzcGxheSwgdmFsdWU6IHIudmFsdWUgfTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geyBkaXNwbGF5OiB1bmRlZmluZWQsIHZhbHVlOiByIH07XG4gICAgfSk7XG59XG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzKHJlc3VsdHMpIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShyZXN1bHRzKSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcmVzdWx0czogbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0c0FycmF5KHJlc3VsdHMpLFxuICAgICAgICB9O1xuICAgIH1cbiAgICBjb25zdCB7IHJlc3VsdDogcmVzdWx0c0FycmF5LCAuLi5vdGhlclByb3BzIH0gPSByZXN1bHRzO1xuICAgIHJldHVybiB7XG4gICAgICAgIHJlc3VsdHM6IG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHNBcnJheShyZXN1bHRzQXJyYXkpLFxuICAgICAgICAuLi5vdGhlclByb3BzLFxuICAgIH07XG59XG5leHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHMgPSBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzO1xuLyoqXG4gKiBBIHdyYXBwZXIgdGhhdCBnZW5lcmF0ZXMgYSBmb3JtdWxhIGRlZmluaXRpb24gZnJvbSB0aGUgZnVuY3Rpb24gdGhhdCBpbXBsZW1lbnRzIGEgbWV0YWRhdGEgZm9ybXVsYS5cbiAqIEl0IGlzIHVuY29tbW9uIHRvIGV2ZXIgbmVlZCB0byBjYWxsIHRoaXMgZGlyZWN0bHksIG5vcm1hbGx5IHlvdSB3b3VsZCBqdXN0IGRlZmluZSB0aGUgSmF2YVNjcmlwdFxuICogZnVuY3Rpb24gaW1wbGVtZW50YXRpb24sIGFuZCBDb2RhIHdpbGwgd3JhcCBpdCB3aXRoIHRoaXMgdG8gZ2VuZXJhdGUgYSBmdWxsIG1ldGFkYXRhIGZvcm11bGFcbiAqIGRlZmluaXRpb24uXG4gKlxuICogQWxsIGZ1bmN0aW9uLWxpa2UgYmVoYXZpb3IgaW4gYSBwYWNrIGlzIHVsdGltYXRlbHkgaW1wbGVtZW50ZWQgdXNpbmcgZm9ybXVsYXMsIGxpa2UgeW91IHdvdWxkXG4gKiBkZWZpbmUgdXNpbmcge0BsaW5rIG1ha2VGb3JtdWxhfS4gVGhhdCBpcywgYSBmb3JtdWxhIHdpdGggYSBuYW1lLCBkZXNjcmlwdGlvbiwgcGFyYW1ldGVyIGxpc3QsXG4gKiBhbmQgYW4gYGV4ZWN1dGVgIGZ1bmN0aW9uIGJvZHkuIFRoaXMgaW5jbHVkZXMgc3VwcG9ydGluZyB1dGlsaXRpZXMgbGlrZSBwYXJhbWV0ZXIgYXV0b2NvbXBsZXRlIGZ1bmN0aW9ucy5cbiAqIFRoaXMgd3JhcHBlciBzaW1wbHkgYWRkcyB0aGUgc3Vycm91bmRpbmcgYm9pbGVycGxhdGUgZm9yIGEgZ2l2ZW4gSmF2YVNjcmlwdCBmdW5jdGlvbiBzbyB0aGF0XG4gKiBpdCBpcyBzaGFwZWQgbGlrZSBhIENvZGEgZm9ybXVsYSB0byBiZSB1c2VkIGF0IHJ1bnRpbWUuXG4gKi9cbmZ1bmN0aW9uIG1ha2VNZXRhZGF0YUZvcm11bGEoZXhlY3V0ZSwgb3B0aW9ucykge1xuICAgIHJldHVybiBtYWtlT2JqZWN0Rm9ybXVsYSh7XG4gICAgICAgIG5hbWU6ICdnZXRNZXRhZGF0YScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnR2V0cyBtZXRhZGF0YScsXG4gICAgICAgIC8vIEZvcm11bGEgY29udGV4dCBpcyBzZXJpYWxpemVkIGhlcmUgYmVjYXVzZSB3ZSBkbyBub3Qgd2FudCB0byBwYXNzIG9iamVjdHMgaW50b1xuICAgICAgICAvLyByZWd1bGFyIHBhY2sgZnVuY3Rpb25zICh3aGljaCB0aGlzIGlzKVxuICAgICAgICBleGVjdXRlKFtzZWFyY2gsIHNlcmlhbGl6ZWRGb3JtdWxhQ29udGV4dF0sIGNvbnRleHQpIHtcbiAgICAgICAgICAgIGxldCBmb3JtdWxhQ29udGV4dCA9IHt9O1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBmb3JtdWxhQ29udGV4dCA9IEpTT04ucGFyc2Uoc2VyaWFsaXplZEZvcm11bGFDb250ZXh0IHx8ICcnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICAvLyAgSWdub3JlLlxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gVE9ETyhvbGVnKTogb25jZSBNZXRhZGF0YUZ1bmN0aW9uIHR5cGVzIGFyZSBmaXhlZCwgcmVtb3ZlIG5vbi1udWxsIGFzc2VydGlvbi5cbiAgICAgICAgICAgIHJldHVybiBleGVjdXRlKGNvbnRleHQsIHNlYXJjaCwgZm9ybXVsYUNvbnRleHQpO1xuICAgICAgICB9LFxuICAgICAgICBwYXJhbWV0ZXJzOiBbXG4gICAgICAgICAgICBtYWtlUGFyYW1ldGVyKHtcbiAgICAgICAgICAgICAgICB0eXBlOiBhcGlfdHlwZXNfMy5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgICAgICAgICAgICBuYW1lOiAnc2VhcmNoJyxcbiAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogJ01ldGFkYXRhIHRvIHNlYXJjaCBmb3IuJyxcbiAgICAgICAgICAgICAgICBvcHRpb25hbDogdHJ1ZSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgbWFrZVBhcmFtZXRlcih7XG4gICAgICAgICAgICAgICAgdHlwZTogYXBpX3R5cGVzXzMuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICAgICAgICAgICAgbmFtZTogJ2Zvcm11bGFDb250ZXh0JyxcbiAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1NlcmlhbGl6ZWQgSlNPTiBmb3IgbWV0YWRhdGEuJyxcbiAgICAgICAgICAgICAgICBvcHRpb25hbDogdHJ1ZSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICBdLFxuICAgICAgICBleGFtcGxlczogW10sXG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogKG9wdGlvbnMgPT09IG51bGwgfHwgb3B0aW9ucyA9PT0gdm9pZCAwID8gdm9pZCAwIDogb3B0aW9ucy5jb25uZWN0aW9uUmVxdWlyZW1lbnQpIHx8IGFwaV90eXBlc18xLkNvbm5lY3Rpb25SZXF1aXJlbWVudC5PcHRpb25hbCxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IG1ha2VNZXRhZGF0YUZvcm11bGE7XG4vKipcbiAqIEJ1aWxkcyBhIGZvcm11bGEgdG8gc3RvcmUgaW4ge0BsaW5rIFN5bmNUYWJsZVByb3BlcnR5T3B0aW9uc30uXG4gKiBAaGlkZGVuXG4gKi9cbmZ1bmN0aW9uIG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhKHsgZXhlY3V0ZSwgc2NoZW1hLCBuYW1lLCB9KSB7XG4gICAgaWYgKCEoZXhlY3V0ZSBpbnN0YW5jZW9mIEZ1bmN0aW9uKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFZhbHVlIGZvciBleGVjdXRlIG11c3QgYmUgYSBmdW5jdGlvbmApO1xuICAgIH1cbiAgICAvLyBUaGlzIGNhc3QgaXMgbmVjZXNzYXJ5IGZvciB0d28gcmVhc29uczpcbiAgICAvLyAxKSBUaGUgdHlwZSBTY2hlbWFUeXBlPEFycmF5U2NoZW1hPFQ+PiBpcyBlcXVpdmFsZW50IHRvIEFycmF5PFNjaGVtYVR5cGU8VD4+LCBidXQgdHlwZXNjcmlwdCBkb2Vzbid0IGtub3cgdGhhdC5cbiAgICAvLyAyKSBUaGlzIG1ldGFkYXRhIGZ1bmN0aW9uIGl0c2VsZiBoYXMgYSBmbGV4aWJsZSByZXR1cm4gdHlwZSBvZiBlaXRoZXIgQXJyYXk8UmVzdWx0VHlwZT4gb3JcbiAgICAvLyAgICB7cmVzdWx0czogQXJyYXk8UmVzdWx0VHlwZT4sIGNhY2hlVHRsU2VjczogbnVtYmVyfSwgd2hpY2ggaXMgbm90IHNvbWV0aGluZyBhIHBhY2sgc2NoZW1hIGNhbiBuYXRpdmVseSByZXByZXNlbnQuXG4gICAgY29uc3QgZXhlY3V0ZVJldHlwZWQgPSBleGVjdXRlO1xuICAgIC8vIEJlbmQgdGhlIHR5cGUgdG8gc2F0aXNmeSBQYWNrRm9ybXVsYURlZidzIGRlY2xhcmF0aW9uLlxuICAgIGNvbnN0IGlubmVyRXhlY3V0ZSA9IGFzeW5jIChbXSwgY29udGV4dCkgPT4gZXhlY3V0ZVJldHlwZWQoY29udGV4dCk7XG4gICAgY29uc3QgZm9ybXVsYURlZm4gPSB7XG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50Lk9wdGlvbmFsLFxuICAgICAgICBleGVjdXRlOiBpbm5lckV4ZWN1dGUsXG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uOiBgQSBwcm9wZXJ0eSBvcHRpb25zIGZ1bmN0aW9uIGZvciAke25hbWV9YCxcbiAgICAgICAgcGFyYW1ldGVyczogW10sXG4gICAgICAgIHJlc3VsdFR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgICAgaXRlbXM6IHNjaGVtYSxcbiAgICB9O1xuICAgIGNvbnN0IGZvcm11bGEgPSBtYWtlRm9ybXVsYShmb3JtdWxhRGVmbik7XG4gICAgcmV0dXJuIGZvcm11bGE7XG59XG5leHBvcnRzLm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGE7XG4vKipcbiAqIFV0aWxpdHkgdG8gc2VhcmNoIG92ZXIgYW4gYXJyYXkgb2YgYXV0b2NvbXBsZXRlIHJlc3VsdHMgYW5kIHJldHVybiBvbmx5IHRob3NlIHRoYXRcbiAqIG1hdGNoIHRoZSBnaXZlbiBzZWFyY2ggc3RyaW5nLlxuICpcbiAqIFlvdSBjYW4gZG8gdGhpcyB5b3Vyc2VsZiBidXQgdGhpcyBmdW5jdGlvbiBoZWxwcyBzaW1wbGlmeSBtYW55IGNvbW1vbiBzY2VuYXJpb3MuXG4gKiBOb3RlIHRoYXQgaWYgeW91IGhhdmUgYSBoYXJkY29kZWQgbGlzdCBvZiBhdXRvY29tcGxldGUgb3B0aW9ucywgeW91IGNhbiBzaW1wbHkgc3BlY2lmeVxuICogdGhlbSBkaXJlY3RseSBhcyBhIGxpc3QsIHlvdSBuZWVkIG5vdCBhY3R1YWxseSBpbXBsZW1lbnQgYW4gYXV0b2NvbXBsZXRlIGZ1bmN0aW9uLlxuICpcbiAqIFRoZSBwcmltYXJ5IHVzZSBjYXNlIGhlcmUgaXMgZmV0Y2hpbmcgYSBsaXN0IG9mIGFsbCBwb3NzaWJsZSByZXN1bHRzIGZyb20gYW4gQVBJXG4gKiBhbmQgdGhlbiByZWZpbmluZyB0aGVtIHVzaW5nIHRoZSB1c2VyJ3MgY3VycmVudCBzZWFyY2ggc3RyaW5nLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGF1dG9jb21wbGV0ZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCwgc2VhcmNoKSB7XG4gKiAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogXCIvYXBpL2VudGl0aWVzXCJ9KTtcbiAqICAgY29uc3QgYWxsT3B0aW9ucyA9IHJlc3BvbnNlLmJvZHkuZW50aXRpZXMubWFwKGVudGl0eSA9PiBlbnRpdHkubmFtZSk7XG4gKiAgIHJldHVybiBjb2RhLnNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIGFsbE9wdGlvbnMpO1xuICogfVxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIHNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIG9wdGlvbnMpIHtcbiAgICBjb25zdCBub3JtYWxpemVkU2VhcmNoID0gKHNlYXJjaCB8fCAnJykudG9Mb3dlckNhc2UoKTtcbiAgICBjb25zdCBmaWx0ZXJlZCA9IG9wdGlvbnMuZmlsdGVyKG9wdGlvbiA9PiB7XG4gICAgICAgIGNvbnN0IGRpc3BsYXkgPSB0eXBlb2Ygb3B0aW9uID09PSAnc3RyaW5nJyB8fCB0eXBlb2Ygb3B0aW9uID09PSAnbnVtYmVyJyA/IG9wdGlvbiA6IG9wdGlvbi5kaXNwbGF5O1xuICAgICAgICByZXR1cm4gZGlzcGxheS50b1N0cmluZygpLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMobm9ybWFsaXplZFNlYXJjaCk7XG4gICAgfSk7XG4gICAgY29uc3QgbWV0YWRhdGFSZXN1bHRzID0gW107XG4gICAgZm9yIChjb25zdCBvcHRpb24gb2YgZmlsdGVyZWQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBvcHRpb24gPT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgdmFsdWU6IG9wdGlvbixcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBvcHRpb24sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh0eXBlb2Ygb3B0aW9uID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgbWV0YWRhdGFSZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgIHZhbHVlOiBvcHRpb24sXG4gICAgICAgICAgICAgICAgZGlzcGxheTogb3B0aW9uLnRvU3RyaW5nKCksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIG1ldGFkYXRhUmVzdWx0cy5wdXNoKG9wdGlvbik7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShtZXRhZGF0YVJlc3VsdHMpO1xufVxuZXhwb3J0cy5zaW1wbGVBdXRvY29tcGxldGUgPSBzaW1wbGVBdXRvY29tcGxldGU7XG4vKipcbiAqIEEgaGVscGVyIHRvIHNlYXJjaCBvdmVyIGEgbGlzdCBvZiBvYmplY3RzIHJlcHJlc2VudGluZyBjYW5kaWRhdGUgc2VhcmNoIHJlc3VsdHMsXG4gKiBmaWx0ZXJpbmcgdG8gb25seSB0aG9zZSB0aGF0IG1hdGNoIGEgc2VhcmNoIHN0cmluZywgYW5kIGNvbnZlcnRpbmcgdGhlIG1hdGNoaW5nXG4gKiBvYmplY3RzIGludG8gdGhlIGZvcm1hdCBuZWVkZWQgZm9yIGF1dG9jb21wbGV0ZSByZXN1bHRzLlxuICpcbiAqIEEgY2FzZS1pbnNlbnNpdGl2ZSBzZWFyY2ggaXMgcGVyZm9ybWVkIG92ZXIgZWFjaCBvYmplY3QncyBgZGlzcGxheUtleWAgcHJvcGVydHkuXG4gKlxuICogQSBjb21tb24gcGF0dGVybiBmb3IgaW1wbGVtZW50aW5nIGF1dG9jb21wbGV0ZSBmb3IgYSBmb3JtdWxhIHBhdHRlcm4gaXMgdG9cbiAqIG1ha2UgYSByZXF1ZXN0IHRvIGFuIEFQSSBlbmRwb2ludCB0aGF0IHJldHVybnMgYSBsaXN0IG9mIGFsbCBlbnRpdGllcyxcbiAqIGFuZCB0aGVuIHRvIHRha2UgdGhlIHVzZXIncyBwYXJ0aWFsIGlucHV0IGFuZCBzZWFyY2ggb3ZlciB0aG9zZSBlbnRpdGllc1xuICogZm9yIG1hdGNoZXMuIFRoZSBoZWxwZXIgZ2VuZXJhbGl6ZXMgdGhpcyB1c2UgY2FzZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICogICB0eXBlOiBQYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAqICAgbmFtZTogXCJ1c2VySWRcIixcbiAqICAgZGVzY3JpcHRpb246IFwiVGhlIElEIG9mIGEgdXNlci5cIixcbiAqICAgYXV0b2NvbXBsZXRlOiBhc3luYyBmdW5jdGlvbihjb250ZXh0LCBzZWFyY2gpIHtcbiAqICAgICAvLyBTdXBwb3NlIHRoaXMgZW5kcG9pbnQgcmV0dXJucyBhIGxpc3Qgb2YgdXNlcnMgdGhhdCBoYXZlIHRoZSBmb3JtXG4gKiAgICAgLy8gYHtuYW1lOiBcIkphbmUgRG9lXCIsIHVzZXJJZDogMTIzLCBlbWFpbDogXCJqYW5lQGRvZS5jb21cIn1gXG4gKiAgICAgY29uc3QgdXNlcnNSZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaChcIi9hcGkvdXNlcnNcIik7XG4gKiAgICAgLy8gVGhpcyB3aWxsIHNlYXJjaCBvdmVyIHRoZSBuYW1lIHByb3BlcnR5IG9mIGVhY2ggb2JqZWN0IGFuZCBmaWx0ZXIgdG8gb25seVxuICogICAgIC8vIHRob3NlIHRoYXQgbWF0Y2guIFRoZW4gaXQgd2lsbCB0cmFuc2Zvcm0gdGhlIG1hdGNoaW5nIG9iamVjdHMgaW50byB0aGUgZm9ybVxuICogICAgIC8vIGB7ZGlzcGxheTogXCJKYW5lIERvZVwiLCB2YWx1ZTogMTIzfWAgd2hpY2ggaXMgd2hhdCBpcyByZXF1aXJlZCB0byByZW5kZXJcbiAqICAgICAvLyBhdXRvY29tcGxldGUgcmVzcG9uc2VzLlxuICogICAgIHJldHVybiBjb2RhLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMoc2VhcmNoLCB1c2Vyc1Jlc3BvbnNlLmJvZHksIFwibmFtZVwiLCBcInVzZXJJZFwiKTtcbiAqICAgfVxuICogfSk7XG4gKiBgYGBcbiAqL1xuYXN5bmMgZnVuY3Rpb24gYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIG9ianMsIGRpc3BsYXlLZXksIHZhbHVlS2V5KSB7XG4gICAgaWYgKHR5cGVvZiBzZWFyY2ggIT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYEV4cGVjdGluZyBhIHN0cmluZyBmb3IgXCJzZWFyY2hcIiBwYXJhbWV0ZXIgYnV0IHJlY2VpdmVkICR7c2VhcmNofWApO1xuICAgIH1cbiAgICBjb25zdCBub3JtYWxpemVkU2VhcmNoID0gc2VhcmNoLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgbWV0YWRhdGFSZXN1bHRzID0gW107XG4gICAgZm9yIChjb25zdCBvYmogb2Ygb2Jqcykge1xuICAgICAgICBjb25zdCBkaXNwbGF5ID0gb2JqW2Rpc3BsYXlLZXldO1xuICAgICAgICBpZiAoIWRpc3BsYXkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhub3JtYWxpemVkU2VhcmNoKSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgdmFsdWUgPSBvYmpbdmFsdWVLZXldO1xuICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaCh7IGRpc3BsYXksIHZhbHVlIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbWV0YWRhdGFSZXN1bHRzO1xufVxuZXhwb3J0cy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzID0gYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cztcbi8qKlxuICogQGRlcHJlY2F0ZWQgSWYgeW91IGhhdmUgYSBoYXJkY29kZWQgYXJyYXkgb2YgYXV0b2NvbXBsZXRlIG9wdGlvbnMsIHNpbXBseSBpbmNsdWRlIHRoYXQgYXJyYXlcbiAqIGFzIHRoZSB2YWx1ZSBvZiB0aGUgYGF1dG9jb21wbGV0ZWAgcHJvcGVydHkgaW4geW91ciBwYXJhbWV0ZXIgZGVmaW5pdGlvbi4gVGhlcmUgaXMgbm8gbG9uZ2VyXG4gKiBhbnkgbmVlZGVkIHRvIHdyYXAgYSB2YWx1ZSB3aXRoIHRoaXMgZm9ybXVsYS5cbiAqL1xuZnVuY3Rpb24gbWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYShvcHRpb25zKSB7XG4gICAgcmV0dXJuIG1ha2VNZXRhZGF0YUZvcm11bGEoKF9jb250ZXh0LCBzZWFyY2gpID0+IHNpbXBsZUF1dG9jb21wbGV0ZShzZWFyY2gsIG9wdGlvbnMpLCB7XG4gICAgICAgIC8vIEEgY29ubmVjdGlvbiB3b24ndCBiZSB1c2VkIGhlcmUsIGJ1dCBpZiB0aGUgcGFyZW50IGZvcm11bGEgdXNlcyBhIGNvbm5lY3Rpb25cbiAgICAgICAgLy8gdGhlIGV4ZWN1dGlvbiBjb2RlIGlzIGdvaW5nIHRvIHRyeSB0byBwYXNzIGl0IGhlcmUuIFdlIHNob3VsZCBmaXggdGhhdC5cbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuT3B0aW9uYWwsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhO1xuZnVuY3Rpb24gaXNSZXNwb25zZUhhbmRsZXJUZW1wbGF0ZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai5zY2hlbWE7XG59XG5mdW5jdGlvbiBpc1Jlc3BvbnNlRXhhbXBsZVRlbXBsYXRlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgb2JqLmV4YW1wbGU7XG59XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VPYmplY3RGb3JtdWxhKHsgcmVzcG9uc2UsIC4uLmRlZmluaXRpb24gfSkge1xuICAgIGxldCBzY2hlbWE7XG4gICAgaWYgKHJlc3BvbnNlKSB7XG4gICAgICAgIGlmIChpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKHJlc3BvbnNlKSAmJiByZXNwb25zZS5zY2hlbWEpIHtcbiAgICAgICAgICAgIC8vIFNpbmNlIHRoZSBzY2hlbWEgbWF5IGJlIHJlLXVzZWQsIG1ha2UgYSBjb3B5LlxuICAgICAgICAgICAgY29uc3QgaW5wdXRTY2hlbWEgPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHJlc3BvbnNlLnNjaGVtYSk7XG4gICAgICAgICAgICByZXNwb25zZS5zY2hlbWEgPSAoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKShpbnB1dFNjaGVtYSk7XG4gICAgICAgICAgICBzY2hlbWEgPSByZXNwb25zZS5zY2hlbWE7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAoaXNSZXNwb25zZUV4YW1wbGVUZW1wbGF0ZShyZXNwb25zZSkpIHtcbiAgICAgICAgICAgIC8vIFRPRE8oYWxleGQpOiBGaWd1cmUgb3V0IHdoYXQgdG8gZG8gd2l0aCBleGFtcGxlcy5cbiAgICAgICAgICAgIC8vIHNjaGVtYSA9IGdlbmVyYXRlU2NoZW1hKHJlc3BvbnNlLmV4YW1wbGUpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGxldCBleGVjdXRlID0gZGVmaW5pdGlvbi5leGVjdXRlO1xuICAgIGlmIChpc1Jlc3BvbnNlSGFuZGxlclRlbXBsYXRlKHJlc3BvbnNlKSkge1xuICAgICAgICBjb25zdCB7IG9uRXJyb3IgfSA9IHJlc3BvbnNlO1xuICAgICAgICBjb25zdCB3cmFwcGVkRXhlY3V0ZSA9IGV4ZWN1dGU7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKShyZXNwb25zZSk7XG4gICAgICAgIGV4ZWN1dGUgPSBhc3luYyBmdW5jdGlvbiBleGVjKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICAgICAgbGV0IHJlc3VsdDtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmVzdWx0ID0gYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICBpZiAob25FcnJvcikge1xuICAgICAgICAgICAgICAgICAgICByZXN1bHQgPSBvbkVycm9yKGVycik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHJlc3VsdCB8fCB7fSwgc3RhdHVzOiAyMDAsIGhlYWRlcnM6IHt9IH0pO1xuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmaW5pdGlvbiwge1xuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgc2NoZW1hLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlT2JqZWN0Rm9ybXVsYSA9IG1ha2VPYmplY3RGb3JtdWxhO1xuLyoqXG4gKiBXcmFwcGVyIHRvIHByb2R1Y2UgYSBzeW5jIHRhYmxlIGRlZmluaXRpb24uIEFsbCAobm9uLWR5bmFtaWMpIHN5bmMgdGFibGVzIHNob3VsZCBiZSBjcmVhdGVkXG4gKiB1c2luZyB0aGlzIHdyYXBwZXIgcmF0aGVyIHRoYW4gZGVjbGFyaW5nIGEgc3luYyB0YWJsZSBkZWZpbml0aW9uIG9iamVjdCBkaXJlY3RseS5cbiAqXG4gKiBUaGlzIHdyYXBwZXIgZG9lcyBhIHZhcmlldHkgb2YgaGVscGZ1bCB0aGluZ3MsIGluY2x1ZGluZ1xuICogKiBEb2luZyBiYXNpYyB2YWxpZGF0aW9uIG9mIHRoZSBwcm92aWRlZCBkZWZpbml0aW9uLlxuICogKiBOb3JtYWxpemluZyB0aGUgc2NoZW1hIGRlZmluaXRpb24gdG8gY29uZm9ybSB0byBDb2RhLXJlY29tbWVuZGVkIHN5bnRheC5cbiAqICogV3JhcHBpbmcgdGhlIGV4ZWN1dGUgZm9ybXVsYSB0byBub3JtYWxpemUgcmV0dXJuIHZhbHVlcyB0byBtYXRjaCB0aGUgbm9ybWFsaXplZCBzY2hlbWEuXG4gKlxuICogU2VlIFtOb3JtYWxpemF0aW9uXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9hZHZhbmNlZC9zY2hlbWFzLyNub3JtYWxpemF0aW9uKSBmb3IgbW9yZSBpbmZvcm1hdGlvbiBhYm91dCBzY2hlbWEgbm9ybWFsaXphdGlvbi5cbiAqL1xuZnVuY3Rpb24gbWFrZVN5bmNUYWJsZSh7IG5hbWUsIGRlc2NyaXB0aW9uLCBpZGVudGl0eU5hbWUsIHNjaGVtYTogaW5wdXRTY2hlbWEsIGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCwgZHluYW1pY09wdGlvbnMgPSB7fSwgcm9sZSwgfSkge1xuICAgIGNvbnN0IHsgZ2V0U2NoZW1hOiBnZXRTY2hlbWFEZWYsIGVudGl0eU5hbWUsIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucyB9ID0gZHluYW1pY09wdGlvbnM7XG4gICAgY29uc3QgeyBleGVjdXRlOiB3cmFwcGVkRXhlY3V0ZSwgZXhlY3V0ZVVwZGF0ZTogd3JhcHBlZEV4ZWN1dGVVcGRhdGUsIGV4ZWN1dGVHZXRQZXJtaXNzaW9ucywgb25FcnJvciwgLi4uZGVmaW5pdGlvbiB9ID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICAvLyBTaW5jZSB3ZSBtdXRhdGUgc2NoZW1hRGVmLCB3ZSBuZWVkIHRvIG1ha2UgYSBjb3B5IHNvIHRoZSBpbnB1dCBzY2hlbWEgY2FuIGJlIHJldXNlZCBhY3Jvc3Mgc3luYyB0YWJsZXMuXG4gICAgY29uc3Qgc2NoZW1hRGVmID0gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShpbnB1dFNjaGVtYSk7XG4gICAgLy8gSHlkcmF0ZSB0aGUgc2NoZW1hJ3MgaWRlbnRpdHkuXG4gICAgaWYgKCFpZGVudGl0eU5hbWUpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgbXVzdCBzZXQgYW4gaWRlbnRpdHlOYW1lYCk7XG4gICAgfVxuICAgIGlmIChzY2hlbWFEZWYuaWRlbnRpdHkpIHtcbiAgICAgICAgaWYgKHNjaGVtYURlZi5pZGVudGl0eS5uYW1lICYmIHNjaGVtYURlZi5pZGVudGl0eS5uYW1lICE9PSBpZGVudGl0eU5hbWUpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgSWRlbnRpdHkgbmFtZSBtaXNtYXRjaCBmb3Igc3luYyB0YWJsZSAke25hbWV9LiBFaXRoZXIgcmVtb3ZlIHRoZSBzY2hlbWEncyBpZGVudGl0eS5uYW1lICgke3NjaGVtYURlZi5pZGVudGl0eS5uYW1lfSkgb3IgZW5zdXJlIGl0IG1hdGNoZXMgdGhlIHRhYmxlJ3MgaWRlbnRpdHlOYW1lICgke2lkZW50aXR5TmFtZX0pLmApO1xuICAgICAgICB9XG4gICAgICAgIHNjaGVtYURlZi5pZGVudGl0eSA9IHsgLi4uc2NoZW1hRGVmLmlkZW50aXR5LCBuYW1lOiBpZGVudGl0eU5hbWUgfTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICAgIHNjaGVtYURlZi5pZGVudGl0eSA9IHsgbmFtZTogaWRlbnRpdHlOYW1lIH07XG4gICAgfVxuICAgIGlmIChyb2xlID09PSBhcGlfdHlwZXNfNS5UYWJsZVJvbGUuVXNlcnMpIHtcbiAgICAgICAgaWYgKCFzY2hlbWFEZWYudXNlckVtYWlsUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Vc2Vyc30gbXVzdCBzZXQgYSB1c2VyRW1haWxQcm9wZXJ0eWApO1xuICAgICAgICB9XG4gICAgICAgIGlmICghc2NoZW1hRGVmLnVzZXJJZFByb3BlcnR5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyB3aXRoIHJvbGUgJHthcGlfdHlwZXNfNS5UYWJsZVJvbGUuVXNlcnN9IG11c3Qgc2V0IGEgdXNlcklkUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAocm9sZSA9PT0gYXBpX3R5cGVzXzUuVGFibGVSb2xlLkdyb3VwTWVtYmVycykge1xuICAgICAgICBpZiAoIXNjaGVtYURlZi5ncm91cElkUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Hcm91cE1lbWJlcnN9IG11c3Qgc2V0IGEgZ3JvdXBJZFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFzY2hlbWFEZWYudXNlcklkUHJvcGVydHkgJiYgIXNjaGVtYURlZi5tZW1iZXJHcm91cElkUHJvcGVydHkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHdpdGggcm9sZSAke2FwaV90eXBlc181LlRhYmxlUm9sZS5Hcm91cE1lbWJlcnN9IG11c3Qgc2V0IGEgdXNlcklkUHJvcGVydHkgb3IgbWVtYmVyR3JvdXBJZFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgZ2V0U2NoZW1hID0gd3JhcEdldFNjaGVtYSh3cmFwTWV0YWRhdGFGdW5jdGlvbihnZXRTY2hlbWFEZWYpKTtcbiAgICBjb25zdCBzY2hlbWEgPSAoMCwgc2NoZW1hXzMubWFrZU9iamVjdFNjaGVtYSkoc2NoZW1hRGVmKTtcbiAgICBsZXQgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSBtb3ZlSnNQcm9wZXJ0eU9wdGlvbnNGdW5jdGlvbnNUb0Zvcm11bGFzKHtcbiAgICAgICAgaW5wdXRTY2hlbWEsXG4gICAgICAgIHNjaGVtYSxcbiAgICAgICAgaWRlbnRpdHlOYW1lLFxuICAgIH0pO1xuICAgIGlmIChkeW5hbWljT3B0aW9ucy5wcm9wZXJ0eU9wdGlvbnMpIHtcbiAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgIT09IG51bGwgJiYgbmFtZWRQcm9wZXJ0eU9wdGlvbnMgIT09IHZvaWQgMCA/IG5hbWVkUHJvcGVydHlPcHRpb25zIDogKG5hbWVkUHJvcGVydHlPcHRpb25zID0ge30pO1xuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uc1thcGlfdHlwZXNfMi5PcHRpb25zVHlwZS5EeW5hbWljXSA9IG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhKHtcbiAgICAgICAgICAgIGV4ZWN1dGU6IGR5bmFtaWNPcHRpb25zLnByb3BlcnR5T3B0aW9ucyxcbiAgICAgICAgICAgIHNjaGVtYTogKDAsIHNjaGVtYV8zLm1ha2VPYmplY3RTY2hlbWEpKHtcbiAgICAgICAgICAgICAgICAvLyBBIGR5bmFtaWMgYXV0b2NvbXBsZXRlIGZvcm11bGEgY2FuIHJldHVybiBkaWZmZXJlbnQgcmVzdWx0IHR5cGVzIGRlcGVuZGluZ1xuICAgICAgICAgICAgICAgIC8vIG9uIHdoaWNoIHByb3BlcnR5IGlzIGJlaW5nIGF1dG9jb21wbGV0ZWQsIHNvIHRoZXJlJ3Mgbm8gYWNjdXJhdGUgc2NoZW1hXG4gICAgICAgICAgICAgICAgLy8gdHlwZSB0byBzZXQgb24gdGhlIGZvcm11bGEuIFdlIGp1c3QgdXNlIGFuIGVtcHR5IG9iamVjdCBzY2hlbWEsIGJ1dCBpdCBjb3VsZFxuICAgICAgICAgICAgICAgIC8vIGJlIGFueXRoaW5nLlxuICAgICAgICAgICAgICAgIHByb3BlcnRpZXM6IHt9LFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBuYW1lOiBgJHtpZGVudGl0eU5hbWV9LkR5bmFtaWNQcm9wZXJ0eU9wdGlvbnNgLFxuICAgICAgICB9KTtcbiAgICB9XG4gICAgY29uc3Qgbm9ybWFsaXplZFNjaGVtYSA9ICgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHNjaGVtYSk7XG4gICAgY29uc3QgZm9ybXVsYVNjaGVtYSA9IGdldFNjaGVtYVxuICAgICAgICA/IHVuZGVmaW5lZFxuICAgICAgICA6IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5LCBpdGVtczogbm9ybWFsaXplZFNjaGVtYSB9O1xuICAgIGNvbnN0IHsgaWRlbnRpdHksIGlkLCBwcmltYXJ5IH0gPSAoMCwgbWlncmF0aW9uXzEub2JqZWN0U2NoZW1hSGVscGVyKShzY2hlbWEpO1xuICAgIGlmICghKHByaW1hcnkgJiYgaWQpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIHNob3VsZCBoYXZlIGRlZmluZWQgcHJvcGVydGllcyBmb3IgaWRQcm9wZXJ0eSBhbmQgZGlzcGxheVByb3BlcnR5YCk7XG4gICAgfVxuICAgIGlmICghaWRlbnRpdHkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIGVycm9yIGNyZWF0aW5nIHN5bmMgdGFibGUgaWRlbnRpdHlgKTtcbiAgICB9XG4gICAgaWYgKG5hbWUuaW5jbHVkZXMoJyAnKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ1N5bmMgdGFibGUgbmFtZSBzaG91bGQgbm90IGluY2x1ZGUgc3BhY2VzJyk7XG4gICAgfVxuICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKSh7IHNjaGVtYTogZm9ybXVsYVNjaGVtYSB9KTtcbiAgICBjb25zdCBleGVjdXRlID0gYXN5bmMgZnVuY3Rpb24gZXhlYyhwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgbGV0IHN5bmNSZXN1bHQ7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzeW5jUmVzdWx0ID0gKGF3YWl0IHdyYXBwZWRFeGVjdXRlKHBhcmFtcywgY29udGV4dCkpIHx8IHt9O1xuICAgICAgICB9XG4gICAgICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIC8vIG9uRXJyb3Igc2hvdWxkIHRocm93LCBidXQgaWYgaXQgZG9lc24ndCB3ZSdsbCBqdXN0IHJldGhyb3cgdGhlIG9yaWdpbmFsIGVycm9yLlxuICAgICAgICAgICAgb25FcnJvciA9PT0gbnVsbCB8fCBvbkVycm9yID09PSB2b2lkIDAgPyB2b2lkIDAgOiBvbkVycm9yKGVycik7XG4gICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXBwbGllZFNjaGVtYSA9IGNvbnRleHQuc3luYy5zY2hlbWE7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHN5bmNSZXN1bHQucmVzdWx0IHx8IFtdLCBzdGF0dXM6IDIwMCwgaGVhZGVyczoge30gfSwgYXBwbGllZFNjaGVtYSk7XG4gICAgICAgIGNvbnN0IHsgY29udGludWF0aW9uLCBjb21wbGV0aW9uLCBkZWxldGVkSXRlbUlkcywgZGVsZXRlZFJvd0lkcywgZGVsZXRpb25QcmVkaWNhdGUgfSA9IHN5bmNSZXN1bHQ7XG4gICAgICAgIGNvbnN0IHJldHVyblZhbHVlID0ge1xuICAgICAgICAgICAgcmVzdWx0LFxuICAgICAgICB9O1xuICAgICAgICBpZiAoY29udGludWF0aW9uKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5jb250aW51YXRpb24gPSBjb250aW51YXRpb247XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNvbXBsZXRpb24pIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLmNvbXBsZXRpb24gPSBjb21wbGV0aW9uO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkZWxldGVkUm93SWRzICE9PSBudWxsICYmIGRlbGV0ZWRSb3dJZHMgIT09IHZvaWQgMCA/IGRlbGV0ZWRSb3dJZHMgOiBkZWxldGVkSXRlbUlkcykge1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuZGVsZXRlZFJvd0lkcyA9IGRlbGV0ZWRSb3dJZHMgIT09IG51bGwgJiYgZGVsZXRlZFJvd0lkcyAhPT0gdm9pZCAwID8gZGVsZXRlZFJvd0lkcyA6IGRlbGV0ZWRJdGVtSWRzO1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuZGVsZXRlZEl0ZW1JZHMgPSByZXR1cm5WYWx1ZS5kZWxldGVkUm93SWRzO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkZWxldGlvblByZWRpY2F0ZSkge1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuZGVsZXRpb25QcmVkaWNhdGUgPSBkZWxldGlvblByZWRpY2F0ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmV0dXJuVmFsdWU7XG4gICAgfTtcbiAgICBjb25zdCBleGVjdXRlVXBkYXRlID0gd3JhcHBlZEV4ZWN1dGVVcGRhdGVcbiAgICAgICAgPyBhc3luYyBmdW5jdGlvbiBleGVjVXBkYXRlKHBhcmFtcywgdXBkYXRlcywgY29udGV4dCkge1xuICAgICAgICAgICAgY29uc3QgeyByZXN1bHQgfSA9IChhd2FpdCB3cmFwcGVkRXhlY3V0ZVVwZGF0ZShwYXJhbXMsIHVwZGF0ZXMsIGNvbnRleHQpKSB8fCB7fTtcbiAgICAgICAgICAgIGNvbnN0IGFwcGxpZWRTY2hlbWEgPSBjb250ZXh0LnN5bmMuc2NoZW1hO1xuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICByZXN1bHQ6IHJlc3BvbnNlSGFuZGxlcih7IGJvZHk6IHJlc3VsdCB8fCBbXSwgc3RhdHVzOiAyMDAsIGhlYWRlcnM6IHt9IH0sIGFwcGxpZWRTY2hlbWEpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICA6IHVuZGVmaW5lZDtcbiAgICByZXR1cm4ge1xuICAgICAgICBuYW1lLFxuICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgc2NoZW1hOiBub3JtYWxpemVkU2NoZW1hLFxuICAgICAgICBpZGVudGl0eU5hbWUsXG4gICAgICAgIGdldHRlcjoge1xuICAgICAgICAgICAgLi4uZGVmaW5pdGlvbixcbiAgICAgICAgICAgIGNhY2hlVHRsU2VjczogMCxcbiAgICAgICAgICAgIGV4ZWN1dGUsXG4gICAgICAgICAgICBleGVjdXRlVXBkYXRlLFxuICAgICAgICAgICAgc2NoZW1hOiBmb3JtdWxhU2NoZW1hLFxuICAgICAgICAgICAgaXNTeW5jRm9ybXVsYTogdHJ1ZSxcbiAgICAgICAgICAgIHN1cHBvcnRzVXBkYXRlczogQm9vbGVhbihleGVjdXRlVXBkYXRlKSxcbiAgICAgICAgICAgIHN1cHBvcnRzR2V0UGVybWlzc2lvbnM6IEJvb2xlYW4oZXhlY3V0ZUdldFBlcm1pc3Npb25zKSxcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgY29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5vYmplY3QsXG4gICAgICAgICAgICBleGVjdXRlR2V0UGVybWlzc2lvbnM6IGV4ZWN1dGVHZXRQZXJtaXNzaW9ucyxcbiAgICAgICAgfSxcbiAgICAgICAgZ2V0U2NoZW1hOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShnZXRTY2hlbWEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIGVudGl0eU5hbWUsXG4gICAgICAgIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucyxcbiAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnM6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucyhuYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgcm9sZSxcbiAgICB9O1xufVxuZXhwb3J0cy5tYWtlU3luY1RhYmxlID0gbWFrZVN5bmNUYWJsZTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZVN5bmNUYWJsZUxlZ2FjeShuYW1lLCBzY2hlbWEsIGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCwgZHluYW1pY09wdGlvbnMgPSB7fSkge1xuICAgIHZhciBfYTtcbiAgICBpZiAoISgoX2EgPSBzY2hlbWEuaWRlbnRpdHkpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5uYW1lKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0xlZ2FjeSBzeW5jIHRhYmxlcyBtdXN0IHNwZWNpZnkgaWRlbnRpdHkubmFtZScpO1xuICAgIH1cbiAgICBpZiAoc2NoZW1hLl9fcGFja0lkKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignRG8gbm90IHVzZSB0aGUgX19wYWNrSWQgZmllbGQsIGl0IGlzIG9ubHkgZm9yIGludGVybmFsIENvZGEgdXNlLicpO1xuICAgIH1cbiAgICByZXR1cm4gbWFrZVN5bmNUYWJsZSh7XG4gICAgICAgIG5hbWUsXG4gICAgICAgIGlkZW50aXR5TmFtZTogc2NoZW1hLmlkZW50aXR5Lm5hbWUsXG4gICAgICAgIHNjaGVtYSxcbiAgICAgICAgZm9ybXVsYSxcbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICBkeW5hbWljT3B0aW9ucyxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZVN5bmNUYWJsZUxlZ2FjeSA9IG1ha2VTeW5jVGFibGVMZWdhY3k7XG4vKipcbiAqIENyZWF0ZXMgYSBkeW5hbWljIHN5bmMgdGFibGUgZGVmaW5pdGlvbi5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VEeW5hbWljU3luY1RhYmxlKHtcbiAqICAgbmFtZTogXCJNeVN5bmNUYWJsZVwiLFxuICogICBnZXROYW1lOiBhc3luYyBmdW5jdGlvbihjb250ZXh0KSA9PiB7XG4gKiAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe21ldGhvZDogXCJHRVRcIiwgdXJsOiBjb250ZXh0LnN5bmMuZHluYW1pY1VybH0pO1xuICogICAgIHJldHVybiByZXNwb25zZS5ib2R5Lm5hbWU7XG4gKiAgIH0sXG4gKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmN0aW9uKGNvbnRleHQpID0+IHtcbiAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkuYnJvd3Nlckxpbms7XG4gKiAgIH0sXG4gKiAgIC4uLlxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZUR5bmFtaWNTeW5jVGFibGUoeyBuYW1lLCBkZXNjcmlwdGlvbiwgZ2V0TmFtZTogZ2V0TmFtZURlZiwgZ2V0U2NoZW1hOiBnZXRTY2hlbWFEZWYsIGlkZW50aXR5TmFtZSwgZ2V0RGlzcGxheVVybDogZ2V0RGlzcGxheVVybERlZiwgZm9ybXVsYSwgbGlzdER5bmFtaWNVcmxzOiBsaXN0RHluYW1pY1VybHNEZWYsIHNlYXJjaER5bmFtaWNVcmxzOiBzZWFyY2hEeW5hbWljVXJsc0RlZiwgZW50aXR5TmFtZSwgY29ubmVjdGlvblJlcXVpcmVtZW50LCBkZWZhdWx0QWRkRHluYW1pY0NvbHVtbnMsIHBsYWNlaG9sZGVyU2NoZW1hOiBwbGFjZWhvbGRlclNjaGVtYUlucHV0LCBwcm9wZXJ0eU9wdGlvbnMsIH0pIHtcbiAgICBjb25zdCBwbGFjZWhvbGRlclNjaGVtYSA9IHBsYWNlaG9sZGVyU2NoZW1hSW5wdXQgfHxcbiAgICAgICAgLy8gZGVmYXVsdCBwbGFjZWhvbGRlciBvbmx5IHNob3dzIGEgY29sdW1uIG9mIGlkLCB3aGljaCB3aWxsIGJlIHJlcGxhY2VkIGxhdGVyIGJ5IHRoZSBkeW5hbWljIHNjaGVtYS5cbiAgICAgICAgKDAsIHNjaGVtYV8zLm1ha2VPYmplY3RTY2hlbWEpKHtcbiAgICAgICAgICAgIHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICAgICAgICBpZFByb3BlcnR5OiAnaWQnLFxuICAgICAgICAgICAgZGlzcGxheVByb3BlcnR5OiAnaWQnLFxuICAgICAgICAgICAgaWRlbnRpdHk6IHsgbmFtZTogaWRlbnRpdHlOYW1lIH0sXG4gICAgICAgICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgICAgICAgICAgaWQ6IHsgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgY29uc3QgZ2V0TmFtZSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldE5hbWVEZWYpO1xuICAgIGNvbnN0IGdldFNjaGVtYSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldFNjaGVtYURlZik7XG4gICAgY29uc3QgZ2V0RGlzcGxheVVybCA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGdldERpc3BsYXlVcmxEZWYpO1xuICAgIGNvbnN0IGxpc3REeW5hbWljVXJscyA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGxpc3REeW5hbWljVXJsc0RlZik7XG4gICAgY29uc3Qgc2VhcmNoRHluYW1pY1VybHMgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihzZWFyY2hEeW5hbWljVXJsc0RlZik7XG4gICAgY29uc3QgdGFibGUgPSBtYWtlU3luY1RhYmxlKHtcbiAgICAgICAgbmFtZSxcbiAgICAgICAgZGVzY3JpcHRpb24sXG4gICAgICAgIGlkZW50aXR5TmFtZSxcbiAgICAgICAgc2NoZW1hOiBwbGFjZWhvbGRlclNjaGVtYSxcbiAgICAgICAgZm9ybXVsYSxcbiAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICBkeW5hbWljT3B0aW9uczogeyBnZXRTY2hlbWEsIGVudGl0eU5hbWUsIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucywgcHJvcGVydHlPcHRpb25zIH0sXG4gICAgfSk7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgLi4udGFibGUsXG4gICAgICAgIGlzRHluYW1pYzogdHJ1ZSxcbiAgICAgICAgZ2V0RGlzcGxheVVybDogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZ2V0RGlzcGxheVVybCwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgbGlzdER5bmFtaWNVcmxzOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShsaXN0RHluYW1pY1VybHMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgIHNlYXJjaER5bmFtaWNVcmxzOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShzZWFyY2hEeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgZ2V0TmFtZTogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZ2V0TmFtZSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICB9O1xufVxuZXhwb3J0cy5tYWtlRHluYW1pY1N5bmNUYWJsZSA9IG1ha2VEeW5hbWljU3luY1RhYmxlO1xuLyoqXG4gKiBIZWxwZXIgdG8gZ2VuZXJhdGUgYSBmb3JtdWxhIHRoYXQgZmV0Y2hlcyBhIGxpc3Qgb2YgZW50aXRpZXMgZnJvbSBhIGdpdmVuIFVSTCBhbmQgcmV0dXJucyB0aGVtLlxuICpcbiAqIE9uZSBvZiB0aGUgc2ltcGxlc3QgYnV0IG1vc3QgY29tbW9uIHVzZSBjYXNlcyBmb3IgYSBwYWNrIGZvcm11bGEgaXMgdG8gbWFrZSBhIHJlcXVlc3QgdG8gYW4gQVBJXG4gKiBlbmRwb2ludCB0aGF0IHJldHVybnMgYSBsaXN0IG9mIG9iamVjdHMsIGFuZCB0aGVuIHJldHVybiB0aG9zZSBvYmplY3RzIGVpdGhlciBhcy1pc1xuICogb3Igd2l0aCBzbGlnaHQgdHJhbnNmb3JtYXRpb25zLiBUaGUgY2FuIGJlIGFjY29tcGxpc2hlZCB3aXRoIGFuIGBleGVjdXRlYCBmdW5jdGlvbiB0aGF0IGRvZXNcbiAqIGV4YWN0bHkgdGhhdCwgYnV0IGFsdGVybmF0aXZlbHkgeW91IGNvdWxkIHVzZSBgbWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGFgIGFuZCBhblxuICogYGV4ZWN1dGVgIGltcGxlbWVudGF0aW9uIHdpbGwgYmUgZ2VuZXJhdGVkIGZvciB5b3UuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogbWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEoe1xuICogICBuYW1lOiBcIlVzZXJzXCIsXG4gKiAgIGRlc2NyaXB0aW9uOiBcIlJldHVybnMgYSBsaXN0IG9mIHVzZXJzLlwiXG4gKiAgIC8vIFRoaXMgd2lsbCBnZW5lcmF0ZSBhbiBgZXhlY3V0ZWAgZnVuY3Rpb24gdGhhdCBtYWtlcyBhIEdFVCByZXF1ZXN0IHRvIHRoZSBnaXZlbiBVUkwuXG4gKiAgIHJlcXVlc3Q6IHtcbiAqICAgICBtZXRob2Q6ICdHRVQnLFxuICogICAgIHVybDogJ2h0dHBzOi8vYXBpLmV4YW1wbGUuY29tL3VzZXJzJyxcbiAqICAgfSxcbiAqICAgcmVzcG9uc2U6IHtcbiAqICAgICAvLyBTdXBwb3NlIHRoZSByZXNwb25zZSBib2R5IGhhcyB0aGUgZm9ybSBge3VzZXJzOiBbeyAuLi51c2VyMSB9LCB7IC4uLnVzZXIyIH1dfWAuXG4gKiAgICAgLy8gVGhpcyBcInByb2plY3Rpb25cIiBrZXkgdGVsbHMgdGhlIGBleGVjdXRlYCBmdW5jdGlvbiB0aGF0IHRoZSBsaXN0IG9mIHJlc3VsdHMgdG8gcmV0dXJuXG4gKiAgICAgLy8gY2FuIGJlIGZvdW5kIGluIHRoZSBvYmplY3QgcHJvcGVydHkgYHVzZXJzYC4gSWYgb21pdHRlZCwgdGhlIHJlc3BvbnNlIGJvZHkgaXRzZWxmXG4gKiAgICAgLy8gc2hvdWxkIGJlIHRoZSBsaXN0IG9mIHJlc3VsdHMuXG4gKiAgICAgcHJvamVjdEtleTogJ3VzZXJzJyxcbiAqICAgICBzY2hlbWE6IFVzZXJTY2hlbWEsXG4gKiAgIH0sXG4gKiB9KTtcbiAqL1xuZnVuY3Rpb24gbWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEoeyByZXNwb25zZSwgLi4uZGVmaW5pdGlvbiB9KSB7XG4gICAgY29uc3QgeyByZXF1ZXN0LCAuLi5yZXN0IH0gPSBkZWZpbml0aW9uO1xuICAgIGNvbnN0IHsgcGFyYW1ldGVycyB9ID0gcmVzdDtcbiAgICByZXNwb25zZS5zY2hlbWEgPSByZXNwb25zZS5zY2hlbWEgPyAoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKShyZXNwb25zZS5zY2hlbWEpIDogdW5kZWZpbmVkO1xuICAgIGNvbnN0IHsgb25FcnJvciB9ID0gcmVzcG9uc2U7XG4gICAgY29uc3QgcmVxdWVzdEhhbmRsZXIgPSAoMCwgaGFuZGxlcl90ZW1wbGF0ZXNfMi5nZW5lcmF0ZVJlcXVlc3RIYW5kbGVyKShyZXF1ZXN0LCBwYXJhbWV0ZXJzKTtcbiAgICBjb25zdCByZXNwb25zZUhhbmRsZXIgPSAoMCwgaGFuZGxlcl90ZW1wbGF0ZXNfMS5nZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcikocmVzcG9uc2UpO1xuICAgIGZ1bmN0aW9uIGV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgIHJldHVybiBjb250ZXh0LmZldGNoZXJcbiAgICAgICAgICAgIC5mZXRjaChyZXF1ZXN0SGFuZGxlcihwYXJhbXMpKVxuICAgICAgICAgICAgLmNhdGNoKGVyciA9PiB7XG4gICAgICAgICAgICAvLyBvbkVycm9yIHNob3VsZCB0aHJvdywgYnV0IGlmIGl0IGRvZXNuJ3Qgd2UnbGwganVzdCByZXRocm93IHRoZSBvcmlnaW5hbCBlcnJvci5cbiAgICAgICAgICAgIG9uRXJyb3IgPT09IG51bGwgfHwgb25FcnJvciA9PT0gdm9pZCAwID8gdm9pZCAwIDogb25FcnJvcihlcnIpO1xuICAgICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICB9KVxuICAgICAgICAgICAgLnRoZW4ocmVzcG9uc2VIYW5kbGVyKTtcbiAgICB9XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIHJlc3QsIHtcbiAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5vYmplY3QsXG4gICAgICAgIHNjaGVtYTogcmVzcG9uc2Uuc2NoZW1hLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSA9IG1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhO1xuLy8gVE9ETyhqb25hdGhhbi9la29sZWRhKTogRmxlc2ggb3V0IGEgZ3VpZGUgZm9yIGVtcHR5IGZvcm11bGFzIGlmIHRoaXMgaXMgc29tZXRoaW5nIHdlIGNhcmUgdG8gc3VwcG9ydC5cbi8vIFdlIHByb2JhYmx5IGFsc28gbmVlZCB0aGUgYnVpbGRlcidzIGFkZEZvcm11bGEoKSBtZXRob2QgdG8gc3VwcG9ydCBlbXB0eSBmb3JtdWxhIGRlZnMgaWYgaXQgZG9lc24ndCBhbHJlYWR5LlxuLyoqXG4gKiBDcmVhdGVzIHRoZSBkZWZpbml0aW9uIG9mIGFuIFwiZW1wdHlcIiBmb3JtdWxhLCB0aGF0IGlzLCBhIGZvcm11bGEgdGhhdCB1c2VzIGEge0BsaW5rIFJlcXVlc3RIYW5kbGVyVGVtcGxhdGV9XG4gKiB0byBkZWZpbmUgYW4gaW1wbGVtZW50YXRpb24gZm9yIHRoZSBmb3JtdWxhIHJhdGhlciB0aGFuIGltcGxlbWVudGluZyBhbiBhY3R1YWwgYGV4ZWN1dGVgIGZ1bmN0aW9uXG4gKiBpbiBKYXZhU2NyaXB0LlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZUVtcHR5Rm9ybXVsYSh7XG4gICAgbmFtZTogXCJHZXRXaWRnZXRcIixcbiAgICBkZXNjcmlwdGlvbjogXCJHZXRzIGEgd2lkZ2V0LlwiLFxuICAgIHJlcXVlc3Q6IHtcbiAgICAgIHVybDogXCJodHRwczovL2V4YW1wbGUuY29tL3dpZGdldHMve2lkfVwiLFxuICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgIH0sXG4gICAgcGFyYW1ldGVyczogW1xuICAgICAgY29kYS5tYWtlUGFyYW1ldGVyKHt0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLCBuYW1lOiBcImlkXCIsIGRlc2NyaXB0aW9uOiBcIlRoZSBJRCBvZiB0aGUgd2lkZ2V0IHRvIGdldC5cIn0pLFxuICAgIF0sXG4gIH0pLFxuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG1ha2VFbXB0eUZvcm11bGEoZGVmaW5pdGlvbikge1xuICAgIGNvbnN0IHsgcmVxdWVzdCwgLi4ucmVzdCB9ID0gZGVmaW5pdGlvbjtcbiAgICBjb25zdCB7IHBhcmFtZXRlcnMgfSA9IHJlc3Q7XG4gICAgY29uc3QgcmVxdWVzdEhhbmRsZXIgPSAoMCwgaGFuZGxlcl90ZW1wbGF0ZXNfMi5nZW5lcmF0ZVJlcXVlc3RIYW5kbGVyKShyZXF1ZXN0LCBwYXJhbWV0ZXJzKTtcbiAgICBmdW5jdGlvbiBleGVjdXRlKHBhcmFtcywgY29udGV4dCkge1xuICAgICAgICByZXR1cm4gY29udGV4dC5mZXRjaGVyLmZldGNoKHJlcXVlc3RIYW5kbGVyKHBhcmFtcykpLnRoZW4oKCkgPT4gJycpO1xuICAgIH1cbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgcmVzdCwge1xuICAgICAgICBleGVjdXRlLFxuICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZyxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZUVtcHR5Rm9ybXVsYSA9IG1ha2VFbXB0eUZvcm11bGE7XG5mdW5jdGlvbiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMobmFtZWRQcm9wZXJ0eU9wdGlvbnMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgIGlmICghbmFtZWRQcm9wZXJ0eU9wdGlvbnMpIHtcbiAgICAgICAgcmV0dXJuIG5hbWVkUHJvcGVydHlPcHRpb25zO1xuICAgIH1cbiAgICBjb25zdCByZXN1bHQgPSB7fTtcbiAgICBmb3IgKGNvbnN0IG5hbWUgb2YgT2JqZWN0LmtleXMobmFtZWRQcm9wZXJ0eU9wdGlvbnMpKSB7XG4gICAgICAgIHJlc3VsdFtuYW1lXSA9IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKG5hbWVkUHJvcGVydHlPcHRpb25zW25hbWVdLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0O1xufVxuZXhwb3J0cy5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMgPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnM7XG5mdW5jdGlvbiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICB2YXIgX2E7XG4gICAgaWYgKGZvcm11bGEgJiYgY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5mb3JtdWxhLFxuICAgICAgICAgICAgcGFyYW1ldGVyczogZm9ybXVsYS5wYXJhbWV0ZXJzLm1hcCgocGFyYW0pID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5wYXJhbSxcbiAgICAgICAgICAgICAgICAgICAgYXV0b2NvbXBsZXRlOiBwYXJhbS5hdXRvY29tcGxldGVcbiAgICAgICAgICAgICAgICAgICAgICAgID8gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEocGFyYW0uYXV0b2NvbXBsZXRlLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpXG4gICAgICAgICAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICB2YXJhcmdQYXJhbWV0ZXJzOiAoX2EgPSBmb3JtdWxhLnZhcmFyZ1BhcmFtZXRlcnMpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5tYXAoKHBhcmFtKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4ucGFyYW0sXG4gICAgICAgICAgICAgICAgICAgIGF1dG9jb21wbGV0ZTogcGFyYW0uYXV0b2NvbXBsZXRlXG4gICAgICAgICAgICAgICAgICAgICAgICA/IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKHBhcmFtLmF1dG9jb21wbGV0ZSwgY29ubmVjdGlvblJlcXVpcmVtZW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gZm9ybXVsYTtcbn1cbmV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEgPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYTtcbi8vIFRoaXMgaGVscGVyIG1ldGhvZCBmaW5kcyBhbnkgaW5saW5lIG9wdGlvbnMgZnVuY3Rpb25zIGluIGEgc3RhdGljIHN5bmMgdGFibGUgc2NoZW1hLlxuLy8gVGhlc2UgZnVuY3Rpb25zIHdpbGwgbmVlZCB0byBiZSBleHRyYWN0ZWQgaW50byB0aGUgXCJuYW1lZFByb3BlcnR5T3B0aW9uc1wiIHByb3BlcnR5IG9uIHRoZSBzeW5jXG4vLyB0YWJsZSBhbmQgcmVwbGFjZWQgd2l0aCBzdHJpbmdzLlxuLy9cbi8vIE5vdCB0aGF0IHdlIHdvbid0IGRldGVjdCBvcHRpb25zIGZ1bmN0aW9ucyB3aXRoaW4gbmVzdGVkIG9iamVjdCBzY2hlbWFzLCBidXQgdGhhdCdzIG5vdCBuZWNlc3Nhcnlcbi8vIGhlcmU6IHRoZSBvbmx5IHR5cGVzIHlvdSBjYW4gb3B0aW9ucyBpbiBhIDItd2F5IHNjaGVtYSBhcmUgdGhlIHRvcC1sZXZlbCBvbmVzLlxuZnVuY3Rpb24gbGlzdFByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucyhzY2hlbWEpIHtcbiAgICBjb25zdCByZXN1bHQgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHByb3BlcnR5TmFtZSBvZiBPYmplY3Qua2V5cyhzY2hlbWEucHJvcGVydGllcykpIHtcbiAgICAgICAgY29uc3QgcHJvcGVydHlTY2hlbWEgPSAoMCwgc2NoZW1hXzQubWF5YmVVbndyYXBBcnJheVNjaGVtYSkoc2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSk7XG4gICAgICAgIGlmICghcHJvcGVydHlTY2hlbWEgfHwgISgnb3B0aW9ucycgaW4gcHJvcGVydHlTY2hlbWEpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB7IG9wdGlvbnMgfSA9IHByb3BlcnR5U2NoZW1hO1xuICAgICAgICBpZiAoIW9wdGlvbnMpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2Ygb3B0aW9ucyAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgcmVzdWx0LnB1c2gocHJvcGVydHlOYW1lKTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbn1cbi8vIFRPRE8oZHdlaXR6bWFuKTogVXNlIGZpeGVkSWQgZm9yIHRoZSBhdXRvY29tcGxldGUgbmFtZSB3aGVuIGF2YWlsYWJsZSB0byBzdXBwb3J0IHByb3BlcnR5IHJlbmFtZXMuXG4vLyBGaW5kcyBhbnkgaW5saW5lIG9wdGlvbnMgZnVuY3Rpb25zIHdpdGhpbiB0aGUgaW5wdXRTY2hlbWEgYW5kIHJlcGxhY2VzIHRoZW1cbi8vIHdpdGggc3RyaW5ncyByZWZlcmVuY2VzIGludG8gdGhlIHJldHVybmVkIG5hbWVkUHJvcGVydHlPcHRpb25zLlxuZnVuY3Rpb24gbW92ZUpzUHJvcGVydHlPcHRpb25zRnVuY3Rpb25zVG9Gb3JtdWxhcyh7IGlucHV0U2NoZW1hLCAvLyBETyBOT1QgTVVUQVRFIGlucHV0U2NoZW1hIVxuc2NoZW1hLCBpZGVudGl0eU5hbWUsIH0pIHtcbiAgICAvLyBDb252ZXJ0aW5nIEpTIGZ1bmN0aW9ucyB0byBzdHJpbmdzIGhhcHBlbnMgb24gaW5wdXRTY2hlbWEgaW5zdGVhZCBvZiB0aGUgZGVlcCBjb3BpZWQgdmVyc2lvbiBiZWNhdXNlIHRoZVxuICAgIC8vIGRlZXAgY29weSB3aWxsIGhhdmUgYWxyZWFkeSB0aHJvd24gYXdheSBhbnkgSlMgZnVuY3Rpb25zLlxuICAgIGNvbnN0IG5hbWVkUHJvcGVydHlPcHRpb25zID0ge307XG4gICAgY29uc3QgcHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zID0gbGlzdFByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucyhpbnB1dFNjaGVtYSk7XG4gICAgaWYgKCFwcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMubGVuZ3RoKSB7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGZvciAoY29uc3QgcHJvcGVydHlOYW1lIG9mIHByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucykge1xuICAgICAgICBjb25zdCBpbnB1dFNjaGVtYVdpdGhvdXRBcnJheSA9ICgwLCBzY2hlbWFfNC5tYXliZVVud3JhcEFycmF5U2NoZW1hKShpbnB1dFNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0pO1xuICAgICAgICBjb25zdCBvdXRwdXRTY2hlbWEgPSAoMCwgc2NoZW1hXzQubWF5YmVVbndyYXBBcnJheVNjaGVtYSkoc2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSk7XG4gICAgICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKCgwLCBzY2hlbWFfNy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMpKGlucHV0U2NoZW1hV2l0aG91dEFycmF5KSwgYFByb3BlcnR5IFwiJHtwcm9wZXJ0eU5hbWV9XCIgbXVzdCBoYXZlIGNvZGFUeXBlIG9mIFZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCBvciBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSB0byBjb25maWd1cmUgcHJvcGVydHkgb3B0aW9uc2ApO1xuICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKSgoMCwgc2NoZW1hXzcudW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zKShvdXRwdXRTY2hlbWEpLCBgUHJvcGVydHkgXCIke3Byb3BlcnR5TmFtZX1cIiBsb3N0IGNvZGFUeXBlIG9uIGRlZXAgY29weT8uLi5gKTtcbiAgICAgICAgb3V0cHV0U2NoZW1hLm9wdGlvbnMgPSBwcm9wZXJ0eU5hbWU7XG4gICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zW3Byb3BlcnR5TmFtZV0gPSBtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSh7XG4gICAgICAgICAgICBleGVjdXRlOiBpbnB1dFNjaGVtYVdpdGhvdXRBcnJheS5vcHRpb25zLFxuICAgICAgICAgICAgc2NoZW1hOiBzY2hlbWEucHJvcGVydGllc1twcm9wZXJ0eU5hbWVdLFxuICAgICAgICAgICAgbmFtZTogYCR7aWRlbnRpdHlOYW1lfS4ke3Byb3BlcnR5TmFtZX0uT3B0aW9uc2AsXG4gICAgICAgIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbmFtZWRQcm9wZXJ0eU9wdGlvbnM7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLlBhY2tEZWZpbml0aW9uQnVpbGRlciA9IGV4cG9ydHMubmV3UGFjayA9IHZvaWQgMDtcbmNvbnN0IHR5cGVzXzEgPSByZXF1aXJlKFwiLi90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18xID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpXzEgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfMiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV8zID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzQgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfNSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV82ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgbWlncmF0aW9uXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL21pZ3JhdGlvblwiKTtcbmNvbnN0IGFwaV83ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuLyoqXG4gKiBDcmVhdGVzIGEgbmV3IHNrZWxldG9uIHBhY2sgZGVmaW5pdGlvbiB0aGF0IGNhbiBiZSBhZGRlZCB0by5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBleHBvcnQgY29uc3QgcGFjayA9IG5ld1BhY2soKTtcbiAqIHBhY2suYWRkRm9ybXVsYSh7cmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZywgbmFtZTogJ015Rm9ybXVsYScsIC4uLn0pO1xuICogcGFjay5hZGRTeW5jVGFibGUoJ015VGFibGUnLCAuLi4pO1xuICogcGFjay5zZXRVc2VyQXV0aGVudGljYXRpb24oe3R5cGU6IEF1dGhlbnRpY2F0aW9uVHlwZS5IZWFkZXJCZWFyZXJUb2tlbn0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG5ld1BhY2soZGVmaW5pdGlvbikge1xuICAgIHJldHVybiBuZXcgUGFja0RlZmluaXRpb25CdWlsZGVyKGRlZmluaXRpb24pO1xufVxuZXhwb3J0cy5uZXdQYWNrID0gbmV3UGFjaztcbi8qKlxuICogQSBjbGFzcyB0aGF0IGFzc2lzdHMgaW4gY29uc3RydWN0aW5nIGEgcGFjayBkZWZpbml0aW9uLiBVc2Uge0BsaW5rIG5ld1BhY2t9IHRvIGNyZWF0ZSBvbmUuXG4gKi9cbmNsYXNzIFBhY2tEZWZpbml0aW9uQnVpbGRlciB7XG4gICAgLyoqXG4gICAgICogQ29uc3RydWN0cyBhIHtAbGluayBQYWNrRGVmaW5pdGlvbkJ1aWxkZXJ9LiBIb3dldmVyLCBgY29kYS5uZXdQYWNrKClgIHNob3VsZCBiZSB1c2VkIGluc3RlYWRcbiAgICAgKiByYXRoZXIgdGhhbiBjb25zdHJ1Y3RpbmcgYSBidWlsZGVyIGRpcmVjdGx5LlxuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgeyBmb3JtdWxhcywgZm9ybWF0cywgc3luY1RhYmxlcywgbmV0d29ya0RvbWFpbnMsIGRlZmF1bHRBdXRoZW50aWNhdGlvbiwgc3lzdGVtQ29ubmVjdGlvbkF1dGhlbnRpY2F0aW9uLCB2ZXJzaW9uLCBmb3JtdWxhTmFtZXNwYWNlLCB9ID0gZGVmaW5pdGlvbiB8fCB7fTtcbiAgICAgICAgdGhpcy5mb3JtdWxhcyA9IGZvcm11bGFzIHx8IFtdO1xuICAgICAgICB0aGlzLmZvcm1hdHMgPSBmb3JtYXRzIHx8IFtdO1xuICAgICAgICB0aGlzLnN5bmNUYWJsZXMgPSBzeW5jVGFibGVzIHx8IFtdO1xuICAgICAgICB0aGlzLm5ldHdvcmtEb21haW5zID0gbmV0d29ya0RvbWFpbnMgfHwgW107XG4gICAgICAgIHRoaXMuZGVmYXVsdEF1dGhlbnRpY2F0aW9uID0gZGVmYXVsdEF1dGhlbnRpY2F0aW9uO1xuICAgICAgICB0aGlzLnN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbiA9IHN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbjtcbiAgICAgICAgdGhpcy52ZXJzaW9uID0gdmVyc2lvbjtcbiAgICAgICAgdGhpcy5mb3JtdWxhTmFtZXNwYWNlID0gZm9ybXVsYU5hbWVzcGFjZSB8fCAnRGVwcmVjYXRlZCc7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBmb3JtdWxhIGRlZmluaXRpb24gdG8gdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL0Zvcm11bGFgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIGZvcm11bGEuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkRm9ybXVsYSh7XG4gICAgICogICByZXN1bHRUeXBlOiBWYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAqICAgIG5hbWU6ICdNeUZvcm11bGEnLFxuICAgICAqICAgIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24uJyxcbiAgICAgKiAgICBwYXJhbWV0ZXJzOiBbXG4gICAgICogICAgICBtYWtlUGFyYW1ldGVyKHtcbiAgICAgKiAgICAgICAgdHlwZTogUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICogICAgICAgIG5hbWU6ICdteVBhcmFtJyxcbiAgICAgKiAgICAgICAgZGVzY3JpcHRpb246ICdNeSBwYXJhbSBkZXNjcmlwdGlvbi4nLFxuICAgICAqICAgICAgfSksXG4gICAgICogICAgXSxcbiAgICAgKiAgICBleGVjdXRlOiBhc3luYyAoW3BhcmFtXSkgPT4ge1xuICAgICAqICAgICAgcmV0dXJuIGBIZWxsbyAke3BhcmFtfWA7XG4gICAgICogICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGRGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgZm9ybXVsYSA9ICgwLCBhcGlfMy5tYWtlRm9ybXVsYSkoe1xuICAgICAgICAgICAgLi4uZGVmaW5pdGlvbixcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZm9ybXVsYXMucHVzaChmb3JtdWxhKTsgLy8gV1RGXG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgc3luYyB0YWJsZSBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9TeW5jVGFibGVgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIHN5bmMgdGFibGUuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkU3luY1RhYmxlKHtcbiAgICAgKiAgIG5hbWU6ICdNeVN5bmNUYWJsZScsXG4gICAgICogICBpZGVudGl0eU5hbWU6ICdFbnRpdHlOYW1lJyxcbiAgICAgKiAgIHNjaGVtYTogY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgICAgKiAgICAgLi4uXG4gICAgICogICB9KSxcbiAgICAgKiAgIGZvcm11bGE6IHtcbiAgICAgKiAgICAgLi4uXG4gICAgICogICB9LFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZFN5bmNUYWJsZShkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IGNvbm5lY3Rpb25SZXF1aXJlbWVudFRvVXNlID0gZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudDtcbiAgICAgICAgY29uc3Qgc3luY1RhYmxlID0gKDAsIGFwaV80Lm1ha2VTeW5jVGFibGUpKHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGNvbm5lY3Rpb25SZXF1aXJlbWVudFRvVXNlLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzLnB1c2goc3luY1RhYmxlKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgYSBkeW5hbWljIHN5bmMgdGFibGUgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvRHluYW1pY1N5bmNUYWJsZWAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b24gc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGREeW5hbWljU3luY1RhYmxlKHtcbiAgICAgKiAgIG5hbWU6IFwiTXlTeW5jVGFibGVcIixcbiAgICAgKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmNpdG9uIChjb250ZXh0KSA9PiB7XG4gICAgICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAgICAgKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkubmFtZTtcbiAgICAgKiAgIH0sXG4gICAgICogICBnZXROYW1lOiBhc3luYyBmdW5jdGlvbiAoY29udGV4dCkgPT4ge1xuICAgICAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gICAgICogICAgIHJldHVybiByZXNwb25zZS5ib2R5LmJyb3dzZXJMaW5rO1xuICAgICAqICAgfSxcbiAgICAgKiAgIC4uLlxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZER5bmFtaWNTeW5jVGFibGUoZGVmaW5pdGlvbikge1xuICAgICAgICBjb25zdCBkeW5hbWljU3luY1RhYmxlID0gKDAsIGFwaV8yLm1ha2VEeW5hbWljU3luY1RhYmxlKSh7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBkZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCB0aGlzLl9kZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzLnB1c2goZHluYW1pY1N5bmNUYWJsZSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgY29sdW1uIGZvcm1hdCBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9Db2x1bW5Gb3JtYXRgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIGZvcm1hdC5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGRDb2x1bW5Gb3JtYXQoe1xuICAgICAqICAgbmFtZTogJ015Q29sdW1uJyxcbiAgICAgKiAgIGZvcm11bGFOYW1lOiAnTXlGb3JtdWxhJyxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGRDb2x1bW5Gb3JtYXQoZm9ybWF0KSB7XG4gICAgICAgIHRoaXMuZm9ybWF0cy5wdXNoKGZvcm1hdCk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBfd3JhcEF1dGhlbnRpY2F0aW9uRnVuY3Rpb25zKGF1dGhlbnRpY2F0aW9uKSB7XG4gICAgICAgIGNvbnN0IHsgZ2V0Q29ubmVjdGlvbk5hbWU6IGdldENvbm5lY3Rpb25OYW1lRGVmLCBnZXRDb25uZWN0aW9uVXNlcklkOiBnZXRDb25uZWN0aW9uVXNlcklkRGVmLCBwb3N0U2V0dXA6IHBvc3RTZXR1cERlZiwgLi4ucmVzdCB9ID0gYXV0aGVudGljYXRpb247XG4gICAgICAgIGNvbnN0IGdldENvbm5lY3Rpb25OYW1lID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKShnZXRDb25uZWN0aW9uTmFtZURlZik7XG4gICAgICAgIGNvbnN0IGdldENvbm5lY3Rpb25Vc2VySWQgPSAoMCwgYXBpXzcud3JhcE1ldGFkYXRhRnVuY3Rpb24pKGdldENvbm5lY3Rpb25Vc2VySWREZWYpO1xuICAgICAgICBjb25zdCBwb3N0U2V0dXAgPSBwb3N0U2V0dXBEZWYgPT09IG51bGwgfHwgcG9zdFNldHVwRGVmID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwb3N0U2V0dXBEZWYubWFwKHN0ZXAgPT4ge1xuICAgICAgICAgICAgY29uc3QgZ2V0T3B0aW9ucyA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoKDAsIG1pZ3JhdGlvbl8xLnNldEVuZHBvaW50RGVmSGVscGVyKShzdGVwKS5nZXRPcHRpb25zKTtcbiAgICAgICAgICAgIGNvbnN0IGdldE9wdGlvbnNGb3JtdWxhID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKShzdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICAgICAgICAgIHJldHVybiB7IC4uLnN0ZXAsIGdldE9wdGlvbnMsIGdldE9wdGlvbnNGb3JtdWxhIH07XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4geyAuLi5yZXN0LCBnZXRDb25uZWN0aW9uTmFtZSwgZ2V0Q29ubmVjdGlvblVzZXJJZCwgcG9zdFNldHVwIH07XG4gICAgfVxuICAgIC8qKlxuICAgICAqIFNldHMgdGhpcyBwYWNrIHRvIHVzZSBhdXRoZW50aWNhdGlvbiBmb3IgaW5kaXZpZHVhbCB1c2VycywgdXNpbmcgdGhlXG4gICAgICogYXV0aGVudGljYXRpb24gbWV0aG9kIGlzIHRoZSBnaXZlbiBkZWZpbml0aW9uLlxuICAgICAqXG4gICAgICogRWFjaCB1c2VyIHdpbGwgbmVlZCB0byByZWdpc3RlciBhbiBhY2NvdW50IGluIG9yZGVyIHRvIHVzZSB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvVXNlckF1dGhlbnRpY2F0aW9uYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvblxuICAgICAqIGF1dGhlbnRpY2F0aW9uIGRlZmluaXRpb24uXG4gICAgICpcbiAgICAgKiBCeSBkZWZhdWx0LCB0aGlzIHdpbGwgc2V0IGEgZGVmYXVsdCBjb25uZWN0aW9uIChhY2NvdW50KSByZXF1aXJlbWVudCwgbWFraW5nIGEgdXNlciBhY2NvdW50XG4gICAgICogcmVxdWlyZWQgdG8gaW52b2tlIGFsbCBmb3JtdWxhcyBpbiB0aGlzIHBhY2sgdW5sZXNzIHlvdSBzcGVjaWZ5IGRpZmZlcmVudGx5IG9uIGEgcGFydGljdWxhclxuICAgICAqIGZvcm11bGEuIFRvIGNoYW5nZSB0aGUgZGVmYXVsdCwgeW91IGNhbiBwYXNzIGEgYGRlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnRgIG9wdGlvbiBpbnRvXG4gICAgICogdGhpcyBtZXRob2QuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suc2V0VXNlckF1dGhlbnRpY2F0aW9uKHtcbiAgICAgKiAgIHR5cGU6IEF1dGhlbnRpY2F0aW9uVHlwZS5IZWFkZXJCZWFyZXJUb2tlbixcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBzZXRVc2VyQXV0aGVudGljYXRpb24oYXV0aERlZikge1xuICAgICAgICBjb25zdCB7IGRlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQgPSBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuUmVxdWlyZWQsIC4uLmF1dGhlbnRpY2F0aW9uIH0gPSBhdXRoRGVmO1xuICAgICAgICBpZiAoYXV0aGVudGljYXRpb24udHlwZSA9PT0gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGUuTm9uZSB8fCBhdXRoZW50aWNhdGlvbi50eXBlID09PSB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZS5WYXJpb3VzKSB7XG4gICAgICAgICAgICB0aGlzLmRlZmF1bHRBdXRoZW50aWNhdGlvbiA9IGF1dGhlbnRpY2F0aW9uO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5kZWZhdWx0QXV0aGVudGljYXRpb24gPSB0aGlzLl93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoYXV0aGVudGljYXRpb24pO1xuICAgICAgICB9XG4gICAgICAgIGlmIChhdXRoZW50aWNhdGlvbi50eXBlICE9PSB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZS5Ob25lKSB7XG4gICAgICAgICAgICB0aGlzLl9zZXREZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50KGRlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoaXMgcGFjayB0byB1c2UgYXV0aGVudGljYXRpb24gcHJvdmlkZWQgYnkgeW91IGFzIHRoZSBtYWtlciBvZiB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBZb3Ugd2lsbCBuZWVkIHRvIHJlZ2lzdGVyIGNyZWRlbnRpYWxzIHRvIHVzZSB3aXRoIHRoaXMgcGFjay4gV2hlbiB1c2VycyB1c2UgdGhlXG4gICAgICogcGFjaywgdGhlaXIgcmVxdWVzdHMgd2lsbCBiZSBhdXRoZW50aWNhdGVkIHdpdGggdGhvc2Ugc3lzdGVtIGNyZWRlbnRpYWxzLCB0aGV5IG5lZWRcbiAgICAgKiBub3QgcmVnaXN0ZXIgdGhlaXIgb3duIGFjY291bnQuXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvU3lzdGVtQXV0aGVudGljYXRpb25gIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uXG4gICAgICogYXV0aGVudGljYXRpb24gZGVmaW5pdGlvbi5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5zZXRTeXN0ZW1BdXRoZW50aWNhdGlvbih7XG4gICAgICogICB0eXBlOiBBdXRoZW50aWNhdGlvblR5cGUuSGVhZGVyQmVhcmVyVG9rZW4sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgc2V0U3lzdGVtQXV0aGVudGljYXRpb24oc3lzdGVtQXV0aGVudGljYXRpb24pIHtcbiAgICAgICAgLy8gVE9ETyhwYXRyaWNrKTogUmVtb3ZlIHRoaXMgY2FzdFxuICAgICAgICB0aGlzLnN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbiA9IHRoaXMuX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhzeXN0ZW1BdXRoZW50aWNhdGlvbik7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBUT0RPKHBhdHJpY2spOiBVbmhpZGUgdGhpc1xuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBhZGRBZG1pbkF1dGhlbnRpY2F0aW9uKGFkbWluQXV0aCkge1xuICAgICAgICBpZiAoIXRoaXMuYWRtaW5BdXRoZW50aWNhdGlvbnMpIHtcbiAgICAgICAgICAgIHRoaXMuYWRtaW5BdXRoZW50aWNhdGlvbnMgPSBbXTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFkbWluQXV0aGVudGljYXRpb25zLnB1c2goe1xuICAgICAgICAgICAgLi4uYWRtaW5BdXRoLFxuICAgICAgICAgICAgYXV0aGVudGljYXRpb246IHRoaXMuX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhhZG1pbkF1dGguYXV0aGVudGljYXRpb24pLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIEFkZHMgdGhlIGRvbWFpbiB0aGF0IHRoaXMgcGFjayBtYWtlcyBIVFRQIHJlcXVlc3RzIHRvLlxuICAgICAqIEZvciBleGFtcGxlLCBpZiB5b3VyIHBhY2sgbWFrZXMgSFRUUCByZXF1ZXN0cyB0byBcImFwaS5leGFtcGxlLmNvbVwiLFxuICAgICAqIHVzZSBcImV4YW1wbGUuY29tXCIgYXMgeW91ciBuZXR3b3JrIGRvbWFpbi5cbiAgICAgKlxuICAgICAqIElmIHlvdXIgcGFjayBtYWtlIEhUVFAgcmVxdWVzdHMsIGl0IG11c3QgZGVjbGFyZSBhIG5ldHdvcmsgZG9tYWluLFxuICAgICAqIGZvciBzZWN1cml0eSBwdXJwb3Nlcy4gQ29kYSBlbmZvcmNlcyB0aGF0IHlvdXIgcGFjayBjYW5ub3QgbWFrZSByZXF1ZXN0cyB0b1xuICAgICAqIGFueSB1bmRlY2xhcmVkIGRvbWFpbnMuXG4gICAgICpcbiAgICAgKiBZb3UgYXJlIGFsbG93ZWQgb25lIG5ldHdvcmsgZG9tYWluIHBlciBwYWNrIGJ5IGRlZmF1bHQuIElmIHlvdXIgcGFjayBuZWVkc1xuICAgICAqIHRvIGNvbm5lY3QgdG8gbXVsdGlwbGUgZG9tYWlucywgY29udGFjdCBDb2RhIFN1cHBvcnQgZm9yIGFwcHJvdmFsLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZE5ldHdvcmtEb21haW4oJ2V4YW1wbGUuY29tJyk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkTmV0d29ya0RvbWFpbiguLi5kb21haW4pIHtcbiAgICAgICAgdGhpcy5uZXR3b3JrRG9tYWlucy5wdXNoKC4uLmRvbWFpbik7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoZSBzZW1hbnRpYyB2ZXJzaW9uIG9mIHRoaXMgcGFjayB2ZXJzaW9uLCBlLmcuIGAnMS4yLjMnYC5cbiAgICAgKlxuICAgICAqIFRoaXMgaXMgb3B0aW9uYWwsIGFuZCB5b3Ugb25seSBuZWVkIHRvIHByb3ZpZGUgYSB2ZXJzaW9uIGlmIHlvdSBhcmUgbWFudWFsbHkgZG9pbmdcbiAgICAgKiBzZW1hbnRpYyB2ZXJzaW9uaW5nLCBvciB1c2luZyB0aGUgQ0xJLiBJZiB1c2luZyB0aGUgd2ViIGVkaXRvciwgeW91IGNhbiBvbWl0IHRoaXNcbiAgICAgKiBhbmQgdGhlIHdlYiBlZGl0b3Igd2lsbCBhdXRvbWF0aWNhbGx5IHByb3ZpZGUgYW4gYXBwcm9wcmlhdGUgc2VtYW50aWMgdmVyc2lvblxuICAgICAqIGVhY2ggdGltZSB5b3UgYnVpbGQgYSB2ZXJzaW9uLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLnNldFZlcnNpb24oJzEuMi4zJyk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgc2V0VmVyc2lvbih2ZXJzaW9uKSB7XG4gICAgICAgIHRoaXMudmVyc2lvbiA9IHZlcnNpb247XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBfc2V0RGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudChjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAgICAgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGNvbm5lY3Rpb25SZXF1aXJlbWVudDtcbiAgICAgICAgLy8gUmV3cml0ZSBhbnkgZm9ybXVsYXMgb3Igc3luYyB0YWJsZXMgdGhhdCB3ZXJlIGFscmVhZHkgZGVmaW5lZCwgaW4gY2FzZSB0aGUgbWFrZXIgc2V0cyB0aGUgZGVmYXVsdFxuICAgICAgICAvLyBhZnRlciB0aGUgZmFjdC5cbiAgICAgICAgdGhpcy5mb3JtdWxhcyA9IHRoaXMuZm9ybXVsYXMubWFwKGZvcm11bGEgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIGZvcm11bGEuY29ubmVjdGlvblJlcXVpcmVtZW50ID8gZm9ybXVsYSA6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcyA9IHRoaXMuc3luY1RhYmxlcy5tYXAoc3luY1RhYmxlID0+IHtcbiAgICAgICAgICAgIGlmIChzeW5jVGFibGUuZ2V0dGVyLmNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBzeW5jVGFibGU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmICgoMCwgYXBpXzEuaXNEeW5hbWljU3luY1RhYmxlKShzeW5jVGFibGUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc3luY1RhYmxlLFxuICAgICAgICAgICAgICAgICAgICBnZXR0ZXI6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldHRlciwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgLy8gVGhlc2UgNCBhcmUgbWV0YWRhdGEgZm9ybXVsYXMsIHNvIHRoZXkgdXNlIENvbm5lY3Rpb25SZXF1aXJlbWVudC5SZXF1aXJlZFxuICAgICAgICAgICAgICAgICAgICAvLyBieSBkZWZhdWx0IGlmIHlvdSBkb24ndCBzcGVjaWZ5IGEgY29ubmVjdGlvbiByZXF1aXJlbWVudCAoYSBsZWdhY3kgYmVoYXZpb3JcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhhdCBpcyBjb25mdXNpbmcgYW5kIHBlcmhhcHMgdW5kZXNpcmFibGUgbm93IHRoYXQgd2UgaGF2ZSBiZXR0ZXIgYnVpbGRlcnMpLlxuICAgICAgICAgICAgICAgICAgICAvLyBXZSBkb24ndCBrbm93IGlmIHRoZSBtYWtlciBzZXQgUmVxdWlyZWQgZXhwbGljaXRseSBvciBpZiB3YXMganVzdCB0aGUgZGVmYXVsdCxcbiAgICAgICAgICAgICAgICAgICAgLy8gc28gd2UgZG9uJ3Qga25vdyBpZiB3ZSBzaG91bGQgb3ZlcndyaXRlIHRoZSBjb25uZWN0aW9uIHJlcXVpcmVtZW50LiBGb3IgbGFja1xuICAgICAgICAgICAgICAgICAgICAvLyBvZiBhIGJldHRlciBvcHRpb24sIHdlJ2xsIG92ZXJyaWRlIGl0IGhlcmUgcmVnYXJkbGVzcy4gVGhpcyBlbnN1cmUgdGhhdCB0aGVzZVxuICAgICAgICAgICAgICAgICAgICAvLyBkeW5hbWljIHN5bmMgdGFibGUgbWV0YWRhdGEgZm9ybXVsYXMgaGF2ZSB0aGUgc2FtZSBjb25uZXRpb24gcmVxdWlyZW1lbnQgYXMgdGhlXG4gICAgICAgICAgICAgICAgICAgIC8vIHN5bmMgdGFibGUgaXRzZWxmLCB3aGljaCBzZWVtcyBkZXNpcmFibGUgYmFzaWNhbGx5IDEwMCUgb2YgdGhlIHRpbWUgYW5kIHNob3VsZFxuICAgICAgICAgICAgICAgICAgICAvLyBhbHdheXMgd29yaywgYnV0IGl0IGRvZXMgZ2l2ZSByaXNlIHRvIGNvbmZ1c2luZyBiZWhhdmlvciB0aGF0IGNhbGxpbmdcbiAgICAgICAgICAgICAgICAgICAgLy8gc2V0RGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCgpIGNhbiB3aXBlIGF3YXkgYW4gZXhwbGljaXQgY29ubmVjdGlvblxuICAgICAgICAgICAgICAgICAgICAvLyByZXF1aXJlbWVudCBvdmVycmlkZSBzZXQgb24gb25lIG9mIHRoZXNlIDQgbWV0YWRhdGEgZm9ybXVsYXMuXG4gICAgICAgICAgICAgICAgICAgIGdldE5hbWU6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldE5hbWUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIGdldERpc3BsYXlVcmw6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldERpc3BsYXlVcmwsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIGdldFNjaGVtYTogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0U2NoZW1hLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBsaXN0RHluYW1pY1VybHM6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmxpc3REeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgc2VhcmNoRHluYW1pY1VybHM6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLnNlYXJjaER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uczogKDAsIGFwaV82Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucykoc3luY1RhYmxlLm5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICAuLi5zeW5jVGFibGUsXG4gICAgICAgICAgICAgICAgICAgIGdldHRlcjogKDAsIGFwaV81Lm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKShzeW5jVGFibGUuZ2V0dGVyLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBnZXRTY2hlbWE6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldFNjaGVtYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnM6ICgwLCBhcGlfNi5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMpKHN5bmNUYWJsZS5uYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxufVxuZXhwb3J0cy5QYWNrRGVmaW5pdGlvbkJ1aWxkZXIgPSBQYWNrRGVmaW5pdGlvbkJ1aWxkZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLmdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEgPSB2b2lkIDA7XG5jb25zdCBzY2hlbWFfMSA9IHJlcXVpcmUoXCIuLi9zY2hlbWFcIik7XG4vKipcbiAqIEEgaGVscGVyIHRvIGV4dHJhY3QgcHJvcGVydGllcyBmcm9tS2V5cyBmcm9tIGEgc2NoZW1hIG9iamVjdC4gVGhpcyBpcyBtb3N0bHkgdXNlZnVsXG4gKiBpbiBwcm9jZXNzaW5nIHRoZSBjb250ZXh0LnN5bmMuc2NoZW1hIGluIGEgc3luYyBmb3JtdWxhLCB3aGVyZSB0aGUgc2NoZW1hIHdvdWxkIG9ubHlcbiAqIGluY2x1ZGUgYSBzdWJzZXQgb2YgcHJvcGVydGllcyB3aGljaCB3ZXJlIG1hbnVhbGx5IHNlbGVjdGVkIGJ5IHRoZSBQYWNrIHVzZXIuXG4gKi9cbmZ1bmN0aW9uIGdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEoc2NoZW1hKSB7XG4gICAgLy8gbWFrZSBpdCBlYXNpZXIgaWYgdGhlIGNhbGxlciBzaW1wbHkgcGFzc2VkIGluIHRoZSBmdWxsIHN5bmMgc2NoZW1hLlxuICAgIGlmIChzY2hlbWEudHlwZSA9PT0gc2NoZW1hXzEuVmFsdWVUeXBlLkFycmF5KSB7XG4gICAgICAgIHNjaGVtYSA9IHNjaGVtYS5pdGVtcztcbiAgICB9XG4gICAgaWYgKHNjaGVtYS50eXBlICE9PSBzY2hlbWFfMS5WYWx1ZVR5cGUuT2JqZWN0KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcmV0dXJuIFsuLi5uZXcgU2V0KE9iamVjdC5lbnRyaWVzKHNjaGVtYS5wcm9wZXJ0aWVzKS5tYXAoKFtrZXksIHByb3BlcnR5XSkgPT4gcHJvcGVydHkuZnJvbUtleSB8fCBrZXkpKV07XG59XG5leHBvcnRzLmdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWEgPSBnZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5TdmdDb25zdGFudHMgPSB2b2lkIDA7XG4vKiogQ29uc3RhbnRzIGZvciB3b3JraW5nIHdpdGggU1ZHIGltYWdlcy4gKi9cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tbmFtZXNwYWNlXG52YXIgU3ZnQ29uc3RhbnRzO1xuKGZ1bmN0aW9uIChTdmdDb25zdGFudHMpIHtcbiAgICAvKiogSUQgb2YgdGhlIG5vZGUgaW4gYSByZXR1cm5lZCBTVkcgZmlsZSB0aGF0IGlzIHRhcmdldGVkIHdoZW4gRGFyayBNb2RlIGlzIGVuYWJsZWQgaW4gQ29kYS4gKi9cbiAgICBTdmdDb25zdGFudHMuRGFya01vZGVGcmFnbWVudElkID0gJ0RhcmtNb2RlJztcbiAgICAvKiogUHJlZml4IHRvIHVzZSBmb3IgYmFzZS02NCBlbmNvZGVkIFNWR3MgcmV0dXJuZWQgYnkgZm9ybXVsYXMuICovXG4gICAgU3ZnQ29uc3RhbnRzLkRhdGFVcmxQcmVmaXggPSAnZGF0YTppbWFnZS9zdmcreG1sO2Jhc2U2NCwnO1xuICAgIC8qKiBQcmVmaXggdG8gdXNlIGZvciBiYXNlLTY0IGVuY29kZWQgU1ZHcyAodGhhdCBzdXBwb3J0IERhcmsgTW9kZSkgcmV0dXJuZWQgYnkgZm9ybXVsYXMuICovXG4gICAgU3ZnQ29uc3RhbnRzLkRhdGFVcmxQcmVmaXhXaXRoRGFya01vZGVTdXBwb3J0ID0gJ2RhdGE6aW1hZ2Uvc3ZnK3htbDtzdXBwb3J0c0RhcmtNb2RlPTE7YmFzZTY0LCc7XG59KShTdmdDb25zdGFudHMgfHwgKGV4cG9ydHMuU3ZnQ29uc3RhbnRzID0gU3ZnQ29uc3RhbnRzID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbi8qKlxuICogVGhlIGNvcmUgY29tcG9uZW50cyBvZiB0aGUgUGFjayBTREsuIFRoZXNlIGZ1bmN0aW9ucyBhbmQgdHlwZXMgYXJlIHVzZWQgdG9cbiAqIGRlZmluZSB5b3VyIFBhY2ssIGl0J3MgYnVpbGRpbmcgYmxvY2tzLCBhbmQgdGhlaXIgbG9naWMuXG4gKlxuICogVGhpcyBtb2R1bGUgaXMgaW1wb3J0ZWQgdXNpbmcgdGhlIGZvbGxvd2luZyBjb2RlOlxuICpcbiAqIGBgYHRzXG4gKiBpbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuICogYGBgXG4gKlxuICogQG1vZHVsZSBjb3JlXG4gKi9cbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMubWFrZU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubWFrZUF0dHJpYnV0aW9uTm9kZSA9IGV4cG9ydHMuZ2VuZXJhdGVTY2hlbWEgPSBleHBvcnRzLlZhbHVlVHlwZSA9IGV4cG9ydHMuVmFsdWVIaW50VHlwZSA9IGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gZXhwb3J0cy5Qcm9wZXJ0eUxhYmVsVmFsdWVUZW1wbGF0ZSA9IGV4cG9ydHMuTGlua0Rpc3BsYXlUeXBlID0gZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IGV4cG9ydHMuSW1hZ2VDb3JuZXJTdHlsZSA9IGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IGV4cG9ydHMuRHVyYXRpb25Vbml0ID0gZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IGV4cG9ydHMuQXR0cmlidXRpb25Ob2RlVHlwZSA9IGV4cG9ydHMuZW5zdXJlVW5yZWFjaGFibGUgPSBleHBvcnRzLmVuc3VyZU5vbkVtcHR5U3RyaW5nID0gZXhwb3J0cy5lbnN1cmVFeGlzdHMgPSBleHBvcnRzLmFzc2VydENvbmRpdGlvbiA9IGV4cG9ydHMuU3ZnQ29uc3RhbnRzID0gZXhwb3J0cy5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hID0gZXhwb3J0cy53aXRoUXVlcnlQYXJhbXMgPSBleHBvcnRzLmpvaW5VcmwgPSBleHBvcnRzLmdldFF1ZXJ5UGFyYW1zID0gZXhwb3J0cy5zaW1wbGVBdXRvY29tcGxldGUgPSBleHBvcnRzLm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEgPSBleHBvcnRzLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMgPSBleHBvcnRzLm1ha2VQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhID0gZXhwb3J0cy5tYWtlU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlRm9ybXVsYSA9IGV4cG9ydHMubWFrZUVtcHR5Rm9ybXVsYSA9IGV4cG9ydHMubWFrZUR5bmFtaWNTeW5jVGFibGUgPSBleHBvcnRzLm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhID0gZXhwb3J0cy5tYWtlTWV0YWRhdGFGb3JtdWxhID0gZXhwb3J0cy5Vc2VyVmlzaWJsZUVycm9yID0gZXhwb3J0cy5UeXBlID0gZXhwb3J0cy5NaXNzaW5nU2NvcGVzRXJyb3IgPSBleHBvcnRzLlN0YXR1c0NvZGVFcnJvciA9IGV4cG9ydHMuUHJlY2FubmVkRGF0ZVJhbmdlID0gZXhwb3J0cy5QYXJhbWV0ZXJUeXBlID0gZXhwb3J0cy5OZXR3b3JrQ29ubmVjdGlvbiA9IGV4cG9ydHMuVXBkYXRlT3V0Y29tZSA9IGV4cG9ydHMuQ29ubmVjdGlvblJlcXVpcmVtZW50ID0gZXhwb3J0cy5PcHRpb25zVHlwZSA9IGV4cG9ydHMuUGFja0RlZmluaXRpb25CdWlsZGVyID0gZXhwb3J0cy5uZXdQYWNrID0gZXhwb3J0cy5Qb3N0U2V0dXBUeXBlID0gZXhwb3J0cy5BdXRoZW50aWNhdGlvblR5cGUgPSB2b2lkIDA7XG5leHBvcnRzLlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uID0gZXhwb3J0cy5WYWxpZEZldGNoTWV0aG9kcyA9IGV4cG9ydHMud2l0aElkZW50aXR5ID0gZXhwb3J0cy5tYWtlU2NoZW1hID0gZXhwb3J0cy5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSA9IHZvaWQgMDtcbnZhciB0eXBlc18xID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJBdXRoZW50aWNhdGlvblR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHR5cGVzXzEuQXV0aGVudGljYXRpb25UeXBlOyB9IH0pO1xudmFyIHR5cGVzXzIgPSByZXF1aXJlKFwiLi90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlBvc3RTZXR1cFR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHR5cGVzXzIuUG9zdFNldHVwVHlwZTsgfSB9KTtcbnZhciBidWlsZGVyXzEgPSByZXF1aXJlKFwiLi9idWlsZGVyXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibmV3UGFja1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYnVpbGRlcl8xLm5ld1BhY2s7IH0gfSk7XG52YXIgYnVpbGRlcl8yID0gcmVxdWlyZShcIi4vYnVpbGRlclwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlBhY2tEZWZpbml0aW9uQnVpbGRlclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYnVpbGRlcl8yLlBhY2tEZWZpbml0aW9uQnVpbGRlcjsgfSB9KTtcbnZhciBhcGlfdHlwZXNfMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIk9wdGlvbnNUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfMS5PcHRpb25zVHlwZTsgfSB9KTtcbnZhciBhcGlfdHlwZXNfMiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkNvbm5lY3Rpb25SZXF1aXJlbWVudFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzIuQ29ubmVjdGlvblJlcXVpcmVtZW50OyB9IH0pO1xudmFyIGFwaV8xID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVXBkYXRlT3V0Y29tZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEuVXBkYXRlT3V0Y29tZTsgfSB9KTtcbnZhciBhcGlfdHlwZXNfMyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIk5ldHdvcmtDb25uZWN0aW9uXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfMy5OZXR3b3JrQ29ubmVjdGlvbjsgfSB9KTtcbnZhciBhcGlfdHlwZXNfNCA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlBhcmFtZXRlclR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc180LlBhcmFtZXRlclR5cGU7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzUgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQcmVjYW5uZWREYXRlUmFuZ2VcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc181LlByZWNhbm5lZERhdGVSYW5nZTsgfSB9KTtcbnZhciBhcGlfMiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlN0YXR1c0NvZGVFcnJvclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzIuU3RhdHVzQ29kZUVycm9yOyB9IH0pO1xudmFyIGFwaV8zID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiTWlzc2luZ1Njb3Blc0Vycm9yXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMy5NaXNzaW5nU2NvcGVzRXJyb3I7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzYgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNi5UeXBlOyB9IH0pO1xudmFyIGFwaV80ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVXNlclZpc2libGVFcnJvclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzQuVXNlclZpc2libGVFcnJvcjsgfSB9KTtcbi8vIEZvcm11bGEgZGVmaW5pdGlvbiBoZWxwZXJzXG52YXIgYXBpXzUgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlTWV0YWRhdGFGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNS5tYWtlTWV0YWRhdGFGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV82ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV82Lm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV83ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZUR5bmFtaWNTeW5jVGFibGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV83Lm1ha2VEeW5hbWljU3luY1RhYmxlOyB9IH0pO1xudmFyIGFwaV84ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZUVtcHR5Rm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzgubWFrZUVtcHR5Rm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfOSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfOS5tYWtlRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfMTAgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlU3luY1RhYmxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTAubWFrZVN5bmNUYWJsZTsgfSB9KTtcbnZhciBhcGlfMTEgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzExLm1ha2VUcmFuc2xhdGVPYmplY3RGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV8xMiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VQYXJhbWV0ZXJcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xMi5tYWtlUGFyYW1ldGVyOyB9IH0pO1xudmFyIGFwaV8xMyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xMy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzOyB9IH0pO1xudmFyIGFwaV8xNCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xNC5tYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhOyB9IH0pO1xudmFyIGFwaV8xNSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcInNpbXBsZUF1dG9jb21wbGV0ZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzE1LnNpbXBsZUF1dG9jb21wbGV0ZTsgfSB9KTtcbi8vIFVSTCBoZWxwZXJzLlxudmFyIHVybF8xID0gcmVxdWlyZShcIi4vaGVscGVycy91cmxcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJnZXRRdWVyeVBhcmFtc1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdXJsXzEuZ2V0UXVlcnlQYXJhbXM7IH0gfSk7XG52YXIgdXJsXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3VybFwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImpvaW5VcmxcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHVybF8yLmpvaW47IH0gfSk7XG52YXIgdXJsXzMgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3VybFwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIndpdGhRdWVyeVBhcmFtc1wiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdXJsXzMud2l0aFF1ZXJ5UGFyYW1zOyB9IH0pO1xuLy8gU2NoZW1hIGhlbHBlcnMuXG52YXIgc2NoZW1hXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xLmdldEVmZmVjdGl2ZVByb3BlcnR5S2V5c0Zyb21TY2hlbWE7IH0gfSk7XG4vLyBTVkcgY29uc3RhbnRzLlxudmFyIHN2Z18xID0gcmVxdWlyZShcIi4vaGVscGVycy9zdmdcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJTdmdDb25zdGFudHNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHN2Z18xLlN2Z0NvbnN0YW50czsgfSB9KTtcbi8vIEdlbmVyYWwgVXRpbGl0aWVzXG52YXIgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImFzc2VydENvbmRpdGlvblwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uOyB9IH0pO1xudmFyIGVuc3VyZV8yID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJlbnN1cmVFeGlzdHNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGVuc3VyZV8yLmVuc3VyZUV4aXN0czsgfSB9KTtcbnZhciBlbnN1cmVfMyA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZW5zdXJlTm9uRW1wdHlTdHJpbmdcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGVuc3VyZV8zLmVuc3VyZU5vbkVtcHR5U3RyaW5nOyB9IH0pO1xudmFyIGVuc3VyZV80ID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJlbnN1cmVVbnJlYWNoYWJsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZW5zdXJlXzQuZW5zdXJlVW5yZWFjaGFibGU7IH0gfSk7XG52YXIgc2NoZW1hXzIgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJBdHRyaWJ1dGlvbk5vZGVUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMi5BdHRyaWJ1dGlvbk5vZGVUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8zID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQ3VycmVuY3lGb3JtYXRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8zLkN1cnJlbmN5Rm9ybWF0OyB9IH0pO1xudmFyIHNjaGVtYV80ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiRHVyYXRpb25Vbml0XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfNC5EdXJhdGlvblVuaXQ7IH0gfSk7XG52YXIgc2NoZW1hXzUgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJFbWFpbERpc3BsYXlUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfNS5FbWFpbERpc3BsYXlUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV82ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiSW1hZ2VDb3JuZXJTdHlsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzYuSW1hZ2VDb3JuZXJTdHlsZTsgfSB9KTtcbnZhciBzY2hlbWFfNyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkltYWdlU2hhcGVTdHlsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzcuSW1hZ2VTaGFwZVN0eWxlOyB9IH0pO1xudmFyIHNjaGVtYV84ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiSW1hZ2VPdXRsaW5lXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfOC5JbWFnZU91dGxpbmU7IH0gfSk7XG52YXIgc2NoZW1hXzkgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbmRleGluZ1N0cmF0ZWd5XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfOS5JbmRleGluZ1N0cmF0ZWd5OyB9IH0pO1xudmFyIHNjaGVtYV8xMCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkxpbmtEaXNwbGF5VHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzEwLkxpbmtEaXNwbGF5VHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfMTEgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQcm9wZXJ0eUxhYmVsVmFsdWVUZW1wbGF0ZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzExLlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlOyB9IH0pO1xudmFyIHNjaGVtYV8xMiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlNjYWxlSWNvblNldFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzEyLlNjYWxlSWNvblNldDsgfSB9KTtcbnZhciBzY2hlbWFfMTMgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJWYWx1ZUhpbnRUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTMuVmFsdWVIaW50VHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfMTQgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJWYWx1ZVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xNC5WYWx1ZVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzE1ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZ2VuZXJhdGVTY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xNS5nZW5lcmF0ZVNjaGVtYTsgfSB9KTtcbnZhciBzY2hlbWFfMTYgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlQXR0cmlidXRpb25Ob2RlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTYubWFrZUF0dHJpYnV0aW9uTm9kZTsgfSB9KTtcbnZhciBzY2hlbWFfMTcgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlT2JqZWN0U2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTcubWFrZU9iamVjdFNjaGVtYTsgfSB9KTtcbnZhciBzY2hlbWFfMTggPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE4Lm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hOyB9IH0pO1xudmFyIHNjaGVtYV8xOSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VTY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xOS5tYWtlU2NoZW1hOyB9IH0pO1xudmFyIHNjaGVtYV8yMCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIndpdGhJZGVudGl0eVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzIwLndpdGhJZGVudGl0eTsgfSB9KTtcbi8vIEV4cG9ydHMgZm9yIGludGVybWVkaWF0ZSBlbnRpdGllcyB3ZSB3YW50IGluY2x1ZGVkIGluIHRoZSBUeXBlRG9jIGRvY3VtZW50YXRpb25cbi8vIGJ1dCBvdGhlcndpc2Ugd291bGRuJ3QgY2FyZSBhYm91dCBpbmNsdWRpbmcgYXMgdG9wLWxldmVsIGV4cG9ydHMgb2YgdGhlIFNES1xudmFyIGFwaV90eXBlc183ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVmFsaWRGZXRjaE1ldGhvZHNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc183LlZhbGlkRmV0Y2hNZXRob2RzOyB9IH0pO1xudmFyIHR5cGVzXzMgPSByZXF1aXJlKFwiLi90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB0eXBlc18zLlRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uOyB9IH0pO1xuIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSAnQGNvZGFocS9wYWNrcy1zZGsnO1xuaW1wb3J0IHsgUGFyY2VsQ2FyZCB9IGZyb20gJy4vY2FyZHMvUGFyY2VsQ2FyZCc7XG5pbXBvcnQgeyBQYXJjZWxUYXhIaXN0b3J5Q2FyZCB9IGZyb20gJy4vY2FyZHMvUGFyY2VsVGF4SGlzdG9yeUNhcmQnO1xuaW1wb3J0IHsgU2FsZXNIaXN0b3J5Q2FyZCB9IGZyb20gJy4vY2FyZHMvU2FsZXNIaXN0b3J5Q2FyZCc7XG5pbXBvcnQgeyBMb29rdXBQYXJjZWwgfSBmcm9tICcuL2Zvcm11bGFzL0xvb2t1cFBhcmNlbCc7XG5pbXBvcnQge1xuICBMb29rdXBQYXJjZWxCeUFQTixcbiAgTG9va3VwUGFyY2VsQnlBZGRyZXNzLFxuICBMb29rdXBQYXJjZWxCeU93bmVyLFxufSBmcm9tICcuL2Zvcm11bGFzL0xvb2t1cHMnO1xuaW1wb3J0IHsgR2lzRmVhdHVyZUxheWVyRmVhdHVyZXMgfSBmcm9tICcuL3N5bmNUYWJsZXMvR2lzRmVhdHVyZUxheWVyRmVhdHVyZXMnO1xuaW1wb3J0IHsgR2lzRmVhdHVyZUxheWVyRmllbGRzIH0gZnJvbSAnLi9zeW5jVGFibGVzL0dpc0ZlYXR1cmVMYXllckZpZWxkcyc7XG5pbXBvcnQgeyBHaXNGZWF0dXJlTGF5ZXJzIH0gZnJvbSAnLi9zeW5jVGFibGVzL0dpc0ZlYXR1cmVMYXllcnMnO1xuXG4vLyBJbml0aWFsaXplIHRoZSBwYWNrXG5leHBvcnQgY29uc3QgcGFjayA9IGNvZGEubmV3UGFjaygpO1xuXG4vLyBBZGQgbmV0d29yayBkb21haW5cbnBhY2suYWRkTmV0d29ya0RvbWFpbignYXJjZ2lzLmNvbScpO1xuXG4vLyBGb3JtdWxhcyAoZm9yIENhcmRzKVxuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBQYXJjZWxDYXJkLm5hbWUsXG4gIGRlc2NyaXB0aW9uOiBQYXJjZWxDYXJkLmRlc2NyaXB0aW9uLFxuICBwYXJhbWV0ZXJzOiBQYXJjZWxDYXJkLnBhcmFtZXRlcnMgYXMgY29kYS5QYXJhbURlZnMsXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgc2NoZW1hOiBQYXJjZWxDYXJkLnNjaGVtYSxcbiAgZXhlY3V0ZTogUGFyY2VsQ2FyZC5leGVjdXRlLFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFBhcmNlbFRheEhpc3RvcnlDYXJkLm5hbWUsXG4gIGRlc2NyaXB0aW9uOiBQYXJjZWxUYXhIaXN0b3J5Q2FyZC5kZXNjcmlwdGlvbixcbiAgcGFyYW1ldGVyczogUGFyY2VsVGF4SGlzdG9yeUNhcmQucGFyYW1ldGVycyxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICBzY2hlbWE6IFBhcmNlbFRheEhpc3RvcnlDYXJkLnNjaGVtYSxcbiAgZXhlY3V0ZTogUGFyY2VsVGF4SGlzdG9yeUNhcmQuZXhlY3V0ZSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBTYWxlc0hpc3RvcnlDYXJkLm5hbWUsXG4gIGRlc2NyaXB0aW9uOiBTYWxlc0hpc3RvcnlDYXJkLmRlc2NyaXB0aW9uLFxuICBwYXJhbWV0ZXJzOiBTYWxlc0hpc3RvcnlDYXJkLnBhcmFtZXRlcnMsXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgc2NoZW1hOiBTYWxlc0hpc3RvcnlDYXJkLnNjaGVtYSxcbiAgZXhlY3V0ZTogU2FsZXNIaXN0b3J5Q2FyZC5leGVjdXRlLFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IExvb2t1cFBhcmNlbC5uYW1lLFxuICBkZXNjcmlwdGlvbjogTG9va3VwUGFyY2VsLmRlc2NyaXB0aW9uLFxuICBwYXJhbWV0ZXJzOiBMb29rdXBQYXJjZWwucGFyYW1ldGVycyBhcyBjb2RhLlBhcmFtRGVmcyxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICBzY2hlbWE6IExvb2t1cFBhcmNlbC5zY2hlbWEsXG4gIGV4ZWN1dGU6IExvb2t1cFBhcmNlbC5leGVjdXRlLFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IExvb2t1cFBhcmNlbEJ5QVBOLm5hbWUsXG4gIGRlc2NyaXB0aW9uOiBMb29rdXBQYXJjZWxCeUFQTi5kZXNjcmlwdGlvbixcbiAgcGFyYW1ldGVyczogTG9va3VwUGFyY2VsQnlBUE4ucGFyYW1ldGVycyxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICBzY2hlbWE6IExvb2t1cFBhcmNlbEJ5QVBOLnNjaGVtYSxcbiAgZXhlY3V0ZTogTG9va3VwUGFyY2VsQnlBUE4uZXhlY3V0ZSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBMb29rdXBQYXJjZWxCeUFkZHJlc3MubmFtZSxcbiAgZGVzY3JpcHRpb246IExvb2t1cFBhcmNlbEJ5QWRkcmVzcy5kZXNjcmlwdGlvbixcbiAgcGFyYW1ldGVyczogTG9va3VwUGFyY2VsQnlBZGRyZXNzLnBhcmFtZXRlcnMsXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgc2NoZW1hOiBMb29rdXBQYXJjZWxCeUFkZHJlc3Muc2NoZW1hLFxuICBleGVjdXRlOiBMb29rdXBQYXJjZWxCeUFkZHJlc3MuZXhlY3V0ZSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBMb29rdXBQYXJjZWxCeU93bmVyLm5hbWUsXG4gIGRlc2NyaXB0aW9uOiBMb29rdXBQYXJjZWxCeU93bmVyLmRlc2NyaXB0aW9uLFxuICBwYXJhbWV0ZXJzOiBMb29rdXBQYXJjZWxCeU93bmVyLnBhcmFtZXRlcnMsXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICBpdGVtczogTG9va3VwUGFyY2VsQnlPd25lci5pdGVtcyxcbiAgZXhlY3V0ZTogTG9va3VwUGFyY2VsQnlPd25lci5leGVjdXRlLFxufSk7XG4gIFxuLy8gU3luYyBUYWJsZXNcblxucGFjay5hZGRTeW5jVGFibGUoe1xuICAuLi5HaXNGZWF0dXJlTGF5ZXJzLFxuICBmb3JtdWxhOiB7XG4gICAgLi4uR2lzRmVhdHVyZUxheWVycy5mb3JtdWxhLFxuICAgIHBhcmFtZXRlcnM6IFtdIGFzIGNvZGEuUGFyYW1EZWZzLFxuICB9LFxufSk7XG5cbnBhY2suYWRkU3luY1RhYmxlKHtcbiAgLi4uR2lzRmVhdHVyZUxheWVyRmllbGRzLFxuICBmb3JtdWxhOiB7XG4gICAgLi4uR2lzRmVhdHVyZUxheWVyRmllbGRzLmZvcm11bGEsXG4gICAgcGFyYW1ldGVyczogW10gYXMgY29kYS5QYXJhbURlZnMsXG4gIH0sXG59KTtcblxucGFjay5hZGRTeW5jVGFibGUoe1xuICAuLi5HaXNGZWF0dXJlTGF5ZXJGZWF0dXJlcyxcbiAgZm9ybXVsYToge1xuICAgIC4uLkdpc0ZlYXR1cmVMYXllckZlYXR1cmVzLmZvcm11bGEsXG4gICAgcGFyYW1ldGVyczogW10gYXMgY29kYS5QYXJhbURlZnMsXG4gIH0sXG59KTtcblxuLy8gQ29sdW1uIEZvcm1hdHMgKHRvIGVuYWJsZSBVUkwgbWF0Y2hpbmcgZm9yIHRoZSBjYXJkcylcblxucGFjay5hZGRDb2x1bW5Gb3JtYXQoe1xuICBuYW1lOiBcIlBhcmNlbENhcmRcIixcbiAgZm9ybXVsYU5hbWU6IFwiUGFyY2VsQ2FyZFwiLFxuICBtYXRjaGVyczogW1xuICAgIG5ldyBSZWdFeHAoXCJodHRwczovL2dpc1xcXFwuLipcXFxcLmdvdi9hcmNnaXMvcmVzdC9zZXJ2aWNlcy8uKlBhcmNlbC4qXCIpLFxuICBdLFxufSk7XG5cbnBhY2suYWRkQ29sdW1uRm9ybWF0KHtcbiAgbmFtZTogXCJQYXJjZWxUYXhIaXN0b3J5XCIsXG4gIGZvcm11bGFOYW1lOiBcIlBhcmNlbFRheEhpc3RvcnlcIixcbiAgbWF0Y2hlcnM6IFtcbiAgICBuZXcgUmVnRXhwKFwiaHR0cHM6Ly9naXNcXFxcLi4qXFxcXC5nb3YvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvLipUYXguKlwiKSxcbiAgXSxcbn0pO1xuXG5wYWNrLmFkZENvbHVtbkZvcm1hdCh7XG4gIG5hbWU6IFwiU2FsZXNIaXN0b3J5XCIsIFxuICBmb3JtdWxhTmFtZTogXCJTYWxlc0hpc3RvcnlcIixcbiAgbWF0Y2hlcnM6IFtcbiAgICBuZXcgUmVnRXhwKFwiaHR0cHM6Ly9naXNcXFxcLi4qXFxcXC5nb3YvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvLipTYWxlcy4qXCIpLFxuICBdLFxufSk7XG4gICIsICJpbXBvcnQgKiBhcyBjb2RhIGZyb20gJ0Bjb2RhaHEvcGFja3Mtc2RrJztcbmltcG9ydCB7XG4gIGJ1aWxkUXVlcnlQYXJhbXMsXG4gIGhhbmRsZUFyY0dJU0Vycm9yLFxuICB2YWxpZGF0ZUFyY0dJU1VybCxcbn0gZnJvbSAnLi4vaGVscGVycyc7XG5cbi8vIEhlbHBlciBmdW5jdGlvbiB0byBmb3JtYXQgY3VycmVuY3kgdmFsdWVzXG5mdW5jdGlvbiBmb3JtYXRDdXJyZW5jeSh2YWx1ZTogbnVtYmVyKTogc3RyaW5nIHtcbiAgcmV0dXJuIG5ldyBJbnRsLk51bWJlckZvcm1hdCgnZW4tVVMnLCB7XG4gICAgc3R5bGU6ICdjdXJyZW5jeScsXG4gICAgY3VycmVuY3k6ICdVU0QnLFxuICB9KS5mb3JtYXQodmFsdWUpO1xufVxuXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gZm9ybWF0IGRhdGVzXG5mdW5jdGlvbiBmb3JtYXREYXRlKGRhdGU6IHN0cmluZyB8IG51bWJlcik6IHN0cmluZyB7XG4gIHJldHVybiBuZXcgRGF0ZShkYXRlKS50b0lTT1N0cmluZygpO1xufVxuXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gZ2V0IGF2YWlsYWJsZSBwcm92aWRlcnNcbmFzeW5jIGZ1bmN0aW9uIGdldFByb3ZpZGVycyhcbiAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0LFxuICBzZWFyY2g/OiBzdHJpbmdcbik6IFByb21pc2U8QXJyYXk8eyBuYW1lOiBzdHJpbmc7IHVybDogc3RyaW5nIH0+PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2U6IGFueSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gICAgICBtZXRob2Q6ICdHRVQnLFxuICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuYXJjZ2lzLmNvbS9zaGFyaW5nL3Jlc3QvcG9ydGFscy9zZWxmJyxcbiAgICAgIGNhY2hlVHRsU2VjczogMzAwLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgb3JnSWQgPSByZXNwb25zZS5ib2R5LmlkO1xuICAgIGNvbnN0IHByb3ZpZGVycyA9IHJlc3BvbnNlLmJvZHkuc2VydmljZXNcbiAgICAgIC5maWx0ZXIoKHNlcnZpY2U6IHsgdHlwZTogc3RyaW5nIH0pID0+IHNlcnZpY2UudHlwZSA9PT0gJ0ZlYXR1cmVTZXJ2ZXInKVxuICAgICAgLm1hcCgoc2VydmljZTogeyBuYW1lOiBzdHJpbmc7IHVybDogc3RyaW5nIH0pID0+ICh7XG4gICAgICAgIG5hbWU6IHNlcnZpY2UubmFtZSxcbiAgICAgICAgdXJsOiBzZXJ2aWNlLnVybCxcbiAgICAgIH0pKTtcblxuICAgIGlmIChzZWFyY2gpIHtcbiAgICAgIHJldHVybiBwcm92aWRlcnMuZmlsdGVyKChwcm92aWRlcjogeyBuYW1lOiBzdHJpbmcgfSkgPT5cbiAgICAgICAgcHJvdmlkZXIubmFtZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKHNlYXJjaC50b0xvd2VyQ2FzZSgpKVxuICAgICAgKTtcbiAgICB9XG5cbiAgICByZXR1cm4gcHJvdmlkZXJzO1xuICB9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm9yIGZldGNoaW5nIHByb3ZpZGVyczonLCBlcnJvcik7XG4gICAgcmV0dXJuIFtdO1xuICB9XG59XG5cbi8vIFNjaGVtYSBmb3IgdGhlIFBhcmNlbENhcmRcbmNvbnN0IFBhcmNlbENhcmRTY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgcGFyY2VsSWQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIHVuaXF1ZSBpZGVudGlmaWVyIGZvciB0aGUgcGFyY2VsJyxcbiAgICB9LFxuICAgIGFwbjoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIEFzc2Vzc29yJ3MgUGFyY2VsIE51bWJlclwiLFxuICAgIH0sXG4gICAgYWRkcmVzczoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgc3RyZWV0IGFkZHJlc3Mgb2YgdGhlIHBhcmNlbCcsXG4gICAgfSxcbiAgICBvd25lcjoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgbmFtZSBvZiB0aGUgcGFyY2VsIG93bmVyJyxcbiAgICB9LFxuICAgIGxhbmRWYWx1ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgYXNzZXNzZWQgdmFsdWUgb2YgdGhlIGxhbmQnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIGltcHJvdmVtZW50VmFsdWU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc2Vzc2VkIHZhbHVlIG9mIHRoZSBpbXByb3ZlbWVudHMgb24gdGhlIGxhbmQnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIHRvdGFsVmFsdWU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIHRvdGFsIGFzc2Vzc2VkIHZhbHVlIG9mIHRoZSBwYXJjZWwnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIGxhbmRVc2U6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGxhbmQgdXNlIGRlc2lnbmF0aW9uIG9mIHRoZSBwYXJjZWwnLFxuICAgIH0sXG4gICAgem9uaW5nOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSB6b25pbmcgZGVzaWduYXRpb24gb2YgdGhlIHBhcmNlbCcsXG4gICAgfSxcbiAgICBhY3Jlczoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgc2l6ZSBvZiB0aGUgcGFyY2VsIGluIGFjcmVzJyxcbiAgICB9LFxuICAgIGxhc3RTYWxlRGF0ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgZGF0ZSBvZiB0aGUgbGFzdCBzYWxlIG9mIHRoZSBwYXJjZWwnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIH0sXG4gICAgbGFzdFNhbGVQcmljZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgcHJpY2Ugb2YgdGhlIGxhc3Qgc2FsZSBvZiB0aGUgcGFyY2VsJyxcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgfSxcbiAgICB0YXhJbmZvOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RheCBpbmZvcm1hdGlvbiBmb3IgdGhlIHBhcmNlbCcsXG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIHllYXI6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgdGF4IHllYXInLFxuICAgICAgICB9LFxuICAgICAgICBhbW91bnQ6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgdGF4IGFtb3VudCcsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICBidWlsZGluZ0luZm86IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQnVpbGRpbmcgaW5mb3JtYXRpb24gZm9yIHRoZSBwYXJjZWwnLFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICB5ZWFyQnVpbHQ6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgeWVhciB0aGUgYnVpbGRpbmcgd2FzIGJ1aWx0JyxcbiAgICAgICAgfSxcbiAgICAgICAgc3F1YXJlRmVldDoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBzcXVhcmUgZm9vdGFnZSBvZiB0aGUgYnVpbGRpbmcnLFxuICAgICAgICB9LFxuICAgICAgICBiZWRyb29tczoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBudW1iZXIgb2YgYmVkcm9vbXMgaW4gdGhlIGJ1aWxkaW5nJyxcbiAgICAgICAgfSxcbiAgICAgICAgYmF0aHJvb21zOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIG51bWJlciBvZiBiYXRocm9vbXMgaW4gdGhlIGJ1aWxkaW5nJyxcbiAgICAgICAgfSxcbiAgICAgICAgc3Rvcmllczoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBudW1iZXIgb2Ygc3RvcmllcyBpbiB0aGUgYnVpbGRpbmcnLFxuICAgICAgICB9LFxuICAgICAgICBjb25kaXRpb246IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgY29uZGl0aW9uIG9mIHRoZSBidWlsZGluZycsXG4gICAgICAgIH0sXG4gICAgICAgIGltcHJvdmVtZW50czoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgIGl0ZW1zOiB7XG4gICAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgfSxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ0EgbGlzdCBvZiBpbXByb3ZlbWVudHMgbWFkZSB0byB0aGUgYnVpbGRpbmcnLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICAgIGdlb21ldHJ5OiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBnZW9tZXRyeSBvZiB0aGUgcGFyY2VsJyxcbiAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgdHlwZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSB0eXBlIG9mIGdlb21ldHJ5IChlLmcuLCBQb2x5Z29uKScsXG4gICAgICAgIH0sXG4gICAgICAgIGNvb3JkaW5hdGVzOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgICAgIGl0ZW1zOiB7XG4gICAgICAgICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGNvb3JkaW5hdGVzIG9mIHRoZSBnZW9tZXRyeScsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0sXG4gICAgbWV0YWRhdGE6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgIGRlc2NyaXB0aW9uOiAnTWV0YWRhdGEgYWJvdXQgdGhlIHBhcmNlbCBkYXRhJyxcbiAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgbGFzdFVwZGF0ZWQ6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgZGF0ZSB0aGUgcGFyY2VsIGRhdGEgd2FzIGxhc3QgdXBkYXRlZCcsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICAgICAgfSxcbiAgICAgICAgZGF0YVNvdXJjZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBzb3VyY2Ugb2YgdGhlIHBhcmNlbCBkYXRhJyxcbiAgICAgICAgfSxcbiAgICAgICAgYWNjdXJhY3k6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgYWNjdXJhY3kgb2YgdGhlIHBhcmNlbCBkYXRhJyxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcbiAgZGlzcGxheVByb3BlcnR5OiAnYWRkcmVzcycsXG4gIGlkUHJvcGVydHk6ICdwYXJjZWxJZCcsXG4gIGZlYXR1cmVkUHJvcGVydGllczogW1xuICAgICdhcG4nLFxuICAgICdvd25lcicsXG4gICAgJ2xhbmRWYWx1ZScsXG4gICAgJ2ltcHJvdmVtZW50VmFsdWUnLFxuICAgICd0b3RhbFZhbHVlJyxcbiAgXSxcbn0pO1xuXG4vLyBEZWZpbmUgdGhlIFBhcmNlbENhcmQgZm9ybXVsYVxuZXhwb3J0IGNvbnN0IFBhcmNlbENhcmQgPSB7XG4gIG5hbWU6ICdQYXJjZWxDYXJkJyxcbiAgZGVzY3JpcHRpb246ICdHZXQgY29tcHJlaGVuc2l2ZSBpbmZvcm1hdGlvbiBhYm91dCBhIHBhcmNlbCcsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6ICdwYXJjZWxJZCcsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSB1bmlxdWUgaWRlbnRpZmllciBmb3IgdGhlIHBhcmNlbCcsXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiAncHJvdmlkZXInLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgR0lTIHNlcnZpY2UgcHJvdmlkZXIgVVJMJyxcbiAgICAgIGF1dG9jb21wbGV0ZTogYXN5bmMgZnVuY3Rpb24gKGNvbnRleHQsIHNlYXJjaCkge1xuICAgICAgICBjb25zdCBwcm92aWRlcnMgPSBhd2FpdCBnZXRQcm92aWRlcnMoY29udGV4dCwgc2VhcmNoKTtcbiAgICAgICAgcmV0dXJuIGNvZGEuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIHByb3ZpZGVycywgJ25hbWUnLCAndXJsJyk7XG4gICAgICB9LFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuQm9vbGVhbixcbiAgICAgIG5hbWU6ICdpbmNsdWRlR2VvbWV0cnknLFxuICAgICAgZGVzY3JpcHRpb246ICdXaGV0aGVyIHRvIGluY2x1ZGUgZ2VvbWV0cnkgaW5mb3JtYXRpb24nLFxuICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgc2NoZW1hOiBQYXJjZWxDYXJkU2NoZW1hLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoXG4gICAgW3BhcmNlbElkLCBwcm92aWRlciwgaW5jbHVkZUdlb21ldHJ5XTogW3N0cmluZywgc3RyaW5nLCBib29sZWFuXSxcbiAgICBjb250ZXh0OiBjb2RhLkV4ZWN1dGlvbkNvbnRleHRcbiAgKSB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFZhbGlkYXRlIHRoZSBwcm92aWRlciBVUkxcbiAgICAgIGNvbnN0IHZhbGlkYXRlZFVybCA9IHZhbGlkYXRlQXJjR0lTVXJsKHByb3ZpZGVyKTtcblxuICAgICAgLy8gQnVpbGQgdGhlIHF1ZXJ5IHBhcmFtZXRlcnNcbiAgICAgIGNvbnN0IHF1ZXJ5UGFyYW1zID0gYnVpbGRRdWVyeVBhcmFtcyh7XG4gICAgICAgIHdoZXJlOiBgUGFyY2VsSUQgPSAnJHtwYXJjZWxJZH0nYCxcbiAgICAgICAgb3V0RmllbGRzOiAnKicsXG4gICAgICAgIHJldHVybkdlb21ldHJ5OiBpbmNsdWRlR2VvbWV0cnksXG4gICAgICAgIGY6ICdqc29uJyxcbiAgICAgIH0pO1xuXG4gICAgICAvLyBGZXRjaCB0aGUgcGFyY2VsIGRhdGFcbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAgICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgICAgdXJsOiBjb2RhLndpdGhRdWVyeVBhcmFtcyhgJHt2YWxpZGF0ZWRVcmx9L3F1ZXJ5YCwgcXVlcnlQYXJhbXMpLFxuICAgICAgfSk7XG5cbiAgICAgIC8vIENoZWNrIGlmIGFueSBmZWF0dXJlcyB3ZXJlIGZvdW5kXG4gICAgICBpZiAoIXJlc3BvbnNlLmJvZHkuZmVhdHVyZXMgfHwgcmVzcG9uc2UuYm9keS5mZWF0dXJlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcbiAgICAgICAgICBgTm8gcGFyY2VsIGZvdW5kIHdpdGggUGFyY2VsSUQ6ICR7cGFyY2VsSWR9YFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICAvLyBFeHRyYWN0IHRoZSBmaXJzdCBmZWF0dXJlIChwYXJjZWwpXG4gICAgICBjb25zdCBmZWF0dXJlOiBhbnkgPSByZXNwb25zZS5ib2R5LmZlYXR1cmVzWzBdO1xuICAgICAgY29uc3QgYXR0cnM6IGFueSA9IGZlYXR1cmUuYXR0cmlidXRlcztcblxuICAgICAgLy8gTWFwIHRoZSBmZWF0dXJlIGF0dHJpYnV0ZXMgdG8gdGhlIFBhcmNlbFNjaGVtYVxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgcGFyY2VsSWQ6IGF0dHJzLlBhcmNlbElEIHx8ICcnLFxuICAgICAgICBhcG46IGF0dHJzLkFQTiB8fCAnJyxcbiAgICAgICAgYWRkcmVzczogYXR0cnMuQWRkcmVzcyB8fCAnJyxcbiAgICAgICAgb3duZXI6IGF0dHJzLk93bmVyIHx8IGF0dHJzLk93bmVyTmFtZSB8fCAnJyxcbiAgICAgICAgbGFuZFVzZTogYXR0cnMuTGFuZFVzZSB8fCBhdHRycy5Vc2VDb2RlIHx8ICcnLFxuICAgICAgICB6b25pbmc6IGF0dHJzLlpvbmluZyB8fCBhdHRycy5ab25lQ29kZSB8fCAnJyxcbiAgICAgICAgYWNyZXM6IGF0dHJzLkFjcmVzIHx8IGF0dHJzLkxvdFNpemUgfHwgMCxcbiAgICAgICAgbGFuZFZhbHVlOiBhdHRycy5MYW5kVmFsdWUgfHwgMCxcbiAgICAgICAgaW1wcm92ZW1lbnRWYWx1ZTogYXR0cnMuSW1wcm92ZW1lbnRWYWx1ZSB8fCAwLFxuICAgICAgICB0b3RhbFZhbHVlOiBhdHRycy5Ub3RhbFZhbHVlIHx8IDAsXG4gICAgICAgIGxhc3RTYWxlRGF0ZTogYXR0cnMuU2FsZURhdGUgfHwgJycsXG4gICAgICAgIGxhc3RTYWxlUHJpY2U6IGF0dHJzLlNhbGVQcmljZSB8fCAwLFxuICAgICAgICB0YXhJbmZvOiB7XG4gICAgICAgICAgeWVhcjogYXR0cnMuVGF4WWVhciB8fCAwLFxuICAgICAgICAgIGFtb3VudDogYXR0cnMuVGF4QW1vdW50IHx8IDAsXG4gICAgICAgIH0sXG4gICAgICAgIGJ1aWxkaW5nSW5mbzoge1xuICAgICAgICAgIHllYXJCdWlsdDogYXR0cnMuWWVhckJ1aWx0IHx8IDAsXG4gICAgICAgICAgc3F1YXJlRmVldDogYXR0cnMuU3F1YXJlRmVldCB8fCAwLFxuICAgICAgICAgIGJlZHJvb21zOiBhdHRycy5CZWRyb29tcyB8fCAwLFxuICAgICAgICAgIGJhdGhyb29tczogYXR0cnMuQmF0aHJvb21zIHx8IDAsXG4gICAgICAgICAgc3RvcmllczogYXR0cnMuU3RvcmllcyB8fCAwLFxuICAgICAgICAgIGNvbmRpdGlvbjogYXR0cnMuQ29uZGl0aW9uIHx8ICcnLFxuICAgICAgICAgIGltcHJvdmVtZW50czogW10sXG4gICAgICAgIH0sXG4gICAgICAgIG1ldGFkYXRhOiB7XG4gICAgICAgICAgbGFzdFVwZGF0ZWQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICAgICAgICBkYXRhU291cmNlOiBwcm92aWRlci5zcGxpdCgnLycpLnNsaWNlKC0yLCAtMSlbMF0gfHwgJycsXG4gICAgICAgICAgYWNjdXJhY3k6ICcnLFxuICAgICAgICB9LFxuICAgICAgICBnZW9tZXRyeTogaW5jbHVkZUdlb21ldHJ5XG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIHR5cGU6IGZlYXR1cmUuZ2VvbWV0cnkudHlwZSB8fCAnUG9seWdvbicsXG4gICAgICAgICAgICAgIGNvb3JkaW5hdGVzOiBmZWF0dXJlLmdlb21ldHJ5LmNvb3JkaW5hdGVzIHx8IFtdLFxuICAgICAgICAgICAgfVxuICAgICAgICAgIDogbnVsbCxcbiAgICAgIH0gYXMgYW55O1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICByZXR1cm4gaGFuZGxlQXJjR0lTRXJyb3IoZXJyb3IpO1xuICAgIH1cbiAgfSxcbn07XG4iLCAiaW1wb3J0ICogYXMgY29kYSBmcm9tICdAY29kYWhxL3BhY2tzLXNkayc7XG5cbmV4cG9ydCBmdW5jdGlvbiBtYWtlQXJyYXlTY2hlbWEoXG4gIGl0ZW1zOiBjb2RhLlNjaGVtYSxcbiAgb3B0aW9uczogUGFydGlhbDxjb2RhLkFycmF5U2NoZW1hPiA9IHt9XG4pOiBjb2RhLkFycmF5U2NoZW1hIHtcbiAgcmV0dXJuIHtcbiAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAgICBpdGVtcyxcbiAgICAuLi5vcHRpb25zLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWFrZVN0cmluZ1NjaGVtYShcbiAgb3B0aW9uczogUGFydGlhbDxjb2RhLlN0cmluZ1NjaGVtYT4gPSB7fVxuKTogY29kYS5TdHJpbmdTY2hlbWEge1xuICByZXR1cm4ge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAuLi5vcHRpb25zLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWFrZU51bWJlclNjaGVtYShcbiAgb3B0aW9uczogUGFydGlhbDxjb2RhLk51bWJlclNjaGVtYT4gPSB7fVxuKTogY29kYS5OdW1iZXJTY2hlbWEge1xuICByZXR1cm4ge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICBjb2RhVHlwZTogdW5kZWZpbmVkLFxuICAgIC4uLm9wdGlvbnMsXG4gIH0gYXMgY29kYS5OdW1iZXJTY2hlbWE7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYWtlQm9vbGVhblNjaGVtYShcbiAgb3B0aW9uczogUGFydGlhbDxjb2RhLkJvb2xlYW5TY2hlbWE+ID0ge31cbik6IGNvZGEuQm9vbGVhblNjaGVtYSB7XG4gIHJldHVybiB7XG4gICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQm9vbGVhbixcbiAgICAuLi5vcHRpb25zLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWFrZU9iamVjdFNjaGVtYShcbiAgb3B0aW9uczogUGFydGlhbDxjb2RhLk9iamVjdFNjaGVtYTxhbnksIGFueT4+ICYge1xuICAgIHByb3BlcnRpZXM6IGNvZGEuT2JqZWN0U2NoZW1hUHJvcGVydGllczxhbnk+O1xuICB9XG4pOiBjb2RhLk9iamVjdFNjaGVtYTxhbnksIGFueT4ge1xuICByZXR1cm4ge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAuLi5vcHRpb25zLFxuICB9O1xufVxuXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gZm9ybWF0IGRhdGVzIGNvbnNpc3RlbnRseVxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdERhdGUoZGF0ZTogRGF0ZSB8IHN0cmluZyB8IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IGQgPSBuZXcgRGF0ZShkYXRlKTtcbiAgcmV0dXJuIGQudG9JU09TdHJpbmcoKTtcbn1cblxuLy8gSGVscGVyIGZ1bmN0aW9uIHRvIGhhbmRsZSBBcmNHSVMgZXJyb3JzXG5leHBvcnQgZnVuY3Rpb24gaGFuZGxlQXJjR0lTRXJyb3IoZXJyb3I6IGFueSk6IG5ldmVyIHtcbiAgaWYgKGVycm9yLnJlc3BvbnNlPy5ib2R5Py5lcnJvcikge1xuICAgIGNvbnN0IGFyY2dpc0Vycm9yID0gZXJyb3IucmVzcG9uc2UuYm9keS5lcnJvcjtcbiAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFxuICAgICAgYEFyY0dJUyBFcnJvciAke2FyY2dpc0Vycm9yLmNvZGV9OiAke2FyY2dpc0Vycm9yLm1lc3NhZ2V9YFxuICAgICk7XG4gIH1cbiAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihgRXJyb3I6ICR7ZXJyb3IubWVzc2FnZX1gKTtcbn1cblxuLy8gSGVscGVyIGZ1bmN0aW9uIHRvIGJ1aWxkIEFyY0dJUyBxdWVyeSBwYXJhbWV0ZXJzXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRRdWVyeVBhcmFtcyhcbiAgcGFyYW1zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4pOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+IHtcbiAgY29uc3QgcXVlcnlQYXJhbXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgZjogJ2pzb24nLFxuICB9O1xuXG4gIGZvciAoY29uc3QgW2tleSwgdmFsdWVdIG9mIE9iamVjdC5lbnRyaWVzKHBhcmFtcykpIHtcbiAgICBpZiAodmFsdWUgIT0gbnVsbCkge1xuICAgICAgaWYgKEFycmF5LmlzQXJyYXkodmFsdWUpKSB7XG4gICAgICAgIHF1ZXJ5UGFyYW1zW2tleV0gPSB2YWx1ZS5qb2luKCcsJyk7XG4gICAgICB9IGVsc2UgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgcXVlcnlQYXJhbXNba2V5XSA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHF1ZXJ5UGFyYW1zW2tleV0gPSBTdHJpbmcodmFsdWUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBxdWVyeVBhcmFtcztcbn1cblxuLy8gSGVscGVyIGZ1bmN0aW9uIHRvIHZhbGlkYXRlIFVSTHNcbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZUFyY0dJU1VybCh1cmw6IHN0cmluZyk6IHN0cmluZyB7XG4gIHRyeSB7XG4gICAgY29uc3QgcGFyc2VkID0gbmV3IFVSTCh1cmwpO1xuICAgIGlmICghcGFyc2VkLmhvc3RuYW1lLmluY2x1ZGVzKCdhcmNnaXMuY29tJykpIHtcbiAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoJ1VSTCBtdXN0IGJlIGZyb20gYXJjZ2lzLmNvbSBkb21haW4nKTtcbiAgICB9XG4gICAgcmV0dXJuIHVybDtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKCdJbnZhbGlkIFVSTCBmb3JtYXQnKTtcbiAgfVxufVxuXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gaGFuZGxlIHBhZ2luYXRpb25cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBmZXRjaEFsbFBhZ2VzKFxuICBjb250ZXh0OiBjb2RhLkV4ZWN1dGlvbkNvbnRleHQsXG4gIHVybDogc3RyaW5nLFxuICBwYXJhbXM6IFJlY29yZDxzdHJpbmcsIGFueT4gPSB7fSxcbiAgbWF4UmVzdWx0czogbnVtYmVyID0gMTAwMFxuKTogUHJvbWlzZTxhbnlbXT4ge1xuICBjb25zdCByZXN1bHRzOiBhbnlbXSA9IFtdO1xuICBsZXQgcmVzdWx0T2Zmc2V0ID0gMDtcbiAgY29uc3QgcmVzdWx0UmVjb3JkQ291bnQgPSBNYXRoLm1pbigxMDAsIG1heFJlc3VsdHMpO1xuXG4gIHdoaWxlICh0cnVlKSB7XG4gICAgY29uc3QgcXVlcnlQYXJhbXMgPSBidWlsZFF1ZXJ5UGFyYW1zKHtcbiAgICAgIC4uLnBhcmFtcyxcbiAgICAgIHJlc3VsdE9mZnNldCxcbiAgICAgIHJlc3VsdFJlY29yZENvdW50LFxuICAgIH0pO1xuXG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXModXJsLCBxdWVyeVBhcmFtcyksXG4gICAgfSk7XG5cbiAgICBjb25zdCBmZWF0dXJlcyA9IHJlc3BvbnNlLmJvZHkuZmVhdHVyZXMgfHwgW107XG4gICAgcmVzdWx0cy5wdXNoKC4uLmZlYXR1cmVzKTtcblxuICAgIGlmIChmZWF0dXJlcy5sZW5ndGggPCByZXN1bHRSZWNvcmRDb3VudCB8fCByZXN1bHRzLmxlbmd0aCA+PSBtYXhSZXN1bHRzKSB7XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICByZXN1bHRPZmZzZXQgKz0gcmVzdWx0UmVjb3JkQ291bnQ7XG4gIH1cblxuICByZXR1cm4gcmVzdWx0cy5zbGljZSgwLCBtYXhSZXN1bHRzKTtcbn1cblxuLy8gSGVscGVyIGZ1bmN0aW9uIHRvIGV4dHJhY3QgZmllbGQgbmFtZXMgZnJvbSBhIHNjaGVtYVxuZXhwb3J0IGZ1bmN0aW9uIGdldEZpZWxkTmFtZXMoc2NoZW1hOiBjb2RhLlNjaGVtYSk6IHN0cmluZ1tdIHtcbiAgaWYgKHNjaGVtYS50eXBlICE9PSBjb2RhLlZhbHVlVHlwZS5PYmplY3QgfHwgIXNjaGVtYS5wcm9wZXJ0aWVzKSB7XG4gICAgcmV0dXJuIFtdO1xuICB9XG5cbiAgcmV0dXJuIE9iamVjdC5rZXlzKHNjaGVtYS5wcm9wZXJ0aWVzKTtcbn1cblxuLy8gSGVscGVyIGZ1bmN0aW9uIHRvIHZhbGlkYXRlIGZpZWxkIG5hbWVzIGFnYWluc3QgYSBzY2hlbWFcbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZUZpZWxkcyhcbiAgZmllbGRzOiBzdHJpbmdbXSxcbiAgc2NoZW1hOiBjb2RhLlNjaGVtYVxuKTogc3RyaW5nW10ge1xuICBjb25zdCB2YWxpZEZpZWxkcyA9IGdldEZpZWxkTmFtZXMoc2NoZW1hKTtcbiAgY29uc3QgaW52YWxpZEZpZWxkcyA9IGZpZWxkcy5maWx0ZXIoKGZpZWxkKSA9PiAhdmFsaWRGaWVsZHMuaW5jbHVkZXMoZmllbGQpKTtcblxuICBpZiAoaW52YWxpZEZpZWxkcy5sZW5ndGggPiAwKSB7XG4gICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcbiAgICAgIGBJbnZhbGlkIGZpZWxkczogJHtpbnZhbGlkRmllbGRzLmpvaW4oJywgJyl9YFxuICAgICk7XG4gIH1cblxuICByZXR1cm4gZmllbGRzO1xufVxuIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG5pbXBvcnQgeyBQYXJjZWxUYXhIaXN0b3J5U2NoZW1hIH0gZnJvbSAnLi4vc2NoZW1hcy9QYXJjZWxUYXhIaXN0b3J5U2NoZW1hJztcblxuZXhwb3J0IGNvbnN0IFBhcmNlbFRheEhpc3RvcnlDYXJkID0gY29kYS5tYWtlRm9ybXVsYSh7XG4gIG5hbWU6IFwiUGFyY2VsVGF4SGlzdG9yeVwiLFxuICBkZXNjcmlwdGlvbjogXCJHZXQgZGV0YWlsZWQgdGF4IGhpc3RvcnkgZm9yIGEgcGFyY2VsXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwicGFyY2VsSWRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB1bmlxdWUgaWRlbnRpZmllciBmb3IgdGhlIHBhcmNlbFwiLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwcm92aWRlclwiLCBcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSBHSVMgc2VydmljZSBwcm92aWRlciBVUkxcIixcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwieWVhcnNcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIk51bWJlciBvZiB5ZWFycyBvZiBoaXN0b3J5IHRvIHJldHJpZXZlXCIsXG4gICAgICBvcHRpb25hbDogdHJ1ZSxcbiAgICAgIHN1Z2dlc3RlZFZhbHVlOiA1LFxuICAgIH0pLFxuICBdIGFzIGNvbnN0LFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gIHNjaGVtYTogUGFyY2VsVGF4SGlzdG9yeVNjaGVtYSxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtwYXJjZWxJZCwgcHJvdmlkZXIsIHllYXJzID0gNV0sIGNvbnRleHQpIHtcbiAgICAvLyBBZGQgYSBwbGFjZWhvbGRlciBleGVjdXRlIGZ1bmN0aW9uXG4gICAgcmV0dXJuIHtcbiAgICAgIHBhcmNlbElkOiBwYXJjZWxJZCxcbiAgICAgIHRheFllYXJzOiBbXSxcbiAgICAgIHN1bW1hcnk6IHt9LFxuICAgICAgbWV0YWRhdGE6IHt9LFxuICAgIH07XG4gIH0sXG59KTsgIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG5cbi8vIFNjaGVtYSBmb3IgdGF4IHBheW1lbnQgZGV0YWlsc1xuY29uc3QgVGF4UGF5bWVudFNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gIHByb3BlcnRpZXM6IHtcbiAgICBkYXRlOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJQYXltZW50IGRhdGVcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgfSxcbiAgICBhbW91bnQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlBheW1lbnQgYW1vdW50XCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkN1cnJlbmN5LFxuICAgIH0sXG4gICAgbWV0aG9kOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJQYXltZW50IE1ldGhvZFwiLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LFxuICAgICAgb3B0aW9uczogW1wiQ2FzaFwiLCBcIkNoZWNrXCIsIFwiQ3JlZGl0IENhcmRcIiwgXCJPbmxpbmVcIiwgXCJPdGhlclwiXSxcbiAgICB9LFxuICAgIHN0YXR1czoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246IFwiUGF5bWVudCBTdGF0dXNcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCxcbiAgICAgIG9wdGlvbnM6IFtcIlBhaWRcIiwgXCJQZW5kaW5nXCIsIFwiQ2FuY2VsbGVkXCIsIFwiUmVmdW5kZWRcIl0sXG4gICAgfSxcbiAgfSxcbiAgZGlzcGxheVByb3BlcnR5OiBcImRhdGVcIixcbn0pO1xuXG4vLyBTY2hlbWEgZm9yIHRheCB5ZWFyIGRldGFpbHNcbmNvbnN0IFRheFllYXJTY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgeWVhcjoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGF4IHllYXJcIixcbiAgICB9LFxuICAgIGFzc2Vzc2VkVmFsdWU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRvdGFsIGFzc2Vzc2VkIHZhbHVlXCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkN1cnJlbmN5LFxuICAgIH0sXG4gICAgdGF4YWJsZVZhbHVlOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUYXhhYmxlIHZhbHVlIGFmdGVyIGV4ZW1wdGlvbnNcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgfSxcbiAgICBtaWxsYWdlUmF0ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiTWlsbGFnZSByYXRlXCIsXG4gICAgfSxcbiAgICB0b3RhbFRheDoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiVG90YWwgdGF4IGFtb3VudFwiLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIHBheW1lbnRzOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgIGl0ZW1zOiBUYXhQYXltZW50U2NoZW1hLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGF4IHBheW1lbnRzIG1hZGVcIixcbiAgICB9LFxuICAgIGR1ZURhdGU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRheCBkdWUgZGF0ZVwiLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIH0sXG4gICAgc3RhdHVzOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJQYXltZW50IFN0YXR1c1wiLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LFxuICAgICAgb3B0aW9uczogW1wiUGFpZFwiLCBcIkR1ZVwiLCBcIk92ZXJkdWVcIiwgXCJEZWxpbnF1ZW50XCJdLFxuICAgIH0sXG4gICAgYmFsYW5jZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiUmVtYWluaW5nIGJhbGFuY2VcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgfSxcbiAgfSxcbiAgZGlzcGxheVByb3BlcnR5OiBcInllYXJcIixcbn0pO1xuXG5leHBvcnQgY29uc3QgUGFyY2VsVGF4SGlzdG9yeVNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gIHByb3BlcnRpZXM6IHtcbiAgICBwYXJjZWxJZDoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246IFwiUGFyY2VsIGlkZW50aWZpZXJcIixcbiAgICB9LFxuICAgIHRheFllYXJzOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgIGl0ZW1zOiBUYXhZZWFyU2NoZW1hLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGF4IGhpc3RvcnkgYnkgeWVhclwiLFxuICAgIH0sXG4gICAgc3VtbWFyeToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICB0b3RhbFBhaWQ6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246IFwiVG90YWwgYW1vdW50IHBhaWQgYWNyb3NzIGFsbCB5ZWFyc1wiLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgICAgIH0sXG4gICAgICAgIGF2ZXJhZ2VBbm51YWxUYXg6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246IFwiQXZlcmFnZSBhbm51YWwgdGF4IGFtb3VudFwiLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgICAgIH0sXG4gICAgICAgIGN1cnJlbnRCYWxhbmNlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkN1cnJlbnQgb3V0c3RhbmRpbmcgYmFsYW5jZVwiLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgICAgIH0sXG4gICAgICAgIGxhc3RQYXltZW50RGF0ZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJEYXRlIG9mIGxhc3QgcGF5bWVudFwiLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgICAgIH0sXG4gICAgICAgIGxhc3RQYXltZW50QW1vdW50OiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkFtb3VudCBvZiBsYXN0IHBheW1lbnRcIixcbiAgICAgICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkN1cnJlbmN5LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICAgIG1ldGFkYXRhOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGxhc3RVcGRhdGVkOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkxhc3QgZGF0YSB1cGRhdGUgdGltZXN0YW1wXCIsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICAgICAgfSxcbiAgICAgICAgc291cmNlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkRhdGEgc291cmNlXCIsXG4gICAgICAgIH0sXG4gICAgICAgIGRlc2NyaXB0aW9uOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkRlc2NyaXB0aW9uIG9mIHRoZSB0YXggaGlzdG9yeVwiLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuICBkaXNwbGF5UHJvcGVydHk6IFwicGFyY2VsSWRcIixcbiAgdGl0bGVQcm9wZXJ0eTogXCJwYXJjZWxJZFwiLFxuICBzdWJ0aXRsZVByb3BlcnRpZXM6IFtcInN1bW1hcnkudG90YWxQYWlkXCIsIFwic3VtbWFyeS5jdXJyZW50QmFsYW5jZVwiXSxcbiAgc25pcHBldFByb3BlcnR5OiBcIm1ldGFkYXRhLmRlc2NyaXB0aW9uXCIsXG4gIGZlYXR1cmVkUHJvcGVydGllczogW1wicGFyY2VsSWRcIiwgXCJzdW1tYXJ5LnRvdGFsUGFpZFwiLCBcInN1bW1hcnkuY3VycmVudEJhbGFuY2VcIl0sXG4gIGlkUHJvcGVydHk6IFwicGFyY2VsSWRcIixcbn0pOyAiLCAiaW1wb3J0ICogYXMgY29kYSBmcm9tIFwiQGNvZGFocS9wYWNrcy1zZGtcIjtcbmltcG9ydCB7IFNhbGVzSGlzdG9yeVNjaGVtYSB9IGZyb20gJy4uL3NjaGVtYXMvU2FsZXNIaXN0b3J5U2NoZW1hJztcblxuZXhwb3J0IGNvbnN0IFNhbGVzSGlzdG9yeUNhcmQgPSBjb2RhLm1ha2VGb3JtdWxhKHtcbiAgbmFtZTogXCJTYWxlc0hpc3RvcnlcIixcbiAgZGVzY3JpcHRpb246IFwiR2V0IGRldGFpbGVkIHNhbGVzIGhpc3RvcnkgZm9yIGEgcGFyY2VsXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwicGFyY2VsSWRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB1bmlxdWUgaWRlbnRpZmllciBmb3IgdGhlIHBhcmNlbFwiLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJwcm92aWRlclwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIEdJUyBzZXJ2aWNlIHByb3ZpZGVyIFVSTFwiLFxuICAgIH0pLFxuICBdIGFzIGNvbnN0LFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gIHNjaGVtYTogU2FsZXNIaXN0b3J5U2NoZW1hLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3BhcmNlbElkLCBwcm92aWRlcl0sIGNvbnRleHQpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGFyY2VsSWQ6IHBhcmNlbElkLFxuICAgICAgc2FsZXNIaXN0b3J5OiBbXSxcbiAgICAgIHN1bW1hcnk6IHt9LFxuICAgICAgbWV0YWRhdGE6IHt9LFxuICAgIH07XG4gIH0sXG59KTsgIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG5cbi8vIFNjaGVtYSBmb3Igc2FsZSB0cmFuc2FjdGlvbiBkZXRhaWxzXG5jb25zdCBTYWxlVHJhbnNhY3Rpb25TY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgZGF0ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246IFwiU2FsZSBkYXRlXCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgIH0sXG4gICAgcHJpY2U6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlNhbGUgcHJpY2VcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgfSxcbiAgICB0eXBlOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJUeXBlIG9mIHNhbGVcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCxcbiAgICAgIG9wdGlvbnM6IFtcIlN0YW5kYXJkXCIsIFwiRm9yZWNsb3N1cmVcIiwgXCJTaG9ydCBTYWxlXCIsIFwiVGF4IFNhbGVcIiwgXCJPdGhlclwiXSxcbiAgICB9LFxuICAgIGJ1eWVyOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJOYW1lIG9mIGJ1eWVyXCIsXG4gICAgfSxcbiAgICBzZWxsZXI6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiBcIk5hbWUgb2Ygc2VsbGVyXCIsXG4gICAgfSxcbiAgICBkZWVkVHlwZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246IFwiVHlwZSBvZiBkZWVkXCIsXG4gICAgfSxcbiAgICBkZWVkTnVtYmVyOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJEZWVkIHJlZmVyZW5jZSBudW1iZXJcIixcbiAgICB9LFxuICAgIGluc3RydW1lbnQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkxlZ2FsIGluc3RydW1lbnQgdXNlZFwiLFxuICAgIH0sXG4gICAgdmVyaWZpZWQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4sXG4gICAgICBkZXNjcmlwdGlvbjogXCJXaGV0aGVyIHRoZSBzYWxlIGlzIHZlcmlmaWVkXCIsXG4gICAgfSxcbiAgICByZW1hcmtzOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogXCJBZGRpdGlvbmFsIHJlbWFya3MgYWJvdXQgdGhlIHNhbGVcIixcbiAgICB9LFxuICB9LFxuICBkaXNwbGF5UHJvcGVydHk6IFwiZGF0ZVwiLFxuICBmZWF0dXJlZFByb3BlcnRpZXM6IFtcImRhdGVcIiwgXCJwcmljZVwiLCBcInR5cGVcIl0sXG59KTtcblxuLy8gU2NoZW1hIGZvciBtYXJrZXQgdmFsdWUgaGlzdG9yeVxuY29uc3QgTWFya2V0VmFsdWVTY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgeWVhcjoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiQXNzZXNzbWVudCB5ZWFyXCIsXG4gICAgfSxcbiAgICBtYXJrZXRWYWx1ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiTWFya2V0IHZhbHVlXCIsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkN1cnJlbmN5LFxuICAgIH0sXG4gICAgYXNzZXNzZWRWYWx1ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246IFwiQXNzZXNzZWQgdmFsdWVcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgfSxcbiAgICBjaGFuZ2VQZXJjZW50OiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJQZXJjZW50YWdlIGNoYW5nZSBmcm9tIHByZXZpb3VzIHllYXJcIixcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuUGVyY2VudCxcbiAgICB9LFxuICB9LFxuICBkaXNwbGF5UHJvcGVydHk6IFwieWVhclwiLFxufSk7XG5cbmV4cG9ydCBjb25zdCBTYWxlc0hpc3RvcnlTY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgcGFyY2VsSWQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlBhcmNlbCBpZGVudGlmaWVyXCIsXG4gICAgfSxcbiAgICBzYWxlc0hpc3Rvcnk6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgaXRlbXM6IFNhbGVUcmFuc2FjdGlvblNjaGVtYSxcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkhpc3Rvcnkgb2Ygc2FsZXMgdHJhbnNhY3Rpb25zXCIsXG4gICAgfSxcbiAgICBtYXJrZXRWYWx1ZUhpc3Rvcnk6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgaXRlbXM6IE1hcmtldFZhbHVlU2NoZW1hLFxuICAgICAgZGVzY3JpcHRpb246IFwiSGlzdG9yeSBvZiBtYXJrZXQgdmFsdWVzXCIsXG4gICAgfSxcbiAgICBzdW1tYXJ5OiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGxhc3RTYWxlRGF0ZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJEYXRlIG9mIG1vc3QgcmVjZW50IHNhbGVcIixcbiAgICAgICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgICAgICB9LFxuICAgICAgICBsYXN0U2FsZVByaWNlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIlByaWNlIG9mIG1vc3QgcmVjZW50IHNhbGVcIixcbiAgICAgICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkN1cnJlbmN5LFxuICAgICAgICB9LFxuICAgICAgICBhdmVyYWdlU2FsZVByaWNlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkF2ZXJhZ2Ugc2FsZSBwcmljZVwiLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgICAgIH0sXG4gICAgICAgIHRvdGFsVHJhbnNhY3Rpb25zOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIlRvdGFsIG51bWJlciBvZiBzYWxlcyB0cmFuc2FjdGlvbnNcIixcbiAgICAgICAgfSxcbiAgICAgICAgY3VycmVudE1hcmtldFZhbHVlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkN1cnJlbnQgbWFya2V0IHZhbHVlXCIsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICAgICAgfSxcbiAgICAgICAgdmFsdWVDaGFuZ2VMYXN0WWVhcjoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJWYWx1ZSBjaGFuZ2UgZnJvbSBwcmV2aW91cyB5ZWFyXCIsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5QZXJjZW50LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICAgIG1ldGFkYXRhOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGxhc3RVcGRhdGVkOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkxhc3QgZGF0YSB1cGRhdGUgdGltZXN0YW1wXCIsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICAgICAgfSxcbiAgICAgICAgc291cmNlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkRhdGEgc291cmNlXCIsXG4gICAgICAgIH0sXG4gICAgICAgIGRlc2NyaXB0aW9uOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkRlc2NyaXB0aW9uIG9mIHRoZSBzYWxlcyBoaXN0b3J5XCIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG4gIGRpc3BsYXlQcm9wZXJ0eTogXCJwYXJjZWxJZFwiLFxuICB0aXRsZVByb3BlcnR5OiBcInBhcmNlbElkXCIsXG4gIHN1YnRpdGxlUHJvcGVydGllczogW1wic3VtbWFyeS5sYXN0U2FsZVByaWNlXCIsIFwic3VtbWFyeS5jdXJyZW50TWFya2V0VmFsdWVcIl0sXG4gIHNuaXBwZXRQcm9wZXJ0eTogXCJtZXRhZGF0YS5kZXNjcmlwdGlvblwiLFxuICBmZWF0dXJlZFByb3BlcnRpZXM6IFtcbiAgICBcInBhcmNlbElkXCIsXG4gICAgXCJzdW1tYXJ5Lmxhc3RTYWxlUHJpY2VcIixcbiAgICBcInN1bW1hcnkuY3VycmVudE1hcmtldFZhbHVlXCIsXG4gIF0sXG4gIGlkUHJvcGVydHk6IFwicGFyY2VsSWRcIixcbn0pO1xuIiwgIi8vIHtyb290fS9zcmMvZm9ybXVsYXMvTG9va3VwUGFyY2VsLnRzXG5cbmltcG9ydCAqIGFzIGNvZGEgZnJvbSAnQGNvZGFocS9wYWNrcy1zZGsnO1xuaW1wb3J0IHtcbiAgYnVpbGRRdWVyeVBhcmFtcyxcbiAgaGFuZGxlQXJjR0lTRXJyb3IsXG4gIHZhbGlkYXRlQXJjR0lTVXJsLFxufSBmcm9tICcuLi9oZWxwZXJzJztcblxuLy8gSGVscGVyIGZ1bmN0aW9uIHRvIGdldCBhdmFpbGFibGUgcHJvdmlkZXJzXG5hc3luYyBmdW5jdGlvbiBnZXRQcm92aWRlcnMoXG4gIGNvbnRleHQ6IGNvZGEuRXhlY3V0aW9uQ29udGV4dCxcbiAgc2VhcmNoPzogc3RyaW5nXG4pOiBQcm9taXNlPEFycmF5PHsgbmFtZTogc3RyaW5nOyB1cmw6IHN0cmluZyB9Pj4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlOiBhbnkgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgIHVybDogJ2h0dHBzOi8vd3d3LmFyY2dpcy5jb20vc2hhcmluZy9yZXN0L3BvcnRhbHMvc2VsZicsXG4gICAgICBjYWNoZVR0bFNlY3M6IDMwMCxcbiAgICB9KTtcblxuICAgIGNvbnN0IG9yZ0lkID0gcmVzcG9uc2UuYm9keS5pZDtcblxuICAgIGNvbnN0IHByb3ZpZGVyc1Jlc3BvbnNlOiBhbnkgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXMoYGh0dHBzOi8vd3d3LmFyY2dpcy5jb20vc2hhcmluZy9yZXN0L3NlYXJjaGAsIHtcbiAgICAgICAgcTogYG9yZ2lkOiR7b3JnSWR9IEFORCAodHlwZTooXFxcIkZlYXR1cmUgU2VydmljZVxcXCIgT1IgXFxcIk1hcCBTZXJ2aWNlXFxcIikpYCxcbiAgICAgICAgZjogJ2pzb24nLFxuICAgICAgICBudW06IDEwMCxcbiAgICAgIH0pLFxuICAgICAgY2FjaGVUdGxTZWNzOiAzMDAsXG4gICAgfSk7XG5cbiAgICBjb25zdCBwcm92aWRlcnMgPSAocHJvdmlkZXJzUmVzcG9uc2UuYm9keS5yZXN1bHRzIHx8IFtdKS5tYXAoXG4gICAgICAoaXRlbTogYW55KSA9PiAoe1xuICAgICAgICBuYW1lOiBpdGVtLnRpdGxlLFxuICAgICAgICB1cmw6IGl0ZW0udXJsLFxuICAgICAgfSlcbiAgICApO1xuXG4gICAgaWYgKHNlYXJjaCkge1xuICAgICAgcmV0dXJuIHByb3ZpZGVycy5maWx0ZXIoKHByb3ZpZGVyOiB7IG5hbWU6IHN0cmluZyB9KSA9PlxuICAgICAgICBwcm92aWRlci5uYW1lLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoc2VhcmNoLnRvTG93ZXJDYXNlKCkpXG4gICAgICApO1xuICAgIH1cblxuICAgIHJldHVybiBwcm92aWRlcnM7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcignRXJyb3IgZmV0Y2hpbmcgcHJvdmlkZXJzOicsIGVycm9yKTtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuLy8gRGVmaW5lcyB0aGUgc3RhdGljIHNjaGVtYSBmb3IgdGhlIExvb2t1cFBhcmNlbCBmb3JtdWxhXG5jb25zdCBMb29rdXBQYXJjZWxTY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgcGFyY2VsSWQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIHVuaXF1ZSBpZGVudGlmaWVyIGZvciB0aGUgcGFyY2VsJyxcbiAgICB9LFxuICAgIGFwbjoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246IFwiVGhlIEFzc2Vzc29yJ3MgUGFyY2VsIE51bWJlclwiLFxuICAgIH0sXG4gICAgYWRkcmVzczoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgc3RyZWV0IGFkZHJlc3Mgb2YgdGhlIHBhcmNlbCcsXG4gICAgfSxcbiAgICBvd25lcjoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgbmFtZSBvZiB0aGUgcGFyY2VsIG93bmVyJyxcbiAgICB9LFxuICAgIGxhbmRWYWx1ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgYXNzZXNzZWQgdmFsdWUgb2YgdGhlIGxhbmQnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIGltcHJvdmVtZW50VmFsdWU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGFzc2Vzc2VkIHZhbHVlIG9mIHRoZSBpbXByb3ZlbWVudHMgb24gdGhlIGxhbmQnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIHRvdGFsVmFsdWU6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIHRvdGFsIGFzc2Vzc2VkIHZhbHVlIG9mIHRoZSBwYXJjZWwnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICB9LFxuICAgIGxhbmRVc2U6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGxhbmQgdXNlIGRlc2lnbmF0aW9uIG9mIHRoZSBwYXJjZWwnLFxuICAgIH0sXG4gICAgem9uaW5nOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSB6b25pbmcgZGVzaWduYXRpb24gb2YgdGhlIHBhcmNlbCcsXG4gICAgfSxcbiAgICBhY3Jlczoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgc2l6ZSBvZiB0aGUgcGFyY2VsIGluIGFjcmVzJyxcbiAgICB9LFxuICAgIGxhc3RTYWxlRGF0ZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgZGF0ZSBvZiB0aGUgbGFzdCBzYWxlIG9mIHRoZSBwYXJjZWwnLFxuICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIH0sXG4gICAgbGFzdFNhbGVQcmljZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgZGVzY3JpcHRpb246ICdUaGUgcHJpY2Ugb2YgdGhlIGxhc3Qgc2FsZSBvZiB0aGUgcGFyY2VsJyxcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgfSxcbiAgICB0YXhJbmZvOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RheCBpbmZvcm1hdGlvbiBmb3IgdGhlIHBhcmNlbCcsXG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIHllYXI6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgdGF4IHllYXInLFxuICAgICAgICB9LFxuICAgICAgICBhbW91bnQ6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgdGF4IGFtb3VudCcsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5DdXJyZW5jeSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICBidWlsZGluZ0luZm86IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQnVpbGRpbmcgaW5mb3JtYXRpb24gZm9yIHRoZSBwYXJjZWwnLFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICB5ZWFyQnVpbHQ6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgeWVhciB0aGUgYnVpbGRpbmcgd2FzIGJ1aWx0JyxcbiAgICAgICAgfSxcbiAgICAgICAgc3F1YXJlRmVldDoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBzcXVhcmUgZm9vdGFnZSBvZiB0aGUgYnVpbGRpbmcnLFxuICAgICAgICB9LFxuICAgICAgICBiZWRyb29tczoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBudW1iZXIgb2YgYmVkcm9vbXMgaW4gdGhlIGJ1aWxkaW5nJyxcbiAgICAgICAgfSxcbiAgICAgICAgYmF0aHJvb21zOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIG51bWJlciBvZiBiYXRocm9vbXMgaW4gdGhlIGJ1aWxkaW5nJyxcbiAgICAgICAgfSxcbiAgICAgICAgc3Rvcmllczoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlcixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSBudW1iZXIgb2Ygc3RvcmllcyBpbiB0aGUgYnVpbGRpbmcnLFxuICAgICAgICB9LFxuICAgICAgICBjb25kaXRpb246IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdUaGUgY29uZGl0aW9uIG9mIHRoZSBidWlsZGluZycsXG4gICAgICAgIH0sXG4gICAgICAgIGltcHJvdmVtZW50czoge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgIGl0ZW1zOiB7XG4gICAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgfSxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ0EgbGlzdCBvZiBpbXByb3ZlbWVudHMgbWFkZSB0byB0aGUgYnVpbGRpbmcnLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICAgIGdlb21ldHJ5OiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBnZW9tZXRyeSBvZiB0aGUgcGFyY2VsJyxcbiAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgdHlwZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RoZSB0eXBlIG9mIGdlb21ldHJ5IChlLmcuLCBQb2x5Z29uKScsXG4gICAgICAgIH0sXG4gICAgICAgIGNvb3JkaW5hdGVzOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgICAgIGl0ZW1zOiB7XG4gICAgICAgICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyLFxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIGNvb3JkaW5hdGVzIG9mIHRoZSBnZW9tZXRyeScsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG4gIGRpc3BsYXlQcm9wZXJ0eTogJ2FkZHJlc3MnLFxuICBpZFByb3BlcnR5OiAncGFyY2VsSWQnLFxuICBmZWF0dXJlZFByb3BlcnRpZXM6IFtcbiAgICAnYXBuJyxcbiAgICAnb3duZXInLFxuICAgICdsYW5kVmFsdWUnLFxuICAgICdpbXByb3ZlbWVudFZhbHVlJyxcbiAgICAndG90YWxWYWx1ZScsXG4gIF0sXG59KTtcblxuLy8gRGVmaW5lcyB0aGUgZm9ybXVsYSB0byBsb29rIHVwIGEgcGFyY2VsXG5leHBvcnQgY29uc3QgTG9va3VwUGFyY2VsID0ge1xuICBuYW1lOiAnTG9va3VwUGFyY2VsJyxcbiAgZGVzY3JpcHRpb246XG4gICAgJ0xvb2tzIHVwIGEgcGFyY2VsIGJ5IHZhcmlvdXMgYXR0cmlidXRlcyBhbmQgcmV0dXJucyBjb21wcmVoZW5zaXZlIHBhcmNlbCBpbmZvcm1hdGlvbicsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6ICdxdWVyeScsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBzZWFyY2ggcXVlcnkgKGUuZy4sIEFQTiwgYWRkcmVzcywgb3Igb3duZXIgbmFtZSknLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogJ3Byb3ZpZGVyJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIEdJUyBzZXJ2aWNlIHByb3ZpZGVyIFVSTCcsXG4gICAgICBhdXRvY29tcGxldGU6IGFzeW5jIGZ1bmN0aW9uIChcbiAgICAgICAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0LFxuICAgICAgICBzZWFyY2g6IHN0cmluZ1xuICAgICAgKSB7XG4gICAgICAgIGNvbnN0IHByb3ZpZGVycyA9IGF3YWl0IGdldFByb3ZpZGVycyhjb250ZXh0LCBzZWFyY2gpO1xuICAgICAgICByZXR1cm4gY29kYS5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzKHNlYXJjaCwgcHJvdmlkZXJzLCAnbmFtZScsICd1cmwnKTtcbiAgICAgIH0sXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiAnc2VhcmNoVHlwZScsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSB0eXBlIG9mIHNlYXJjaCB0byBwZXJmb3JtIChBUE4sIEFkZHJlc3MsIG9yIE93bmVyKScsXG4gICAgICBhdXRvY29tcGxldGU6IGFzeW5jIGZ1bmN0aW9uIChcbiAgICAgICAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0LFxuICAgICAgICBzZWFyY2g6IHN0cmluZ1xuICAgICAgKSB7XG4gICAgICAgIHJldHVybiBjb2RhLmF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMoXG4gICAgICAgICAgc2VhcmNoLFxuICAgICAgICAgIFsnQVBOJywgJ0FkZHJlc3MnLCAnT3duZXInXSxcbiAgICAgICAgICAnbmFtZScsXG4gICAgICAgICAgJ25hbWUnXG4gICAgICAgICk7XG4gICAgICB9LFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuQm9vbGVhbixcbiAgICAgIG5hbWU6ICdpbmNsdWRlR2VvbWV0cnknLFxuICAgICAgZGVzY3JpcHRpb246ICdXaGV0aGVyIHRvIGluY2x1ZGUgZ2VvbWV0cnkgaW5mb3JtYXRpb24nLFxuICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgc2NoZW1hOiBMb29rdXBQYXJjZWxTY2hlbWEsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChcbiAgICBbcXVlcnksIHByb3ZpZGVyLCBzZWFyY2hUeXBlLCBpbmNsdWRlR2VvbWV0cnldOiBbc3RyaW5nLCBzdHJpbmcsIHN0cmluZywgYm9vbGVhbl0sXG4gICAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0XG4gICkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWxpZGF0ZWRVcmwgPSB2YWxpZGF0ZUFyY0dJU1VybChwcm92aWRlcik7XG5cbiAgICAgIGxldCB3aGVyZUNsYXVzZTtcbiAgICAgIHN3aXRjaCAoc2VhcmNoVHlwZS50b0xvd2VyQ2FzZSgpKSB7XG4gICAgICAgIGNhc2UgJ2Fwbic6XG4gICAgICAgICAgd2hlcmVDbGF1c2UgPSBgQVBOID0gJyR7cXVlcnl9J2A7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ2FkZHJlc3MnOlxuICAgICAgICAgIHdoZXJlQ2xhdXNlID0gYEFkZHJlc3MgTElLRSAnJSR7cXVlcnl9JSdgO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdvd25lcic6XG4gICAgICAgICAgd2hlcmVDbGF1c2UgPSBgT3duZXIgTElLRSAnJSR7cXVlcnl9JSdgO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoXG4gICAgICAgICAgICAnSW52YWxpZCBzZWFyY2ggdHlwZS4gQ2hvb3NlIGZyb20gQVBOLCBBZGRyZXNzLCBvciBPd25lci4nXG4gICAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSBidWlsZFF1ZXJ5UGFyYW1zKHtcbiAgICAgICAgd2hlcmU6IHdoZXJlQ2xhdXNlLFxuICAgICAgICBvdXRGaWVsZHM6ICcqJyxcbiAgICAgICAgcmV0dXJuR2VvbWV0cnk6IGluY2x1ZGVHZW9tZXRyeSxcbiAgICAgICAgZjogJ2pzb24nLFxuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAgICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgICAgdXJsOiBjb2RhLndpdGhRdWVyeVBhcmFtcyhgJHt2YWxpZGF0ZWRVcmx9L3F1ZXJ5YCwgcXVlcnlQYXJhbXMpLFxuICAgICAgfSk7XG5cbiAgICAgIGlmICghcmVzcG9uc2UuYm9keS5mZWF0dXJlcyB8fCByZXNwb25zZS5ib2R5LmZlYXR1cmVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKFxuICAgICAgICAgIGBObyBwYXJjZWwgZm91bmQgZm9yICR7c2VhcmNoVHlwZX06ICR7cXVlcnl9YFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwYXJjZWw6IGFueSA9IHJlc3BvbnNlLmJvZHkuZmVhdHVyZXNbMF0uYXR0cmlidXRlcztcbiAgICAgIGNvbnN0IGdlb21ldHJ5OiBhbnkgPSBpbmNsdWRlR2VvbWV0cnlcbiAgICAgICAgPyByZXNwb25zZS5ib2R5LmZlYXR1cmVzWzBdLmdlb21ldHJ5XG4gICAgICAgIDogbnVsbDtcblxuICAgICAgLy8gRm9ybWF0IHRoZSByZXNwb25zZSBhY2NvcmRpbmcgdG8gUGFyY2VsU2NoZW1hXG4gICAgICByZXR1cm4ge1xuICAgICAgICBwYXJjZWxJZDogcGFyY2VsLlBhcmNlbElEIHx8ICcnLFxuICAgICAgICBhcG46IHBhcmNlbC5BUE4gfHwgJycsXG4gICAgICAgIGFkZHJlc3M6IHBhcmNlbC5BZGRyZXNzIHx8ICcnLFxuICAgICAgICBvd25lcjogcGFyY2VsLk93bmVyIHx8ICcnLFxuICAgICAgICBsYW5kVmFsdWU6IHBhcmNlbC5MYW5kVmFsdWUgfHwgMCxcbiAgICAgICAgaW1wcm92ZW1lbnRWYWx1ZTogcGFyY2VsLkltcHJvdmVtZW50VmFsdWUgfHwgMCxcbiAgICAgICAgdG90YWxWYWx1ZTogcGFyY2VsLlRvdGFsVmFsdWUgfHwgMCxcbiAgICAgICAgbGFuZFVzZTogcGFyY2VsLkxhbmRVc2UgfHwgJycsXG4gICAgICAgIHpvbmluZzogcGFyY2VsLlpvbmluZyB8fCAnJyxcbiAgICAgICAgYWNyZXM6IHBhcmNlbC5BY3JlcyB8fCAwLFxuICAgICAgICBsYXN0U2FsZURhdGU6IHBhcmNlbC5TYWxlRGF0ZSB8fCAnJyxcbiAgICAgICAgbGFzdFNhbGVQcmljZTogcGFyY2VsLlNhbGVQcmljZSB8fCAwLFxuICAgICAgICB0YXhJbmZvOiB7XG4gICAgICAgICAgeWVhcjogcGFyY2VsLlRheFllYXIgfHwgMCxcbiAgICAgICAgICBhbW91bnQ6IHBhcmNlbC5UYXhBbW91bnQgfHwgMCxcbiAgICAgICAgfSxcbiAgICAgICAgYnVpbGRpbmdJbmZvOiB7XG4gICAgICAgICAgeWVhckJ1aWx0OiBwYXJjZWwuWWVhckJ1aWx0IHx8IDAsXG4gICAgICAgICAgc3F1YXJlRmVldDogcGFyY2VsLlNxdWFyZUZlZXQgfHwgMCxcbiAgICAgICAgICBiZWRyb29tczogcGFyY2VsLkJlZHJvb21zIHx8IDAsXG4gICAgICAgICAgYmF0aHJvb21zOiBwYXJjZWwuQmF0aHJvb21zIHx8IDAsXG4gICAgICAgICAgc3RvcmllczogcGFyY2VsLlN0b3JpZXMgfHwgMCxcbiAgICAgICAgICBjb25kaXRpb246IHBhcmNlbC5Db25kaXRpb24gfHwgJycsXG4gICAgICAgICAgaW1wcm92ZW1lbnRzOiBbXSxcbiAgICAgICAgfSxcbiAgICAgICAgZ2VvbWV0cnk6IGdlb21ldHJ5XG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIHR5cGU6IGdlb21ldHJ5LnR5cGUgfHwgJ1BvbHlnb24nLFxuICAgICAgICAgICAgICBjb29yZGluYXRlczogZ2VvbWV0cnkuY29vcmRpbmF0ZXMgfHwgW10sXG4gICAgICAgICAgICB9XG4gICAgICAgICAgOiBudWxsLFxuICAgICAgfSBhcyBhbnk7IC8vIFRPRE86IFJlcGxhY2Ugd2l0aCBwcm9wZXIgdHlwZSBvbmNlIHNjaGVtYSBpcyBkZWZpbmVkXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHJldHVybiBoYW5kbGVBcmNHSVNFcnJvcihlcnJvcik7XG4gICAgfVxuICB9LFxufTtcbiIsICJpbXBvcnQgKiBhcyBjb2RhIGZyb20gJ0Bjb2RhaHEvcGFja3Mtc2RrJztcbmltcG9ydCB7XG4gIGJ1aWxkUXVlcnlQYXJhbXMsXG4gIGhhbmRsZUFyY0dJU0Vycm9yLFxuICB2YWxpZGF0ZUFyY0dJU1VybCxcbn0gZnJvbSAnLi4vaGVscGVycyc7XG5cbi8vIEhlbHBlciBmdW5jdGlvbiB0byBsb29rIHVwIGEgcGFyY2VsIGJ5IGEgc3BlY2lmaWMgZmllbGQgd2l0aCBlbmhhbmNlZCBlcnJvciBoYW5kbGluZyBhbmQgY2FjaGluZ1xuYXN5bmMgZnVuY3Rpb24gbG9va3VwUGFyY2VsQnlGaWVsZChcbiAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0LFxuICBwcm92aWRlcjogc3RyaW5nLFxuICBmaWVsZE5hbWU6IHN0cmluZyxcbiAgZmllbGRWYWx1ZTogc3RyaW5nLFxuICBvdXRGaWVsZHM6IHN0cmluZ1tdID0gWydQYXJjZWxJRCddXG4pOiBQcm9taXNlPFJlY29yZDxzdHJpbmcsIGFueT4+IHtcbiAgdHJ5IHtcbiAgICAvLyBWYWxpZGF0ZSB0aGUgcHJvdmlkZXIgVVJMXG4gICAgY29uc3QgdmFsaWRhdGVkVXJsID0gdmFsaWRhdGVBcmNHSVNVcmwocHJvdmlkZXIpO1xuXG4gICAgLy8gQnVpbGQgdGhlIHF1ZXJ5IHBhcmFtZXRlcnNcbiAgICBjb25zdCBxdWVyeVBhcmFtcyA9IGJ1aWxkUXVlcnlQYXJhbXMoe1xuICAgICAgd2hlcmU6IGAke2ZpZWxkTmFtZX0gPSAnJHtmaWVsZFZhbHVlfSdgLFxuICAgICAgb3V0RmllbGRzOiBvdXRGaWVsZHMuam9pbignLCcpLFxuICAgICAgcmV0dXJuR2VvbWV0cnk6IGZhbHNlLFxuICAgICAgcmVzdWx0UmVjb3JkQ291bnQ6IDEsXG4gICAgfSk7XG5cbiAgICAvLyBGZXRjaCB0aGUgZGF0YSB3aXRoIGNhY2hpbmcgZW5hYmxlZFxuICAgIGNvbnN0IHJlc3BvbnNlOiBhbnkgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXMoYCR7dmFsaWRhdGVkVXJsfS9xdWVyeWAsIHF1ZXJ5UGFyYW1zKSxcbiAgICAgIGNhY2hlVHRsU2VjczogMzAwLCAvLyBDYWNoZSBmb3IgNSBtaW51dGVzXG4gICAgfSk7XG5cbiAgICAvLyBDaGVjayBpZiBhbnkgZmVhdHVyZXMgd2VyZSBmb3VuZFxuICAgIGlmICghcmVzcG9uc2UuYm9keS5mZWF0dXJlcyB8fCByZXNwb25zZS5ib2R5LmZlYXR1cmVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcbiAgICAgICAgYE5vIHBhcmNlbCBmb3VuZCB3aXRoICR7ZmllbGROYW1lfSA9ICcke2ZpZWxkVmFsdWV9J2BcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gUmV0dXJuIGFsbCByZXF1ZXN0ZWQgZmllbGRzXG4gICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkuZmVhdHVyZXNbMF0uYXR0cmlidXRlcztcbiAgfSBjYXRjaCAoZXJyb3I6IHVua25vd24pIHtcbiAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBjb2RhLlVzZXJWaXNpYmxlRXJyb3IpIHtcbiAgICAgIHRocm93IGVycm9yO1xuICAgIH1cbiAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBFcnJvcikge1xuICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihgRXJyb3IgbG9va2luZyB1cCBwYXJjZWw6ICR7ZXJyb3IubWVzc2FnZX1gKTtcbiAgICB9XG4gICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcignRXJyb3IgbG9va2luZyB1cCBwYXJjZWwnKTtcbiAgfVxufVxuXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gZ2V0IGF2YWlsYWJsZSBwcm92aWRlcnNcbmFzeW5jIGZ1bmN0aW9uIGdldFByb3ZpZGVycyhcbiAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0LFxuICBzZWFyY2g/OiBzdHJpbmdcbik6IFByb21pc2U8QXJyYXk8eyBuYW1lOiBzdHJpbmc7IHVybDogc3RyaW5nIH0+PiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2U6IGFueSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gICAgICBtZXRob2Q6ICdHRVQnLFxuICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuYXJjZ2lzLmNvbS9zaGFyaW5nL3Jlc3QvcG9ydGFscy9zZWxmJyxcbiAgICAgIGNhY2hlVHRsU2VjczogMzAwLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgb3JnSWQgPSByZXNwb25zZS5ib2R5LmlkO1xuXG4gICAgY29uc3QgcHJvdmlkZXJzUmVzcG9uc2U6IGFueSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gICAgICBtZXRob2Q6ICdHRVQnLFxuICAgICAgdXJsOiBjb2RhLndpdGhRdWVyeVBhcmFtcyhgaHR0cHM6Ly93d3cuYXJjZ2lzLmNvbS9zaGFyaW5nL3Jlc3Qvc2VhcmNoYCwge1xuICAgICAgICBxOiBgb3JnaWQ6JHtvcmdJZH0gQU5EICh0eXBlOihcXFwiRmVhdHVyZSBTZXJ2aWNlXFxcIiBPUiBcXFwiTWFwIFNlcnZpY2VcXFwiKSlgLFxuICAgICAgICBmOiAnanNvbicsXG4gICAgICAgIG51bTogMTAwLFxuICAgICAgfSksXG4gICAgICBjYWNoZVR0bFNlY3M6IDMwMCxcbiAgICB9KTtcblxuICAgIGNvbnN0IHByb3ZpZGVycyA9IChwcm92aWRlcnNSZXNwb25zZS5ib2R5LnJlc3VsdHMgfHwgW10pLm1hcChcbiAgICAgIChpdGVtOiB7IHRpdGxlOiBzdHJpbmc7IHVybDogc3RyaW5nIH0pID0+ICh7XG4gICAgICAgIG5hbWU6IGl0ZW0udGl0bGUsXG4gICAgICAgIHVybDogaXRlbS51cmwsXG4gICAgICB9KVxuICAgICk7XG5cbiAgICBpZiAoc2VhcmNoKSB7XG4gICAgICByZXR1cm4gcHJvdmlkZXJzLmZpbHRlcigocHJvdmlkZXI6IHsgbmFtZTogc3RyaW5nIH0pID0+XG4gICAgICAgIHByb3ZpZGVyLm5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhzZWFyY2gudG9Mb3dlckNhc2UoKSlcbiAgICAgICk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHByb3ZpZGVycztcbiAgfSBjYXRjaCAoZXJyb3I6IHVua25vd24pIHtcbiAgICBjb25zb2xlLmVycm9yKCdFcnJvciBmZXRjaGluZyBwcm92aWRlcnM6JywgZXJyb3IpO1xuICAgIHJldHVybiBbXTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgTG9va3VwUGFyY2VsQnlBUE4gPSB7XG4gIG5hbWU6ICdMb29rdXBQYXJjZWxCeUFQTicsXG4gIGRlc2NyaXB0aW9uOiBcIkxvb2tzIHVwIGEgcGFyY2VsIGJ5IEFQTlwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiAnYXBuJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIEFQTiBvZiB0aGUgcGFyY2VsJyxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6ICdwcm92aWRlcicsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBHSVMgc2VydmljZSBwcm92aWRlciBVUkwnLFxuICAgICAgYXV0b2NvbXBsZXRlOiBhc3luYyBmdW5jdGlvbiAoXG4gICAgICAgIGNvbnRleHQ6IGNvZGEuRXhlY3V0aW9uQ29udGV4dCxcbiAgICAgICAgc2VhcmNoOiBzdHJpbmdcbiAgICAgICkge1xuICAgICAgICBjb25zdCBwcm92aWRlcnMgPSBhd2FpdCBnZXRQcm92aWRlcnMoY29udGV4dCwgc2VhcmNoKTtcbiAgICAgICAgcmV0dXJuIGNvZGEuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIHByb3ZpZGVycywgJ25hbWUnLCAndXJsJyk7XG4gICAgICB9LFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nQXJyYXksXG4gICAgICBuYW1lOiAnZmllbGRzJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQWRkaXRpb25hbCBmaWVsZHMgdG8gcmV0dXJuIChjb21tYS1zZXBhcmF0ZWQpJyxcbiAgICAgIG9wdGlvbmFsOiB0cnVlLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gIHNjaGVtYToge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICBQYXJjZWxJRDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFQTjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFkZHJlc3M6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgICBPd25lcjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIC8vIEFkZCBvdGhlciBmaWVsZHMgYXMgbmVlZGVkXG4gICAgfSxcbiAgfSxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFxuICAgIFthcG4sIHByb3ZpZGVyLCBmaWVsZHMgPSBbXV06IFtzdHJpbmcsIHN0cmluZywgc3RyaW5nW11dLFxuICAgIGNvbnRleHQ6IGNvZGEuRXhlY3V0aW9uQ29udGV4dFxuICApIHtcbiAgICBjb25zdCBkZWZhdWx0RmllbGRzID0gWydQYXJjZWxJRCcsICdBUE4nLCAnQWRkcmVzcycsICdPd25lciddO1xuICAgIGNvbnN0IGFsbEZpZWxkcyA9IFsuLi5uZXcgU2V0KFsuLi5kZWZhdWx0RmllbGRzLCAuLi5maWVsZHNdKV07XG4gICAgcmV0dXJuIGF3YWl0IGxvb2t1cFBhcmNlbEJ5RmllbGQoY29udGV4dCwgcHJvdmlkZXIsICdBUE4nLCBhcG4sIGFsbEZpZWxkcyk7XG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgTG9va3VwUGFyY2VsQnlBZGRyZXNzID0ge1xuICBuYW1lOiAnTG9va3VwUGFyY2VsQnlBZGRyZXNzJyxcbiAgZGVzY3JpcHRpb246ICdMb29rcyB1cCBhIHBhcmNlbCBieSBpdHMgc3RyZWV0IGFkZHJlc3MnLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICBuYW1lOiAnYWRkcmVzcycsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBzdHJlZXQgYWRkcmVzcyBvZiB0aGUgcGFyY2VsJyxcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6ICdwcm92aWRlcicsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBHSVMgc2VydmljZSBwcm92aWRlciBVUkwnLFxuICAgICAgYXV0b2NvbXBsZXRlOiBhc3luYyBmdW5jdGlvbiAoXG4gICAgICAgIGNvbnRleHQ6IGNvZGEuRXhlY3V0aW9uQ29udGV4dCxcbiAgICAgICAgc2VhcmNoOiBzdHJpbmdcbiAgICAgICkge1xuICAgICAgICBjb25zdCBwcm92aWRlcnMgPSBhd2FpdCBnZXRQcm92aWRlcnMoY29udGV4dCwgc2VhcmNoKTtcbiAgICAgICAgcmV0dXJuIGNvZGEuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyhzZWFyY2gsIHByb3ZpZGVycywgJ25hbWUnLCAndXJsJyk7XG4gICAgICB9LFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nQXJyYXksXG4gICAgICBuYW1lOiAnZmllbGRzJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQWRkaXRpb25hbCBmaWVsZHMgdG8gcmV0dXJuIChjb21tYS1zZXBhcmF0ZWQpJyxcbiAgICAgIG9wdGlvbmFsOiB0cnVlLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gIHNjaGVtYToge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICBQYXJjZWxJRDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFQTjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFkZHJlc3M6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgICBPd25lcjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIC8vIEFkZCBvdGhlciBmaWVsZHMgYXMgbmVlZGVkXG4gICAgfSxcbiAgfSxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFxuICAgIFthZGRyZXNzLCBwcm92aWRlciwgZmllbGRzID0gW11dOiBbc3RyaW5nLCBzdHJpbmcsIHN0cmluZ1tdXSxcbiAgICBjb250ZXh0OiBjb2RhLkV4ZWN1dGlvbkNvbnRleHRcbiAgKSB7XG4gICAgY29uc3QgZGVmYXVsdEZpZWxkcyA9IFsnUGFyY2VsSUQnLCAnQVBOJywgJ0FkZHJlc3MnLCAnT3duZXInXTtcbiAgICBjb25zdCBhbGxGaWVsZHMgPSBbLi4ubmV3IFNldChbLi4uZGVmYXVsdEZpZWxkcywgLi4uZmllbGRzXSldO1xuICAgIHJldHVybiBsb29rdXBQYXJjZWxCeUZpZWxkKFxuICAgICAgY29udGV4dCxcbiAgICAgIHByb3ZpZGVyLFxuICAgICAgJ0FkZHJlc3MnLFxuICAgICAgYWRkcmVzcyxcbiAgICAgIGFsbEZpZWxkc1xuICAgICk7XG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgTG9va3VwUGFyY2VsQnlPd25lciA9IHtcbiAgbmFtZTogJ0xvb2t1cFBhcmNlbEJ5T3duZXInLFxuICBkZXNjcmlwdGlvbjogJ0xvb2tzIHVwIHBhcmNlbHMgYnkgb3duZXIgbmFtZScsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6ICdvd25lcicsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSBuYW1lIG9mIHRoZSBwYXJjZWwgb3duZXInLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogJ3Byb3ZpZGVyJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnVGhlIEdJUyBzZXJ2aWNlIHByb3ZpZGVyIFVSTCcsXG4gICAgICBhdXRvY29tcGxldGU6IGFzeW5jIGZ1bmN0aW9uIChcbiAgICAgICAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0LFxuICAgICAgICBzZWFyY2g6IHN0cmluZ1xuICAgICAgKSB7XG4gICAgICAgIGNvbnN0IHByb3ZpZGVycyA9IGF3YWl0IGdldFByb3ZpZGVycyhjb250ZXh0LCBzZWFyY2gpO1xuICAgICAgICByZXR1cm4gY29kYS5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzKHNlYXJjaCwgcHJvdmlkZXJzLCAnbmFtZScsICd1cmwnKTtcbiAgICAgIH0sXG4gICAgfSksXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5TdHJpbmdBcnJheSxcbiAgICAgIG5hbWU6ICdmaWVsZHMnLFxuICAgICAgZGVzY3JpcHRpb246ICdBZGRpdGlvbmFsIGZpZWxkcyB0byByZXR1cm4gKGNvbW1hLXNlcGFyYXRlZCknLFxuICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICBpdGVtczoge1xuICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICBQYXJjZWxJRDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFQTjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFkZHJlc3M6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgICBPd25lcjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIExhbmRWYWx1ZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgIEltcHJvdmVtZW50VmFsdWU6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICBUb3RhbFZhbHVlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgTGFuZFVzZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIFpvbmluZzogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgIEFjcmVzOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgIH0sXG4gICAgcmVxdWlyZWQ6IFsnUGFyY2VsSUQnLCAnQVBOJywgJ0FkZHJlc3MnLCAnT3duZXInXSxcbiAgfSxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFxuICAgIFtvd25lciwgcHJvdmlkZXIsIGZpZWxkcyA9IFtdXTogW3N0cmluZywgc3RyaW5nLCBzdHJpbmdbXV0sXG4gICAgY29udGV4dDogY29kYS5FeGVjdXRpb25Db250ZXh0XG4gICkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWxpZGF0ZWRVcmwgPSB2YWxpZGF0ZUFyY0dJU1VybChwcm92aWRlcik7XG4gICAgICBjb25zdCBkZWZhdWx0RmllbGRzID0gWydQYXJjZWxJRCcsICdBUE4nLCAnQWRkcmVzcycsICdPd25lciddO1xuICAgICAgY29uc3QgYWxsRmllbGRzID0gWy4uLm5ldyBTZXQoWy4uLmRlZmF1bHRGaWVsZHMsIC4uLmZpZWxkc10pXTtcblxuICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSBidWlsZFF1ZXJ5UGFyYW1zKHtcbiAgICAgICAgd2hlcmU6IGBPd25lciBMSUtFICclJHtvd25lcn0lJ2AsXG4gICAgICAgIG91dEZpZWxkczogYWxsRmllbGRzLmpvaW4oJywnKSxcbiAgICAgICAgcmV0dXJuR2VvbWV0cnk6IGZhbHNlLFxuICAgICAgICByZXN1bHRSZWNvcmRDb3VudDogMTAwLFxuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IHJlc3BvbnNlOiBhbnkgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICBtZXRob2Q6ICdHRVQnLFxuICAgICAgICB1cmw6IGNvZGEud2l0aFF1ZXJ5UGFyYW1zKGAke3ZhbGlkYXRlZFVybH0vcXVlcnlgLCBxdWVyeVBhcmFtcyksXG4gICAgICB9KTtcblxuICAgICAgaWYgKCFyZXNwb25zZS5ib2R5LmZlYXR1cmVzIHx8IHJlc3BvbnNlLmJvZHkuZmVhdHVyZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoYE5vIHBhcmNlbHMgZm91bmQgZm9yIG93bmVyOiAke293bmVyfWApO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5mZWF0dXJlcy5tYXAoKGZlYXR1cmU6IGFueSkgPT4gZmVhdHVyZS5hdHRyaWJ1dGVzKTtcbiAgICB9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuICAgICAgaWYgKGVycm9yIGluc3RhbmNlb2YgY29kYS5Vc2VyVmlzaWJsZUVycm9yKSB7XG4gICAgICAgIHRocm93IGVycm9yO1xuICAgICAgfVxuICAgICAgaWYgKGVycm9yIGluc3RhbmNlb2YgRXJyb3IpIHtcbiAgICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihgRXJyb3IgbG9va2luZyB1cCBwYXJjZWxzOiAke2Vycm9yLm1lc3NhZ2V9YCk7XG4gICAgICB9XG4gICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKCdFcnJvciBsb29raW5nIHVwIHBhcmNlbHMnKTtcbiAgICB9XG4gIH0sXG59O1xuIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSAnQGNvZGFocS9wYWNrcy1zZGsnO1xuaW1wb3J0IHsgYnVpbGRRdWVyeVBhcmFtcywgaGFuZGxlQXJjR0lTRXJyb3IsIHZhbGlkYXRlQXJjR0lTVXJsIH0gZnJvbSAnLi4vaGVscGVycyc7XG5cbi8vIFNjaGVtYSBmb3IgZmVhdHVyZSBnZW9tZXRyeVxuY29uc3QgR2VvbWV0cnlTY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgdHlwZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICBjb29yZGluYXRlczoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICBpdGVtczoge1xuICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgICAgaXRlbXM6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICB9LFxuICAgIH0sXG4gICAgc3BhdGlhbFJlZmVyZW5jZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICB3a2lkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgICBsYXRlc3RXa2lkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxufSk7XG5cbi8vIFNjaGVtYSBmb3IgZmVhdHVyZSBhdHRhY2htZW50c1xuY29uc3QgQXR0YWNobWVudFNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gIHByb3BlcnRpZXM6IHtcbiAgICBpZDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICBuYW1lOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGNvbnRlbnRUeXBlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIHNpemU6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgdXJsOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLlVybCxcbiAgICB9LFxuICB9LFxufSk7XG5cbi8vIFNjaGVtYSBmb3IgdGhlIEdJUyBGZWF0dXJlIExheWVyIEZlYXR1cmVzIHN5bmMgdGFibGVcbmNvbnN0IEdpc0ZlYXR1cmVMYXllckZlYXR1cmVzU2NoZW1hID0gY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgcHJvcGVydGllczoge1xuICAgIG9iamVjdElkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgIGdsb2JhbElkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGF0dHJpYnV0ZXM6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgIHByb3BlcnRpZXM6IHt9LCAvLyBXaWxsIGJlIHBvcHVsYXRlZCBkeW5hbWljYWxseSBiYXNlZCBvbiBsYXllciBmaWVsZHNcbiAgICB9LFxuICAgIGdlb21ldHJ5OiBHZW9tZXRyeVNjaGVtYSxcbiAgICBhdHRhY2htZW50czoge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICBpdGVtczogQXR0YWNobWVudFNjaGVtYSxcbiAgICB9LFxuICAgIG1ldGFkYXRhOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5PYmplY3QsXG4gICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGxhc3RVcGRhdGU6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICAgICAgfSxcbiAgICAgICAgZWRpdG9yOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICBlZGl0RGF0ZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgICAgICB9LFxuICAgICAgICBjcmVhdGlvbkRhdGU6IHtcbiAgICAgICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcsXG4gICAgICAgICAgY29kYVR5cGU6IGNvZGEuVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcbiAgZGlzcGxheVByb3BlcnR5OiAnb2JqZWN0SWQnLFxuICBpZFByb3BlcnR5OiAnb2JqZWN0SWQnLFxuICBmZWF0dXJlZFByb3BlcnRpZXM6IFsnb2JqZWN0SWQnLCAnZ2xvYmFsSWQnXSxcbn0pO1xuXG5leHBvcnQgY29uc3QgR2lzRmVhdHVyZUxheWVyRmVhdHVyZXMgPSB7XG4gIG5hbWU6ICdHaXNGZWF0dXJlTGF5ZXJGZWF0dXJlcycsXG4gIGRlc2NyaXB0aW9uOiAnTGlzdHMgYWxsIGZlYXR1cmVzIGZyb20gYW4gQXJjR0lTIGZlYXR1cmUgbGF5ZXInLFxuICBpZGVudGl0eU5hbWU6ICdHaXNGZWF0dXJlTGF5ZXJGZWF0dXJlJyxcbiAgc2NoZW1hOiBHaXNGZWF0dXJlTGF5ZXJGZWF0dXJlc1NjaGVtYSxcbiAgZm9ybXVsYToge1xuICAgIG5hbWU6ICdTeW5jR2lzRmVhdHVyZUxheWVyRmVhdHVyZXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnU3luY3MgQXJjR0lTIGZlYXR1cmUgbGF5ZXIgZmVhdHVyZXMnLFxuICAgIHBhcmFtZXRlcnM6IFtdIGFzIGNvZGEuUGFyYW1EZWZzLFxuICAgIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbXSwgY29udGV4dDogY29kYS5TeW5jRXhlY3V0aW9uQ29udGV4dCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICAgIG1ldGhvZDogJ0dFVCcsXG4gICAgICAgICAgdXJsOiBjb2RhLndpdGhRdWVyeVBhcmFtcygnaHR0cHM6Ly9zZXJ2aWNlcy5hcmNnaXMuY29tL3YxL3NlcnZpY2VzJywgeyBmOiAnanNvbicgfSksXG4gICAgICAgICAgY2FjaGVUdGxTZWNzOiAzMDAsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IGxheWVySW5mbyA9IHJlc3BvbnNlLmJvZHk7XG4gICAgICAgIGlmICghbGF5ZXJJbmZvLmZpZWxkcykge1xuICAgICAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IoJ0ludmFsaWQgbGF5ZXI6IG5vIGZpZWxkcyBkZWZpbmVkLicpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUXVlcnkgZmVhdHVyZXNcbiAgICAgICAgY29uc3QgcXVlcnlQYXJhbXMgPSBidWlsZFF1ZXJ5UGFyYW1zKHtcbiAgICAgICAgICB3aGVyZTogJzE9MScsXG4gICAgICAgICAgb3V0RmllbGRzOiAnKicsXG4gICAgICAgICAgcmV0dXJuR2VvbWV0cnk6IHRydWUsXG4gICAgICAgICAgb3V0U1I6IDQzMjYsIC8vIFdHUzg0XG4gICAgICAgICAgZjogJ2pzb24nLFxuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBmZWF0dXJlc1Jlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAgICAgICAgICBtZXRob2Q6ICdHRVQnLFxuICAgICAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXMoYCR7bGF5ZXJJbmZvLnVybH0vcXVlcnlgLCBxdWVyeVBhcmFtcyksXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IGZlYXR1cmVzID0gZmVhdHVyZXNSZXNwb25zZS5ib2R5LmZlYXR1cmVzIHx8IFtdO1xuXG4gICAgICAgIC8vIFJldHVybiBmZWF0dXJlcyB3aXRob3V0IGF0dGFjaG1lbnRzXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgcmVzdWx0OiBmZWF0dXJlcy5tYXAoKGZlYXR1cmU6IGFueSkgPT4gKHtcbiAgICAgICAgICAgIG9iamVjdElkOiBmZWF0dXJlLmF0dHJpYnV0ZXMuT0JKRUNUSUQsXG4gICAgICAgICAgICBnbG9iYWxJZDogZmVhdHVyZS5hdHRyaWJ1dGVzLkdsb2JhbElELFxuICAgICAgICAgICAgYXR0cmlidXRlczogZmVhdHVyZS5hdHRyaWJ1dGVzLFxuICAgICAgICAgICAgZ2VvbWV0cnk6IGZlYXR1cmUuZ2VvbWV0cnksXG4gICAgICAgICAgICBhdHRhY2htZW50czogW10sXG4gICAgICAgICAgICBtZXRhZGF0YToge1xuICAgICAgICAgICAgICBsYXN0VXBkYXRlOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICAgICAgICAgIGVkaXRvcjogZmVhdHVyZS5hdHRyaWJ1dGVzLkVkaXRvciB8fCAnJyxcbiAgICAgICAgICAgICAgZWRpdERhdGU6IGZlYXR1cmUuYXR0cmlidXRlcy5FZGl0RGF0ZVxuICAgICAgICAgICAgICAgID8gbmV3IERhdGUoZmVhdHVyZS5hdHRyaWJ1dGVzLkVkaXREYXRlKS50b0lTT1N0cmluZygpXG4gICAgICAgICAgICAgICAgOiAnJyxcbiAgICAgICAgICAgICAgY3JlYXRpb25EYXRlOiBmZWF0dXJlLmF0dHJpYnV0ZXMuQ3JlYXRpb25EYXRlXG4gICAgICAgICAgICAgICAgPyBuZXcgRGF0ZShmZWF0dXJlLmF0dHJpYnV0ZXMuQ3JlYXRpb25EYXRlKS50b0lTT1N0cmluZygpXG4gICAgICAgICAgICAgICAgOiAnJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSkpLFxuICAgICAgICB9O1xuICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgcmV0dXJuIGhhbmRsZUFyY0dJU0Vycm9yKGVycm9yKTtcbiAgICAgIH1cbiAgICB9LFxuICB9LFxufTsgIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSAnQGNvZGFocS9wYWNrcy1zZGsnO1xuaW1wb3J0IHsgYnVpbGRRdWVyeVBhcmFtcywgaGFuZGxlQXJjR0lTRXJyb3IsIHZhbGlkYXRlQXJjR0lTVXJsIH0gZnJvbSAnLi4vaGVscGVycyc7XG5cbi8vIFNjaGVtYSBmb3IgZmllbGQgZG9tYWluIGluZm9ybWF0aW9uXG5jb25zdCBEb21haW5TY2hlbWEgPSBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICBwcm9wZXJ0aWVzOiB7XG4gICAgdHlwZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICBuYW1lOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGRlc2NyaXB0aW9uOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGNvZGVkVmFsdWVzOiB7XG4gICAgICB0eXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAgICAgIGl0ZW1zOiBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgICAgbmFtZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgICAgICBjb2RlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICB9LFxuICAgICAgfSksXG4gICAgfSxcbiAgICByYW5nZToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICBtaW46IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIG1heDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcbn0pO1xuXG4vLyBTY2hlbWEgZm9yIHRoZSBHSVMgRmVhdHVyZSBMYXllciBGaWVsZHMgc3luYyB0YWJsZVxuY29uc3QgR2lzRmVhdHVyZUxheWVyRmllbGRzU2NoZW1hID0gY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgcHJvcGVydGllczoge1xuICAgIG5hbWU6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgYWxpYXM6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgdHlwZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICBsZW5ndGg6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgbnVsbGFibGU6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuQm9vbGVhbiB9LFxuICAgIGVkaXRhYmxlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICByZXF1aXJlZDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5Cb29sZWFuIH0sXG4gICAgZGVmYXVsdFZhbHVlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGRvbWFpbjogRG9tYWluU2NoZW1hLFxuICAgIGRlc2NyaXB0aW9uOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIHByZWNpc2lvbjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICBzY2FsZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICBtZXRhZGF0YToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICBpc1N5c3RlbUZpZWxkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICAgICAgaXNTZWFyY2hhYmxlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICAgICAgaXNJbmRleGVkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICAgICAgbGFzdFVwZGF0ZToge1xuICAgICAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgICAgICBjb2RhVHlwZTogY29kYS5WYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuICBkaXNwbGF5UHJvcGVydHk6ICduYW1lJyxcbiAgaWRQcm9wZXJ0eTogJ25hbWUnLFxuICBmZWF0dXJlZFByb3BlcnRpZXM6IFsnbmFtZScsICdhbGlhcycsICd0eXBlJywgJ251bGxhYmxlJ10sXG59KTtcblxuZXhwb3J0IGNvbnN0IEdpc0ZlYXR1cmVMYXllckZpZWxkcyA9IHtcbiAgbmFtZTogJ0dpc0ZlYXR1cmVMYXllckZpZWxkcycsXG4gIGRlc2NyaXB0aW9uOiAnTGlzdHMgYWxsIGZpZWxkcyBmcm9tIGFuIEFyY0dJUyBmZWF0dXJlIGxheWVyJyxcbiAgaWRlbnRpdHlOYW1lOiAnR2lzRmVhdHVyZUxheWVyRmllbGQnLFxuICBzY2hlbWE6IEdpc0ZlYXR1cmVMYXllckZpZWxkc1NjaGVtYSxcbiAgZm9ybXVsYToge1xuICAgIG5hbWU6ICdTeW5jR2lzRmVhdHVyZUxheWVyRmllbGRzJyxcbiAgICBkZXNjcmlwdGlvbjogJ1N5bmNzIEFyY0dJUyBmZWF0dXJlIGxheWVyIGZpZWxkcycsXG4gICAgcGFyYW1ldGVyczogW10gYXMgY29kYS5QYXJhbURlZnMsXG4gICAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtdLCBjb250ZXh0OiBjb2RhLlN5bmNFeGVjdXRpb25Db250ZXh0KSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7XG4gICAgICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgICAgICB1cmw6IGNvZGEud2l0aFF1ZXJ5UGFyYW1zKCdodHRwczovL3NlcnZpY2VzLmFyY2dpcy5jb20vdjEvc2VydmljZXMnLCB7IGY6ICdqc29uJyB9KSxcbiAgICAgICAgICBjYWNoZVR0bFNlY3M6IDMwMCxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgbGF5ZXJJbmZvID0gcmVzcG9uc2UuYm9keTtcbiAgICAgICAgaWYgKCFsYXllckluZm8uZmllbGRzKSB7XG4gICAgICAgICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcignTm8gZmllbGRzIGZvdW5kIGluIHRoaXMgbGF5ZXIuJyk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHJlc3VsdDogbGF5ZXJJbmZvLmZpZWxkcy5tYXAoKGZpZWxkOiBhbnkpID0+ICh7XG4gICAgICAgICAgICBuYW1lOiBmaWVsZC5uYW1lLFxuICAgICAgICAgICAgYWxpYXM6IGZpZWxkLmFsaWFzIHx8IGZpZWxkLm5hbWUsXG4gICAgICAgICAgICB0eXBlOiBmaWVsZC50eXBlLFxuICAgICAgICAgICAgbGVuZ3RoOiBmaWVsZC5sZW5ndGgsXG4gICAgICAgICAgICBudWxsYWJsZTogZmllbGQubnVsbGFibGUsXG4gICAgICAgICAgICBlZGl0YWJsZTogZmllbGQuZWRpdGFibGUsXG4gICAgICAgICAgICByZXF1aXJlZDogIWZpZWxkLm51bGxhYmxlLFxuICAgICAgICAgICAgZGVmYXVsdFZhbHVlOiBmaWVsZC5kZWZhdWx0VmFsdWU/LnRvU3RyaW5nKCkgfHwgJycsXG4gICAgICAgICAgICBkb21haW46IGZpZWxkLmRvbWFpbiA/IHtcbiAgICAgICAgICAgICAgdHlwZTogZmllbGQuZG9tYWluLnR5cGUsXG4gICAgICAgICAgICAgIG5hbWU6IGZpZWxkLmRvbWFpbi5uYW1lIHx8ICcnLFxuICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogZmllbGQuZG9tYWluLmRlc2NyaXB0aW9uIHx8ICcnLFxuICAgICAgICAgICAgICBjb2RlZFZhbHVlczogZmllbGQuZG9tYWluLmNvZGVkVmFsdWVzIHx8IFtdLFxuICAgICAgICAgICAgICByYW5nZTogZmllbGQuZG9tYWluLnJhbmdlIHx8IHsgbWluOiAwLCBtYXg6IDAgfSxcbiAgICAgICAgICAgIH0gOiB1bmRlZmluZWQsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogZmllbGQuZGVzY3JpcHRpb24gfHwgJycsXG4gICAgICAgICAgICBwcmVjaXNpb246IGZpZWxkLnByZWNpc2lvbixcbiAgICAgICAgICAgIHNjYWxlOiBmaWVsZC5zY2FsZSxcbiAgICAgICAgICAgIG1ldGFkYXRhOiB7XG4gICAgICAgICAgICAgIGlzU3lzdGVtRmllbGQ6IGZpZWxkLm5hbWUuc3RhcnRzV2l0aCgnT0JKRUNUSUQnKSB8fCBmaWVsZC5uYW1lID09PSAnU0hBUEUnLFxuICAgICAgICAgICAgICBpc1NlYXJjaGFibGU6IGZpZWxkLnR5cGUgPT09ICdlc3JpRmllbGRUeXBlU3RyaW5nJyxcbiAgICAgICAgICAgICAgaXNJbmRleGVkOiBmaWVsZC5uYW1lID09PSAnT0JKRUNUSUQnIHx8IGZpZWxkLm5hbWUgPT09ICdTSEFQRScsXG4gICAgICAgICAgICAgIGxhc3RVcGRhdGU6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSkpLFxuICAgICAgICB9O1xuICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgcmV0dXJuIGhhbmRsZUFyY0dJU0Vycm9yKGVycm9yKTtcbiAgICAgIH1cbiAgICB9LFxuICB9LFxufTsgIiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSAnQGNvZGFocS9wYWNrcy1zZGsnO1xuaW1wb3J0IHsgaGFuZGxlQXJjR0lTRXJyb3IsIHZhbGlkYXRlQXJjR0lTVXJsIH0gZnJvbSAnLi4vaGVscGVycyc7XG5cbi8vIFNjaGVtYSBmb3IgdGhlIEdJUyBGZWF0dXJlIExheWVycyBzeW5jIHRhYmxlXG5jb25zdCBHaXNGZWF0dXJlTGF5ZXJzU2NoZW1hID0gY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgcHJvcGVydGllczoge1xuICAgIGlkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgIG5hbWU6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgdHlwZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICB1cmw6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuVXJsLFxuICAgIH0sXG4gICAgZ2VvbWV0cnlUeXBlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGRlc2NyaXB0aW9uOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGRpc3BsYXlGaWVsZDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICB0eXBlSWRGaWVsZDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICBjYXBhYmlsaXRpZXM6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgbWF4UmVjb3JkQ291bnQ6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgc3VwcG9ydGVkUXVlcnlGb3JtYXRzOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgIGhhc0F0dGFjaG1lbnRzOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICBoYXNaOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICBoYXNNOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLkJvb2xlYW4gfSxcbiAgICBleHRlbnQ6IHtcbiAgICAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgeG1pbjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgeW1pbjogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgeG1heDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgeW1heDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICBtZXRhZGF0YToge1xuICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICAgICAgcHJvcGVydGllczoge1xuICAgICAgICBsYXN0VXBkYXRlOiB7XG4gICAgICAgICAgdHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICAgICAgICAgIGNvZGFUeXBlOiBjb2RhLlZhbHVlSGludFR5cGUuRGF0ZVRpbWUsXG4gICAgICAgIH0sXG4gICAgICAgIHRvdGFsRmVhdHVyZXM6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIHN0YXR1czogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcbiAgZGlzcGxheVByb3BlcnR5OiAnbmFtZScsXG4gIGlkUHJvcGVydHk6ICdpZCcsXG4gIGZlYXR1cmVkUHJvcGVydGllczogWyduYW1lJywgJ3R5cGUnLCAnZ2VvbWV0cnlUeXBlJywgJ2NhcGFiaWxpdGllcyddLFxufSk7XG5cbmV4cG9ydCBjb25zdCBHaXNGZWF0dXJlTGF5ZXJzID0ge1xuICBuYW1lOiAnR2lzRmVhdHVyZUxheWVycycsXG4gIGRlc2NyaXB0aW9uOiAnTGlzdHMgYWxsIGZlYXR1cmUgbGF5ZXJzIGZyb20gYW4gQXJjR0lTIFJFU1Qgc2VydmljZScsXG4gIGlkZW50aXR5TmFtZTogJ0dpc0ZlYXR1cmVMYXllcicsXG4gIHNjaGVtYTogR2lzRmVhdHVyZUxheWVyc1NjaGVtYSxcbiAgZm9ybXVsYToge1xuICAgIG5hbWU6ICdTeW5jR2lzRmVhdHVyZUxheWVycycsXG4gICAgZGVzY3JpcHRpb246ICdTeW5jcyBBcmNHSVMgZmVhdHVyZSBsYXllcnMnLFxuICAgIHBhcmFtZXRlcnM6IFtdIGFzIGNvZGEuUGFyYW1EZWZzLFxuICAgIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbXSwgY29udGV4dDogY29kYS5TeW5jRXhlY3V0aW9uQ29udGV4dCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICAgIG1ldGhvZDogJ0dFVCcsXG4gICAgICAgICAgdXJsOiBjb2RhLndpdGhRdWVyeVBhcmFtcygnaHR0cHM6Ly9zZXJ2aWNlcy5hcmNnaXMuY29tL3YxL3NlcnZpY2VzJywgeyBmOiAnanNvbicgfSksXG4gICAgICAgICAgY2FjaGVUdGxTZWNzOiAzMDAsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IHNlcnZpY2VJbmZvID0gcmVzcG9uc2UuYm9keTtcbiAgICAgICAgaWYgKCFzZXJ2aWNlSW5mby5sYXllcnMpIHtcbiAgICAgICAgICB0aHJvdyBuZXcgY29kYS5Vc2VyVmlzaWJsZUVycm9yKCdObyBsYXllcnMgZm91bmQgaW4gdGhpcyBzZXJ2aWNlLicpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRmV0Y2ggZGV0YWlsZWQgaW5mb3JtYXRpb24gZm9yIGVhY2ggbGF5ZXJcbiAgICAgICAgY29uc3QgbGF5ZXJQcm9taXNlcyA9IHNlcnZpY2VJbmZvLmxheWVycy5tYXAoYXN5bmMgKGxheWVyOiBhbnkpID0+IHtcbiAgICAgICAgICBjb25zdCBsYXllclVybCA9IGAke2xheWVyLnVybH1gO1xuICAgICAgICAgIGNvbnN0IGxheWVyUmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe1xuICAgICAgICAgICAgbWV0aG9kOiAnR0VUJyxcbiAgICAgICAgICAgIHVybDogY29kYS53aXRoUXVlcnlQYXJhbXMobGF5ZXJVcmwsIHsgZjogJ2pzb24nIH0pLFxuICAgICAgICAgICAgY2FjaGVUdGxTZWNzOiAzMDAsXG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICBjb25zdCBsYXllckluZm8gPSBsYXllclJlc3BvbnNlLmJvZHk7XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGlkOiBsYXllci5pZCxcbiAgICAgICAgICAgIG5hbWU6IGxheWVyLm5hbWUsXG4gICAgICAgICAgICB0eXBlOiBsYXllci50eXBlLFxuICAgICAgICAgICAgdXJsOiBsYXllclVybCxcbiAgICAgICAgICAgIGdlb21ldHJ5VHlwZTogbGF5ZXJJbmZvLmdlb21ldHJ5VHlwZSB8fCAnVW5rbm93bicsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogbGF5ZXJJbmZvLmRlc2NyaXB0aW9uIHx8ICcnLFxuICAgICAgICAgICAgZGlzcGxheUZpZWxkOiBsYXllckluZm8uZGlzcGxheUZpZWxkIHx8ICcnLFxuICAgICAgICAgICAgdHlwZUlkRmllbGQ6IGxheWVySW5mby50eXBlSWRGaWVsZCB8fCAnJyxcbiAgICAgICAgICAgIGNhcGFiaWxpdGllczogbGF5ZXJJbmZvLmNhcGFiaWxpdGllcyB8fCAnJyxcbiAgICAgICAgICAgIG1heFJlY29yZENvdW50OiBsYXllckluZm8ubWF4UmVjb3JkQ291bnQgfHwgMTAwMCxcbiAgICAgICAgICAgIHN1cHBvcnRlZFF1ZXJ5Rm9ybWF0czogbGF5ZXJJbmZvLnN1cHBvcnRlZFF1ZXJ5Rm9ybWF0cyB8fCAnJyxcbiAgICAgICAgICAgIGhhc0F0dGFjaG1lbnRzOiBsYXllckluZm8uaGFzQXR0YWNobWVudHMgfHwgZmFsc2UsXG4gICAgICAgICAgICBoYXNaOiBsYXllckluZm8uaGFzWiB8fCBmYWxzZSxcbiAgICAgICAgICAgIGhhc006IGxheWVySW5mby5oYXNNIHx8IGZhbHNlLFxuICAgICAgICAgICAgZXh0ZW50OiBsYXllckluZm8uZXh0ZW50IHx8IHtcbiAgICAgICAgICAgICAgeG1pbjogMCxcbiAgICAgICAgICAgICAgeW1pbjogMCxcbiAgICAgICAgICAgICAgeG1heDogMCxcbiAgICAgICAgICAgICAgeW1heDogMCxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBtZXRhZGF0YToge1xuICAgICAgICAgICAgICBsYXN0VXBkYXRlOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICAgICAgICAgIHRvdGFsRmVhdHVyZXM6IGxheWVySW5mby50b3RhbEZlYXR1cmVzIHx8IDAsXG4gICAgICAgICAgICAgIHN0YXR1czogbGF5ZXJJbmZvLnN0YXR1cyB8fCAwLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9O1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBsYXllcnMgPSBhd2FpdCBQcm9taXNlLmFsbChsYXllclByb21pc2VzKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICByZXN1bHQ6IGxheWVycyxcbiAgICAgICAgfTtcbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIHJldHVybiBoYW5kbGVBcmNHSVNFcnJvcihlcnJvcik7XG4gICAgICB9XG4gICAgfSxcbiAgfSxcbn07ICJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQSwwREFBQUEsVUFBQUMsU0FBQTtBQUFBO0FBa0VBLFFBQUlDLG1CQUFrQixnQ0FBUyxNQUFNO0FBQ3BDLFVBQUksUUFBUSxRQUFXO0FBQ3RCLGdCQUFPLG9CQUFJLEtBQUssR0FBRSxRQUFRO0FBQUEsTUFDM0I7QUFHQSxXQUFLLElBQUk7QUFDVCxXQUFLLElBQUk7QUFDVCxXQUFLLFdBQVc7QUFDaEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUVsQixXQUFLLEtBQUssSUFBSSxNQUFNLEtBQUssQ0FBQztBQUMxQixXQUFLLE1BQUksS0FBSyxJQUFFO0FBRWhCLFVBQUksS0FBSyxlQUFlLE9BQU87QUFDOUIsYUFBSyxjQUFjLE1BQU0sS0FBSyxNQUFNO0FBQUEsTUFDckMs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UztBQUFBLElBQ1AsR0FBRyxpQkFBaUI7QUFBQSxJQUNwQixZQUFZLENBQUM7QUFBQSxFQUNmO0FBQ0YsQ0FBQztBQUVELEtBQUssYUFBYTtBQUFBLEVBQ2hCLEdBQUc7QUFBQSxFQUNILFNBQVM7QUFBQSxJQUNQLEdBQUcsc0JBQXNCO0FBQUEsSUFDekIsWUFBWSxDQUFDO0FBQUEsRUFDZjtBQUNGLENBQUM7QUFFRCxLQUFLLGFBQWE7QUFBQSxFQUNoQixHQUFHO0FBQUEsRUFDSCxTQUFTO0FBQUEsSUFDUCxHQUFHLHdCQUF3QjtBQUFBLElBQzNCLFlBQVksQ0FBQztBQUFBLEVBQ2Y7QUFDRixDQUFDO0FBSUQsS0FBSyxnQkFBZ0I7QUFBQSxFQUNuQixNQUFNO0FBQUEsRUFDTixhQUFhO0FBQUEsRUFDYixVQUFVO0FBQUEsSUFDUixJQUFJLE9BQU8sd0RBQXdEO0FBQUEsRUFDckU7QUFDRixDQUFDO0FBRUQsS0FBSyxnQkFBZ0I7QUFBQSxFQUNuQixNQUFNO0FBQUEsRUFDTixhQUFhO0FBQUEsRUFDYixVQUFVO0FBQUEsSUFDUixJQUFJLE9BQU8scURBQXFEO0FBQUEsRUFDbEU7QUFDRixDQUFDO0FBRUQsS0FBSyxnQkFBZ0I7QUFBQSxFQUNuQixNQUFNO0FBQUEsRUFDTixhQUFhO0FBQUEsRUFDYixVQUFVO0FBQUEsSUFDUixJQUFJLE9BQU8sdURBQXVEO0FBQUEsRUFDcEU7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJleHBvcnRzIiwgIm1vZHVsZSIsICJNZXJzZW5uZVR3aXN0ZXIiLCAiZXhwb3J0cyIsICJQYWNrQ2F0ZWdvcnkiLCAiQXV0aGVudGljYXRpb25UeXBlIiwgIlBvc3RTZXR1cFR5cGUiLCAiVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24iLCAiUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzIiwgIkZlYXR1cmVTZXQiLCAiUXVvdGFMaW1pdFR5cGUiLCAiU3luY0ludGVydmFsIiwgIkh0dHBTdGF0dXNDb2RlIiwgImV4cG9ydHMiLCAiVHlwZSIsICJQYXJhbWV0ZXJUeXBlIiwgIkNvbm5lY3Rpb25SZXF1aXJlbWVudCIsICJOZXR3b3JrQ29ubmVjdGlvbiIsICJQZXJtaXNzaW9uU3luY01vZGUiLCAiSW52b2NhdGlvbkVycm9yVHlwZSIsICJJbnZvY2F0aW9uU291cmNlIiwgIlByZWNhbm5lZERhdGVSYW5nZSIsICJQcmVjYW5uZWREYXRlIiwgIk9wdGlvbnNUeXBlIiwgIlRhYmxlUm9sZSIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIlZhbHVlVHlwZSIsICJWYWx1ZUhpbnRUeXBlIiwgIkN1cnJlbmN5Rm9ybWF0IiwgIlNjYWxlSWNvblNldCIsICJFbWFpbERpc3BsYXlUeXBlIiwgIkxpbmtEaXNwbGF5VHlwZSIsICJJbWFnZU91dGxpbmUiLCAiSW1hZ2VDb3JuZXJTdHlsZSIsICJJbWFnZVNoYXBlU3R5bGUiLCAiRHVyYXRpb25Vbml0IiwgIkluZGV4aW5nU3RyYXRlZ3kiLCAiUHJpbmNpcGFsVHlwZSIsICJQZXJtaXNzaW9uVHlwZSIsICJBdHRyaWJ1dGlvbk5vZGVUeXBlIiwgIm1ha2VPYmplY3RTY2hlbWEiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiY2xvbmUiLCAicGFyZW50IiwgImRlcHRoIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNvbmNhdHR5IiwgInNsaWN5IiwgIkVtcHR5IiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgInVuZGVmaW5lZCIsICJkb0V2YWwiLCAic3RyaW5nVG9QYXRoIiwgImdldEJhc2VJbnRyaW5zaWMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiY29tcGFjdFF1ZXVlIiwgImFycmF5VG9PYmplY3QiLCAibWVyZ2UiLCAiZW5jb2RlIiwgImNvbXBhY3QiLCAiaXNSZWdFeHAiLCAiaXNCdWZmZXIiLCAiY29tYmluZSIsICJtYXliZU1hcCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJpc05vbk51bGxpc2hQcmltaXRpdmUiLCAic3RyaW5naWZ5IiwgInZhbHVlIiwgIm5vcm1hbGl6ZVN0cmluZ2lmeU9wdGlvbnMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAibm9ybWFsaXplUGFyc2VPcHRpb25zIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJ3aXRoUXVlcnlQYXJhbXMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIlVzZXJWaXNpYmxlRXJyb3IiLCAibWFrZVBhcmFtZXRlciIsICJVcGRhdGVPdXRjb21lIiwgIm1ha2VGb3JtdWxhIiwgImF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMiLCAiZXhwb3J0cyIsICJuZXdQYWNrIiwgInJlcXVpcmVfc2NoZW1hIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJTdmdDb25zdGFudHMiLCAiZXhwb3J0cyIsICJjb2RhIiwgImNvZGEiLCAiY29kYSIsICJjb2RhIiwgImNvZGEiLCAiY29kYSIsICJjb2RhIiwgImdldFByb3ZpZGVycyIsICJjb2RhIiwgImdldFByb3ZpZGVycyIsICJjb2RhIiwgImNvZGEiLCAiY29kYSJdCn0K
