
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Resume
 * 
 */
export type Resume = $Result.DefaultSelection<Prisma.$ResumePayload>
/**
 * Model ResumeParsedData
 * 
 */
export type ResumeParsedData = $Result.DefaultSelection<Prisma.$ResumeParsedDataPayload>
/**
 * Model PortfolioTemplate
 * 
 */
export type PortfolioTemplate = $Result.DefaultSelection<Prisma.$PortfolioTemplatePayload>
/**
 * Model Tag
 * 
 */
export type Tag = $Result.DefaultSelection<Prisma.$TagPayload>
/**
 * Model PortfolioTemplateTag
 * 
 */
export type PortfolioTemplateTag = $Result.DefaultSelection<Prisma.$PortfolioTemplateTagPayload>
/**
 * Model Portfolio
 * 
 */
export type Portfolio = $Result.DefaultSelection<Prisma.$PortfolioPayload>
/**
 * Model PortfolioSectionConfig
 * 
 */
export type PortfolioSectionConfig = $Result.DefaultSelection<Prisma.$PortfolioSectionConfigPayload>
/**
 * Model PortfolioThemeConfig
 * 
 */
export type PortfolioThemeConfig = $Result.DefaultSelection<Prisma.$PortfolioThemeConfigPayload>
/**
 * Model PortfolioPublic
 * 
 */
export type PortfolioPublic = $Result.DefaultSelection<Prisma.$PortfolioPublicPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ResumeStatus: {
  UPLOADED: 'UPLOADED',
  PARSED: 'PARSED',
  FAILED: 'FAILED'
};

export type ResumeStatus = (typeof ResumeStatus)[keyof typeof ResumeStatus]


export const PortfolioStatus: {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED'
};

export type PortfolioStatus = (typeof PortfolioStatus)[keyof typeof PortfolioStatus]

}

export type ResumeStatus = $Enums.ResumeStatus

export const ResumeStatus: typeof $Enums.ResumeStatus

export type PortfolioStatus = $Enums.PortfolioStatus

export const PortfolioStatus: typeof $Enums.PortfolioStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resume`: Exposes CRUD operations for the **Resume** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Resumes
    * const resumes = await prisma.resume.findMany()
    * ```
    */
  get resume(): Prisma.ResumeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resumeParsedData`: Exposes CRUD operations for the **ResumeParsedData** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResumeParsedData
    * const resumeParsedData = await prisma.resumeParsedData.findMany()
    * ```
    */
  get resumeParsedData(): Prisma.ResumeParsedDataDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.portfolioTemplate`: Exposes CRUD operations for the **PortfolioTemplate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PortfolioTemplates
    * const portfolioTemplates = await prisma.portfolioTemplate.findMany()
    * ```
    */
  get portfolioTemplate(): Prisma.PortfolioTemplateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tag`: Exposes CRUD operations for the **Tag** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tags
    * const tags = await prisma.tag.findMany()
    * ```
    */
  get tag(): Prisma.TagDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.portfolioTemplateTag`: Exposes CRUD operations for the **PortfolioTemplateTag** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PortfolioTemplateTags
    * const portfolioTemplateTags = await prisma.portfolioTemplateTag.findMany()
    * ```
    */
  get portfolioTemplateTag(): Prisma.PortfolioTemplateTagDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.portfolio`: Exposes CRUD operations for the **Portfolio** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Portfolios
    * const portfolios = await prisma.portfolio.findMany()
    * ```
    */
  get portfolio(): Prisma.PortfolioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.portfolioSectionConfig`: Exposes CRUD operations for the **PortfolioSectionConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PortfolioSectionConfigs
    * const portfolioSectionConfigs = await prisma.portfolioSectionConfig.findMany()
    * ```
    */
  get portfolioSectionConfig(): Prisma.PortfolioSectionConfigDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.portfolioThemeConfig`: Exposes CRUD operations for the **PortfolioThemeConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PortfolioThemeConfigs
    * const portfolioThemeConfigs = await prisma.portfolioThemeConfig.findMany()
    * ```
    */
  get portfolioThemeConfig(): Prisma.PortfolioThemeConfigDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.portfolioPublic`: Exposes CRUD operations for the **PortfolioPublic** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PortfolioPublics
    * const portfolioPublics = await prisma.portfolioPublic.findMany()
    * ```
    */
  get portfolioPublic(): Prisma.PortfolioPublicDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.5.0
   * Query Engine version: 280c870be64f457428992c43c1f6d557fab6e29e
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Resume: 'Resume',
    ResumeParsedData: 'ResumeParsedData',
    PortfolioTemplate: 'PortfolioTemplate',
    Tag: 'Tag',
    PortfolioTemplateTag: 'PortfolioTemplateTag',
    Portfolio: 'Portfolio',
    PortfolioSectionConfig: 'PortfolioSectionConfig',
    PortfolioThemeConfig: 'PortfolioThemeConfig',
    PortfolioPublic: 'PortfolioPublic'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "resume" | "resumeParsedData" | "portfolioTemplate" | "tag" | "portfolioTemplateTag" | "portfolio" | "portfolioSectionConfig" | "portfolioThemeConfig" | "portfolioPublic"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Resume: {
        payload: Prisma.$ResumePayload<ExtArgs>
        fields: Prisma.ResumeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResumeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResumeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          findFirst: {
            args: Prisma.ResumeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResumeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          findMany: {
            args: Prisma.ResumeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>[]
          }
          create: {
            args: Prisma.ResumeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          createMany: {
            args: Prisma.ResumeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResumeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>[]
          }
          delete: {
            args: Prisma.ResumeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          update: {
            args: Prisma.ResumeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          deleteMany: {
            args: Prisma.ResumeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResumeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResumeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>[]
          }
          upsert: {
            args: Prisma.ResumeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          aggregate: {
            args: Prisma.ResumeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResume>
          }
          groupBy: {
            args: Prisma.ResumeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResumeGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResumeCountArgs<ExtArgs>
            result: $Utils.Optional<ResumeCountAggregateOutputType> | number
          }
        }
      }
      ResumeParsedData: {
        payload: Prisma.$ResumeParsedDataPayload<ExtArgs>
        fields: Prisma.ResumeParsedDataFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResumeParsedDataFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResumeParsedDataFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>
          }
          findFirst: {
            args: Prisma.ResumeParsedDataFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResumeParsedDataFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>
          }
          findMany: {
            args: Prisma.ResumeParsedDataFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>[]
          }
          create: {
            args: Prisma.ResumeParsedDataCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>
          }
          createMany: {
            args: Prisma.ResumeParsedDataCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResumeParsedDataCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>[]
          }
          delete: {
            args: Prisma.ResumeParsedDataDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>
          }
          update: {
            args: Prisma.ResumeParsedDataUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>
          }
          deleteMany: {
            args: Prisma.ResumeParsedDataDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResumeParsedDataUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResumeParsedDataUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>[]
          }
          upsert: {
            args: Prisma.ResumeParsedDataUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeParsedDataPayload>
          }
          aggregate: {
            args: Prisma.ResumeParsedDataAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResumeParsedData>
          }
          groupBy: {
            args: Prisma.ResumeParsedDataGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResumeParsedDataGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResumeParsedDataCountArgs<ExtArgs>
            result: $Utils.Optional<ResumeParsedDataCountAggregateOutputType> | number
          }
        }
      }
      PortfolioTemplate: {
        payload: Prisma.$PortfolioTemplatePayload<ExtArgs>
        fields: Prisma.PortfolioTemplateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PortfolioTemplateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PortfolioTemplateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>
          }
          findFirst: {
            args: Prisma.PortfolioTemplateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PortfolioTemplateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>
          }
          findMany: {
            args: Prisma.PortfolioTemplateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>[]
          }
          create: {
            args: Prisma.PortfolioTemplateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>
          }
          createMany: {
            args: Prisma.PortfolioTemplateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PortfolioTemplateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>[]
          }
          delete: {
            args: Prisma.PortfolioTemplateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>
          }
          update: {
            args: Prisma.PortfolioTemplateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>
          }
          deleteMany: {
            args: Prisma.PortfolioTemplateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PortfolioTemplateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PortfolioTemplateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>[]
          }
          upsert: {
            args: Prisma.PortfolioTemplateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplatePayload>
          }
          aggregate: {
            args: Prisma.PortfolioTemplateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePortfolioTemplate>
          }
          groupBy: {
            args: Prisma.PortfolioTemplateGroupByArgs<ExtArgs>
            result: $Utils.Optional<PortfolioTemplateGroupByOutputType>[]
          }
          count: {
            args: Prisma.PortfolioTemplateCountArgs<ExtArgs>
            result: $Utils.Optional<PortfolioTemplateCountAggregateOutputType> | number
          }
        }
      }
      Tag: {
        payload: Prisma.$TagPayload<ExtArgs>
        fields: Prisma.TagFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TagFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TagFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>
          }
          findFirst: {
            args: Prisma.TagFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TagFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>
          }
          findMany: {
            args: Prisma.TagFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>[]
          }
          create: {
            args: Prisma.TagCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>
          }
          createMany: {
            args: Prisma.TagCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TagCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>[]
          }
          delete: {
            args: Prisma.TagDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>
          }
          update: {
            args: Prisma.TagUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>
          }
          deleteMany: {
            args: Prisma.TagDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TagUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TagUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>[]
          }
          upsert: {
            args: Prisma.TagUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TagPayload>
          }
          aggregate: {
            args: Prisma.TagAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTag>
          }
          groupBy: {
            args: Prisma.TagGroupByArgs<ExtArgs>
            result: $Utils.Optional<TagGroupByOutputType>[]
          }
          count: {
            args: Prisma.TagCountArgs<ExtArgs>
            result: $Utils.Optional<TagCountAggregateOutputType> | number
          }
        }
      }
      PortfolioTemplateTag: {
        payload: Prisma.$PortfolioTemplateTagPayload<ExtArgs>
        fields: Prisma.PortfolioTemplateTagFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PortfolioTemplateTagFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PortfolioTemplateTagFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>
          }
          findFirst: {
            args: Prisma.PortfolioTemplateTagFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PortfolioTemplateTagFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>
          }
          findMany: {
            args: Prisma.PortfolioTemplateTagFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>[]
          }
          create: {
            args: Prisma.PortfolioTemplateTagCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>
          }
          createMany: {
            args: Prisma.PortfolioTemplateTagCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PortfolioTemplateTagCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>[]
          }
          delete: {
            args: Prisma.PortfolioTemplateTagDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>
          }
          update: {
            args: Prisma.PortfolioTemplateTagUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>
          }
          deleteMany: {
            args: Prisma.PortfolioTemplateTagDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PortfolioTemplateTagUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PortfolioTemplateTagUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>[]
          }
          upsert: {
            args: Prisma.PortfolioTemplateTagUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioTemplateTagPayload>
          }
          aggregate: {
            args: Prisma.PortfolioTemplateTagAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePortfolioTemplateTag>
          }
          groupBy: {
            args: Prisma.PortfolioTemplateTagGroupByArgs<ExtArgs>
            result: $Utils.Optional<PortfolioTemplateTagGroupByOutputType>[]
          }
          count: {
            args: Prisma.PortfolioTemplateTagCountArgs<ExtArgs>
            result: $Utils.Optional<PortfolioTemplateTagCountAggregateOutputType> | number
          }
        }
      }
      Portfolio: {
        payload: Prisma.$PortfolioPayload<ExtArgs>
        fields: Prisma.PortfolioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PortfolioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PortfolioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>
          }
          findFirst: {
            args: Prisma.PortfolioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PortfolioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>
          }
          findMany: {
            args: Prisma.PortfolioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>[]
          }
          create: {
            args: Prisma.PortfolioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>
          }
          createMany: {
            args: Prisma.PortfolioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PortfolioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>[]
          }
          delete: {
            args: Prisma.PortfolioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>
          }
          update: {
            args: Prisma.PortfolioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>
          }
          deleteMany: {
            args: Prisma.PortfolioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PortfolioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PortfolioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>[]
          }
          upsert: {
            args: Prisma.PortfolioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPayload>
          }
          aggregate: {
            args: Prisma.PortfolioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePortfolio>
          }
          groupBy: {
            args: Prisma.PortfolioGroupByArgs<ExtArgs>
            result: $Utils.Optional<PortfolioGroupByOutputType>[]
          }
          count: {
            args: Prisma.PortfolioCountArgs<ExtArgs>
            result: $Utils.Optional<PortfolioCountAggregateOutputType> | number
          }
        }
      }
      PortfolioSectionConfig: {
        payload: Prisma.$PortfolioSectionConfigPayload<ExtArgs>
        fields: Prisma.PortfolioSectionConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PortfolioSectionConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PortfolioSectionConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>
          }
          findFirst: {
            args: Prisma.PortfolioSectionConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PortfolioSectionConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>
          }
          findMany: {
            args: Prisma.PortfolioSectionConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>[]
          }
          create: {
            args: Prisma.PortfolioSectionConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>
          }
          createMany: {
            args: Prisma.PortfolioSectionConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PortfolioSectionConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>[]
          }
          delete: {
            args: Prisma.PortfolioSectionConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>
          }
          update: {
            args: Prisma.PortfolioSectionConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>
          }
          deleteMany: {
            args: Prisma.PortfolioSectionConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PortfolioSectionConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PortfolioSectionConfigUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>[]
          }
          upsert: {
            args: Prisma.PortfolioSectionConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioSectionConfigPayload>
          }
          aggregate: {
            args: Prisma.PortfolioSectionConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePortfolioSectionConfig>
          }
          groupBy: {
            args: Prisma.PortfolioSectionConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<PortfolioSectionConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.PortfolioSectionConfigCountArgs<ExtArgs>
            result: $Utils.Optional<PortfolioSectionConfigCountAggregateOutputType> | number
          }
        }
      }
      PortfolioThemeConfig: {
        payload: Prisma.$PortfolioThemeConfigPayload<ExtArgs>
        fields: Prisma.PortfolioThemeConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PortfolioThemeConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PortfolioThemeConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>
          }
          findFirst: {
            args: Prisma.PortfolioThemeConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PortfolioThemeConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>
          }
          findMany: {
            args: Prisma.PortfolioThemeConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>[]
          }
          create: {
            args: Prisma.PortfolioThemeConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>
          }
          createMany: {
            args: Prisma.PortfolioThemeConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PortfolioThemeConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>[]
          }
          delete: {
            args: Prisma.PortfolioThemeConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>
          }
          update: {
            args: Prisma.PortfolioThemeConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>
          }
          deleteMany: {
            args: Prisma.PortfolioThemeConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PortfolioThemeConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PortfolioThemeConfigUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>[]
          }
          upsert: {
            args: Prisma.PortfolioThemeConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioThemeConfigPayload>
          }
          aggregate: {
            args: Prisma.PortfolioThemeConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePortfolioThemeConfig>
          }
          groupBy: {
            args: Prisma.PortfolioThemeConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<PortfolioThemeConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.PortfolioThemeConfigCountArgs<ExtArgs>
            result: $Utils.Optional<PortfolioThemeConfigCountAggregateOutputType> | number
          }
        }
      }
      PortfolioPublic: {
        payload: Prisma.$PortfolioPublicPayload<ExtArgs>
        fields: Prisma.PortfolioPublicFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PortfolioPublicFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PortfolioPublicFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>
          }
          findFirst: {
            args: Prisma.PortfolioPublicFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PortfolioPublicFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>
          }
          findMany: {
            args: Prisma.PortfolioPublicFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>[]
          }
          create: {
            args: Prisma.PortfolioPublicCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>
          }
          createMany: {
            args: Prisma.PortfolioPublicCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PortfolioPublicCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>[]
          }
          delete: {
            args: Prisma.PortfolioPublicDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>
          }
          update: {
            args: Prisma.PortfolioPublicUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>
          }
          deleteMany: {
            args: Prisma.PortfolioPublicDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PortfolioPublicUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PortfolioPublicUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>[]
          }
          upsert: {
            args: Prisma.PortfolioPublicUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PortfolioPublicPayload>
          }
          aggregate: {
            args: Prisma.PortfolioPublicAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePortfolioPublic>
          }
          groupBy: {
            args: Prisma.PortfolioPublicGroupByArgs<ExtArgs>
            result: $Utils.Optional<PortfolioPublicGroupByOutputType>[]
          }
          count: {
            args: Prisma.PortfolioPublicCountArgs<ExtArgs>
            result: $Utils.Optional<PortfolioPublicCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    resume?: ResumeOmit
    resumeParsedData?: ResumeParsedDataOmit
    portfolioTemplate?: PortfolioTemplateOmit
    tag?: TagOmit
    portfolioTemplateTag?: PortfolioTemplateTagOmit
    portfolio?: PortfolioOmit
    portfolioSectionConfig?: PortfolioSectionConfigOmit
    portfolioThemeConfig?: PortfolioThemeConfigOmit
    portfolioPublic?: PortfolioPublicOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    resumes: number
    portfolios: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resumes?: boolean | UserCountOutputTypeCountResumesArgs
    portfolios?: boolean | UserCountOutputTypeCountPortfoliosArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountResumesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPortfoliosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioWhereInput
  }


  /**
   * Count Type PortfolioTemplateCountOutputType
   */

  export type PortfolioTemplateCountOutputType = {
    portfolios: number
    tags: number
  }

  export type PortfolioTemplateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolios?: boolean | PortfolioTemplateCountOutputTypeCountPortfoliosArgs
    tags?: boolean | PortfolioTemplateCountOutputTypeCountTagsArgs
  }

  // Custom InputTypes
  /**
   * PortfolioTemplateCountOutputType without action
   */
  export type PortfolioTemplateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateCountOutputType
     */
    select?: PortfolioTemplateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PortfolioTemplateCountOutputType without action
   */
  export type PortfolioTemplateCountOutputTypeCountPortfoliosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioWhereInput
  }

  /**
   * PortfolioTemplateCountOutputType without action
   */
  export type PortfolioTemplateCountOutputTypeCountTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioTemplateTagWhereInput
  }


  /**
   * Count Type TagCountOutputType
   */

  export type TagCountOutputType = {
    templates: number
  }

  export type TagCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    templates?: boolean | TagCountOutputTypeCountTemplatesArgs
  }

  // Custom InputTypes
  /**
   * TagCountOutputType without action
   */
  export type TagCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagCountOutputType
     */
    select?: TagCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TagCountOutputType without action
   */
  export type TagCountOutputTypeCountTemplatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioTemplateTagWhereInput
  }


  /**
   * Count Type PortfolioCountOutputType
   */

  export type PortfolioCountOutputType = {
    sections: number
  }

  export type PortfolioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sections?: boolean | PortfolioCountOutputTypeCountSectionsArgs
  }

  // Custom InputTypes
  /**
   * PortfolioCountOutputType without action
   */
  export type PortfolioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioCountOutputType
     */
    select?: PortfolioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PortfolioCountOutputType without action
   */
  export type PortfolioCountOutputTypeCountSectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioSectionConfigWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    avatarUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    avatarUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    avatarUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string | null
    email: string
    password: string
    avatarUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    resumes?: boolean | User$resumesArgs<ExtArgs>
    portfolios?: boolean | User$portfoliosArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "avatarUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resumes?: boolean | User$resumesArgs<ExtArgs>
    portfolios?: boolean | User$portfoliosArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      resumes: Prisma.$ResumePayload<ExtArgs>[]
      portfolios: Prisma.$PortfolioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string | null
      email: string
      password: string
      avatarUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    resumes<T extends User$resumesArgs<ExtArgs> = {}>(args?: Subset<T, User$resumesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    portfolios<T extends User$portfoliosArgs<ExtArgs> = {}>(args?: Subset<T, User$portfoliosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.resumes
   */
  export type User$resumesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    where?: ResumeWhereInput
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    cursor?: ResumeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * User.portfolios
   */
  export type User$portfoliosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    where?: PortfolioWhereInput
    orderBy?: PortfolioOrderByWithRelationInput | PortfolioOrderByWithRelationInput[]
    cursor?: PortfolioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PortfolioScalarFieldEnum | PortfolioScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Resume
   */

  export type AggregateResume = {
    _count: ResumeCountAggregateOutputType | null
    _min: ResumeMinAggregateOutputType | null
    _max: ResumeMaxAggregateOutputType | null
  }

  export type ResumeMinAggregateOutputType = {
    id: string | null
    userId: string | null
    originalFilename: string | null
    fileUrl: string | null
    fileType: string | null
    fileHash: string | null
    status: $Enums.ResumeStatus | null
    uploadedAt: Date | null
  }

  export type ResumeMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    originalFilename: string | null
    fileUrl: string | null
    fileType: string | null
    fileHash: string | null
    status: $Enums.ResumeStatus | null
    uploadedAt: Date | null
  }

  export type ResumeCountAggregateOutputType = {
    id: number
    userId: number
    originalFilename: number
    fileUrl: number
    fileType: number
    fileHash: number
    status: number
    uploadedAt: number
    _all: number
  }


  export type ResumeMinAggregateInputType = {
    id?: true
    userId?: true
    originalFilename?: true
    fileUrl?: true
    fileType?: true
    fileHash?: true
    status?: true
    uploadedAt?: true
  }

  export type ResumeMaxAggregateInputType = {
    id?: true
    userId?: true
    originalFilename?: true
    fileUrl?: true
    fileType?: true
    fileHash?: true
    status?: true
    uploadedAt?: true
  }

  export type ResumeCountAggregateInputType = {
    id?: true
    userId?: true
    originalFilename?: true
    fileUrl?: true
    fileType?: true
    fileHash?: true
    status?: true
    uploadedAt?: true
    _all?: true
  }

  export type ResumeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Resume to aggregate.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Resumes
    **/
    _count?: true | ResumeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResumeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResumeMaxAggregateInputType
  }

  export type GetResumeAggregateType<T extends ResumeAggregateArgs> = {
        [P in keyof T & keyof AggregateResume]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResume[P]>
      : GetScalarType<T[P], AggregateResume[P]>
  }




  export type ResumeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeWhereInput
    orderBy?: ResumeOrderByWithAggregationInput | ResumeOrderByWithAggregationInput[]
    by: ResumeScalarFieldEnum[] | ResumeScalarFieldEnum
    having?: ResumeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResumeCountAggregateInputType | true
    _min?: ResumeMinAggregateInputType
    _max?: ResumeMaxAggregateInputType
  }

  export type ResumeGroupByOutputType = {
    id: string
    userId: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt: Date
    _count: ResumeCountAggregateOutputType | null
    _min: ResumeMinAggregateOutputType | null
    _max: ResumeMaxAggregateOutputType | null
  }

  type GetResumeGroupByPayload<T extends ResumeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResumeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResumeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResumeGroupByOutputType[P]>
            : GetScalarType<T[P], ResumeGroupByOutputType[P]>
        }
      >
    >


  export type ResumeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    originalFilename?: boolean
    fileUrl?: boolean
    fileType?: boolean
    fileHash?: boolean
    status?: boolean
    uploadedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    parsedData?: boolean | Resume$parsedDataArgs<ExtArgs>
  }, ExtArgs["result"]["resume"]>

  export type ResumeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    originalFilename?: boolean
    fileUrl?: boolean
    fileType?: boolean
    fileHash?: boolean
    status?: boolean
    uploadedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resume"]>

  export type ResumeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    originalFilename?: boolean
    fileUrl?: boolean
    fileType?: boolean
    fileHash?: boolean
    status?: boolean
    uploadedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resume"]>

  export type ResumeSelectScalar = {
    id?: boolean
    userId?: boolean
    originalFilename?: boolean
    fileUrl?: boolean
    fileType?: boolean
    fileHash?: boolean
    status?: boolean
    uploadedAt?: boolean
  }

  export type ResumeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "originalFilename" | "fileUrl" | "fileType" | "fileHash" | "status" | "uploadedAt", ExtArgs["result"]["resume"]>
  export type ResumeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    parsedData?: boolean | Resume$parsedDataArgs<ExtArgs>
  }
  export type ResumeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ResumeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ResumePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Resume"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      parsedData: Prisma.$ResumeParsedDataPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      originalFilename: string
      fileUrl: string
      fileType: string
      fileHash: string
      status: $Enums.ResumeStatus
      uploadedAt: Date
    }, ExtArgs["result"]["resume"]>
    composites: {}
  }

  type ResumeGetPayload<S extends boolean | null | undefined | ResumeDefaultArgs> = $Result.GetResult<Prisma.$ResumePayload, S>

  type ResumeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResumeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResumeCountAggregateInputType | true
    }

  export interface ResumeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Resume'], meta: { name: 'Resume' } }
    /**
     * Find zero or one Resume that matches the filter.
     * @param {ResumeFindUniqueArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResumeFindUniqueArgs>(args: SelectSubset<T, ResumeFindUniqueArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Resume that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResumeFindUniqueOrThrowArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResumeFindUniqueOrThrowArgs>(args: SelectSubset<T, ResumeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Resume that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeFindFirstArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResumeFindFirstArgs>(args?: SelectSubset<T, ResumeFindFirstArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Resume that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeFindFirstOrThrowArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResumeFindFirstOrThrowArgs>(args?: SelectSubset<T, ResumeFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Resumes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Resumes
     * const resumes = await prisma.resume.findMany()
     * 
     * // Get first 10 Resumes
     * const resumes = await prisma.resume.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resumeWithIdOnly = await prisma.resume.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResumeFindManyArgs>(args?: SelectSubset<T, ResumeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Resume.
     * @param {ResumeCreateArgs} args - Arguments to create a Resume.
     * @example
     * // Create one Resume
     * const Resume = await prisma.resume.create({
     *   data: {
     *     // ... data to create a Resume
     *   }
     * })
     * 
     */
    create<T extends ResumeCreateArgs>(args: SelectSubset<T, ResumeCreateArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Resumes.
     * @param {ResumeCreateManyArgs} args - Arguments to create many Resumes.
     * @example
     * // Create many Resumes
     * const resume = await prisma.resume.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResumeCreateManyArgs>(args?: SelectSubset<T, ResumeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Resumes and returns the data saved in the database.
     * @param {ResumeCreateManyAndReturnArgs} args - Arguments to create many Resumes.
     * @example
     * // Create many Resumes
     * const resume = await prisma.resume.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Resumes and only return the `id`
     * const resumeWithIdOnly = await prisma.resume.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResumeCreateManyAndReturnArgs>(args?: SelectSubset<T, ResumeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Resume.
     * @param {ResumeDeleteArgs} args - Arguments to delete one Resume.
     * @example
     * // Delete one Resume
     * const Resume = await prisma.resume.delete({
     *   where: {
     *     // ... filter to delete one Resume
     *   }
     * })
     * 
     */
    delete<T extends ResumeDeleteArgs>(args: SelectSubset<T, ResumeDeleteArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Resume.
     * @param {ResumeUpdateArgs} args - Arguments to update one Resume.
     * @example
     * // Update one Resume
     * const resume = await prisma.resume.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResumeUpdateArgs>(args: SelectSubset<T, ResumeUpdateArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Resumes.
     * @param {ResumeDeleteManyArgs} args - Arguments to filter Resumes to delete.
     * @example
     * // Delete a few Resumes
     * const { count } = await prisma.resume.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResumeDeleteManyArgs>(args?: SelectSubset<T, ResumeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Resumes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Resumes
     * const resume = await prisma.resume.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResumeUpdateManyArgs>(args: SelectSubset<T, ResumeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Resumes and returns the data updated in the database.
     * @param {ResumeUpdateManyAndReturnArgs} args - Arguments to update many Resumes.
     * @example
     * // Update many Resumes
     * const resume = await prisma.resume.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Resumes and only return the `id`
     * const resumeWithIdOnly = await prisma.resume.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResumeUpdateManyAndReturnArgs>(args: SelectSubset<T, ResumeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Resume.
     * @param {ResumeUpsertArgs} args - Arguments to update or create a Resume.
     * @example
     * // Update or create a Resume
     * const resume = await prisma.resume.upsert({
     *   create: {
     *     // ... data to create a Resume
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Resume we want to update
     *   }
     * })
     */
    upsert<T extends ResumeUpsertArgs>(args: SelectSubset<T, ResumeUpsertArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Resumes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeCountArgs} args - Arguments to filter Resumes to count.
     * @example
     * // Count the number of Resumes
     * const count = await prisma.resume.count({
     *   where: {
     *     // ... the filter for the Resumes we want to count
     *   }
     * })
    **/
    count<T extends ResumeCountArgs>(
      args?: Subset<T, ResumeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResumeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Resume.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResumeAggregateArgs>(args: Subset<T, ResumeAggregateArgs>): Prisma.PrismaPromise<GetResumeAggregateType<T>>

    /**
     * Group by Resume.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResumeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResumeGroupByArgs['orderBy'] }
        : { orderBy?: ResumeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResumeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResumeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Resume model
   */
  readonly fields: ResumeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Resume.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResumeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    parsedData<T extends Resume$parsedDataArgs<ExtArgs> = {}>(args?: Subset<T, Resume$parsedDataArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Resume model
   */
  interface ResumeFieldRefs {
    readonly id: FieldRef<"Resume", 'String'>
    readonly userId: FieldRef<"Resume", 'String'>
    readonly originalFilename: FieldRef<"Resume", 'String'>
    readonly fileUrl: FieldRef<"Resume", 'String'>
    readonly fileType: FieldRef<"Resume", 'String'>
    readonly fileHash: FieldRef<"Resume", 'String'>
    readonly status: FieldRef<"Resume", 'ResumeStatus'>
    readonly uploadedAt: FieldRef<"Resume", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Resume findUnique
   */
  export type ResumeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume findUniqueOrThrow
   */
  export type ResumeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume findFirst
   */
  export type ResumeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Resumes.
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Resumes.
     */
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Resume findFirstOrThrow
   */
  export type ResumeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Resumes.
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Resumes.
     */
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Resume findMany
   */
  export type ResumeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resumes to fetch.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Resumes.
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Resumes.
     */
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Resume create
   */
  export type ResumeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * The data needed to create a Resume.
     */
    data: XOR<ResumeCreateInput, ResumeUncheckedCreateInput>
  }

  /**
   * Resume createMany
   */
  export type ResumeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Resumes.
     */
    data: ResumeCreateManyInput | ResumeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Resume createManyAndReturn
   */
  export type ResumeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * The data used to create many Resumes.
     */
    data: ResumeCreateManyInput | ResumeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Resume update
   */
  export type ResumeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * The data needed to update a Resume.
     */
    data: XOR<ResumeUpdateInput, ResumeUncheckedUpdateInput>
    /**
     * Choose, which Resume to update.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume updateMany
   */
  export type ResumeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Resumes.
     */
    data: XOR<ResumeUpdateManyMutationInput, ResumeUncheckedUpdateManyInput>
    /**
     * Filter which Resumes to update
     */
    where?: ResumeWhereInput
    /**
     * Limit how many Resumes to update.
     */
    limit?: number
  }

  /**
   * Resume updateManyAndReturn
   */
  export type ResumeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * The data used to update Resumes.
     */
    data: XOR<ResumeUpdateManyMutationInput, ResumeUncheckedUpdateManyInput>
    /**
     * Filter which Resumes to update
     */
    where?: ResumeWhereInput
    /**
     * Limit how many Resumes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Resume upsert
   */
  export type ResumeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * The filter to search for the Resume to update in case it exists.
     */
    where: ResumeWhereUniqueInput
    /**
     * In case the Resume found by the `where` argument doesn't exist, create a new Resume with this data.
     */
    create: XOR<ResumeCreateInput, ResumeUncheckedCreateInput>
    /**
     * In case the Resume was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResumeUpdateInput, ResumeUncheckedUpdateInput>
  }

  /**
   * Resume delete
   */
  export type ResumeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter which Resume to delete.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume deleteMany
   */
  export type ResumeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Resumes to delete
     */
    where?: ResumeWhereInput
    /**
     * Limit how many Resumes to delete.
     */
    limit?: number
  }

  /**
   * Resume.parsedData
   */
  export type Resume$parsedDataArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    where?: ResumeParsedDataWhereInput
  }

  /**
   * Resume without action
   */
  export type ResumeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
  }


  /**
   * Model ResumeParsedData
   */

  export type AggregateResumeParsedData = {
    _count: ResumeParsedDataCountAggregateOutputType | null
    _min: ResumeParsedDataMinAggregateOutputType | null
    _max: ResumeParsedDataMaxAggregateOutputType | null
  }

  export type ResumeParsedDataMinAggregateOutputType = {
    id: string | null
    resumeId: string | null
    updatedAt: Date | null
  }

  export type ResumeParsedDataMaxAggregateOutputType = {
    id: string | null
    resumeId: string | null
    updatedAt: Date | null
  }

  export type ResumeParsedDataCountAggregateOutputType = {
    id: number
    resumeId: number
    basics: number
    skills: number
    experience: number
    education: number
    projects: number
    socials: number
    updatedAt: number
    _all: number
  }


  export type ResumeParsedDataMinAggregateInputType = {
    id?: true
    resumeId?: true
    updatedAt?: true
  }

  export type ResumeParsedDataMaxAggregateInputType = {
    id?: true
    resumeId?: true
    updatedAt?: true
  }

  export type ResumeParsedDataCountAggregateInputType = {
    id?: true
    resumeId?: true
    basics?: true
    skills?: true
    experience?: true
    education?: true
    projects?: true
    socials?: true
    updatedAt?: true
    _all?: true
  }

  export type ResumeParsedDataAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResumeParsedData to aggregate.
     */
    where?: ResumeParsedDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeParsedData to fetch.
     */
    orderBy?: ResumeParsedDataOrderByWithRelationInput | ResumeParsedDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResumeParsedDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeParsedData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeParsedData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResumeParsedData
    **/
    _count?: true | ResumeParsedDataCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResumeParsedDataMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResumeParsedDataMaxAggregateInputType
  }

  export type GetResumeParsedDataAggregateType<T extends ResumeParsedDataAggregateArgs> = {
        [P in keyof T & keyof AggregateResumeParsedData]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResumeParsedData[P]>
      : GetScalarType<T[P], AggregateResumeParsedData[P]>
  }




  export type ResumeParsedDataGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeParsedDataWhereInput
    orderBy?: ResumeParsedDataOrderByWithAggregationInput | ResumeParsedDataOrderByWithAggregationInput[]
    by: ResumeParsedDataScalarFieldEnum[] | ResumeParsedDataScalarFieldEnum
    having?: ResumeParsedDataScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResumeParsedDataCountAggregateInputType | true
    _min?: ResumeParsedDataMinAggregateInputType
    _max?: ResumeParsedDataMaxAggregateInputType
  }

  export type ResumeParsedDataGroupByOutputType = {
    id: string
    resumeId: string
    basics: JsonValue
    skills: JsonValue
    experience: JsonValue
    education: JsonValue
    projects: JsonValue
    socials: JsonValue
    updatedAt: Date
    _count: ResumeParsedDataCountAggregateOutputType | null
    _min: ResumeParsedDataMinAggregateOutputType | null
    _max: ResumeParsedDataMaxAggregateOutputType | null
  }

  type GetResumeParsedDataGroupByPayload<T extends ResumeParsedDataGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResumeParsedDataGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResumeParsedDataGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResumeParsedDataGroupByOutputType[P]>
            : GetScalarType<T[P], ResumeParsedDataGroupByOutputType[P]>
        }
      >
    >


  export type ResumeParsedDataSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    resumeId?: boolean
    basics?: boolean
    skills?: boolean
    experience?: boolean
    education?: boolean
    projects?: boolean
    socials?: boolean
    updatedAt?: boolean
    resume?: boolean | ResumeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resumeParsedData"]>

  export type ResumeParsedDataSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    resumeId?: boolean
    basics?: boolean
    skills?: boolean
    experience?: boolean
    education?: boolean
    projects?: boolean
    socials?: boolean
    updatedAt?: boolean
    resume?: boolean | ResumeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resumeParsedData"]>

  export type ResumeParsedDataSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    resumeId?: boolean
    basics?: boolean
    skills?: boolean
    experience?: boolean
    education?: boolean
    projects?: boolean
    socials?: boolean
    updatedAt?: boolean
    resume?: boolean | ResumeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resumeParsedData"]>

  export type ResumeParsedDataSelectScalar = {
    id?: boolean
    resumeId?: boolean
    basics?: boolean
    skills?: boolean
    experience?: boolean
    education?: boolean
    projects?: boolean
    socials?: boolean
    updatedAt?: boolean
  }

  export type ResumeParsedDataOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "resumeId" | "basics" | "skills" | "experience" | "education" | "projects" | "socials" | "updatedAt", ExtArgs["result"]["resumeParsedData"]>
  export type ResumeParsedDataInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resume?: boolean | ResumeDefaultArgs<ExtArgs>
  }
  export type ResumeParsedDataIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resume?: boolean | ResumeDefaultArgs<ExtArgs>
  }
  export type ResumeParsedDataIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resume?: boolean | ResumeDefaultArgs<ExtArgs>
  }

  export type $ResumeParsedDataPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResumeParsedData"
    objects: {
      resume: Prisma.$ResumePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      resumeId: string
      basics: Prisma.JsonValue
      skills: Prisma.JsonValue
      experience: Prisma.JsonValue
      education: Prisma.JsonValue
      projects: Prisma.JsonValue
      socials: Prisma.JsonValue
      updatedAt: Date
    }, ExtArgs["result"]["resumeParsedData"]>
    composites: {}
  }

  type ResumeParsedDataGetPayload<S extends boolean | null | undefined | ResumeParsedDataDefaultArgs> = $Result.GetResult<Prisma.$ResumeParsedDataPayload, S>

  type ResumeParsedDataCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResumeParsedDataFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResumeParsedDataCountAggregateInputType | true
    }

  export interface ResumeParsedDataDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResumeParsedData'], meta: { name: 'ResumeParsedData' } }
    /**
     * Find zero or one ResumeParsedData that matches the filter.
     * @param {ResumeParsedDataFindUniqueArgs} args - Arguments to find a ResumeParsedData
     * @example
     * // Get one ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResumeParsedDataFindUniqueArgs>(args: SelectSubset<T, ResumeParsedDataFindUniqueArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResumeParsedData that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResumeParsedDataFindUniqueOrThrowArgs} args - Arguments to find a ResumeParsedData
     * @example
     * // Get one ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResumeParsedDataFindUniqueOrThrowArgs>(args: SelectSubset<T, ResumeParsedDataFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResumeParsedData that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataFindFirstArgs} args - Arguments to find a ResumeParsedData
     * @example
     * // Get one ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResumeParsedDataFindFirstArgs>(args?: SelectSubset<T, ResumeParsedDataFindFirstArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResumeParsedData that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataFindFirstOrThrowArgs} args - Arguments to find a ResumeParsedData
     * @example
     * // Get one ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResumeParsedDataFindFirstOrThrowArgs>(args?: SelectSubset<T, ResumeParsedDataFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResumeParsedData that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.findMany()
     * 
     * // Get first 10 ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resumeParsedDataWithIdOnly = await prisma.resumeParsedData.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResumeParsedDataFindManyArgs>(args?: SelectSubset<T, ResumeParsedDataFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResumeParsedData.
     * @param {ResumeParsedDataCreateArgs} args - Arguments to create a ResumeParsedData.
     * @example
     * // Create one ResumeParsedData
     * const ResumeParsedData = await prisma.resumeParsedData.create({
     *   data: {
     *     // ... data to create a ResumeParsedData
     *   }
     * })
     * 
     */
    create<T extends ResumeParsedDataCreateArgs>(args: SelectSubset<T, ResumeParsedDataCreateArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResumeParsedData.
     * @param {ResumeParsedDataCreateManyArgs} args - Arguments to create many ResumeParsedData.
     * @example
     * // Create many ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResumeParsedDataCreateManyArgs>(args?: SelectSubset<T, ResumeParsedDataCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResumeParsedData and returns the data saved in the database.
     * @param {ResumeParsedDataCreateManyAndReturnArgs} args - Arguments to create many ResumeParsedData.
     * @example
     * // Create many ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResumeParsedData and only return the `id`
     * const resumeParsedDataWithIdOnly = await prisma.resumeParsedData.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResumeParsedDataCreateManyAndReturnArgs>(args?: SelectSubset<T, ResumeParsedDataCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResumeParsedData.
     * @param {ResumeParsedDataDeleteArgs} args - Arguments to delete one ResumeParsedData.
     * @example
     * // Delete one ResumeParsedData
     * const ResumeParsedData = await prisma.resumeParsedData.delete({
     *   where: {
     *     // ... filter to delete one ResumeParsedData
     *   }
     * })
     * 
     */
    delete<T extends ResumeParsedDataDeleteArgs>(args: SelectSubset<T, ResumeParsedDataDeleteArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResumeParsedData.
     * @param {ResumeParsedDataUpdateArgs} args - Arguments to update one ResumeParsedData.
     * @example
     * // Update one ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResumeParsedDataUpdateArgs>(args: SelectSubset<T, ResumeParsedDataUpdateArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResumeParsedData.
     * @param {ResumeParsedDataDeleteManyArgs} args - Arguments to filter ResumeParsedData to delete.
     * @example
     * // Delete a few ResumeParsedData
     * const { count } = await prisma.resumeParsedData.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResumeParsedDataDeleteManyArgs>(args?: SelectSubset<T, ResumeParsedDataDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResumeParsedData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResumeParsedDataUpdateManyArgs>(args: SelectSubset<T, ResumeParsedDataUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResumeParsedData and returns the data updated in the database.
     * @param {ResumeParsedDataUpdateManyAndReturnArgs} args - Arguments to update many ResumeParsedData.
     * @example
     * // Update many ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResumeParsedData and only return the `id`
     * const resumeParsedDataWithIdOnly = await prisma.resumeParsedData.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResumeParsedDataUpdateManyAndReturnArgs>(args: SelectSubset<T, ResumeParsedDataUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResumeParsedData.
     * @param {ResumeParsedDataUpsertArgs} args - Arguments to update or create a ResumeParsedData.
     * @example
     * // Update or create a ResumeParsedData
     * const resumeParsedData = await prisma.resumeParsedData.upsert({
     *   create: {
     *     // ... data to create a ResumeParsedData
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResumeParsedData we want to update
     *   }
     * })
     */
    upsert<T extends ResumeParsedDataUpsertArgs>(args: SelectSubset<T, ResumeParsedDataUpsertArgs<ExtArgs>>): Prisma__ResumeParsedDataClient<$Result.GetResult<Prisma.$ResumeParsedDataPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResumeParsedData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataCountArgs} args - Arguments to filter ResumeParsedData to count.
     * @example
     * // Count the number of ResumeParsedData
     * const count = await prisma.resumeParsedData.count({
     *   where: {
     *     // ... the filter for the ResumeParsedData we want to count
     *   }
     * })
    **/
    count<T extends ResumeParsedDataCountArgs>(
      args?: Subset<T, ResumeParsedDataCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResumeParsedDataCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResumeParsedData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResumeParsedDataAggregateArgs>(args: Subset<T, ResumeParsedDataAggregateArgs>): Prisma.PrismaPromise<GetResumeParsedDataAggregateType<T>>

    /**
     * Group by ResumeParsedData.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeParsedDataGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResumeParsedDataGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResumeParsedDataGroupByArgs['orderBy'] }
        : { orderBy?: ResumeParsedDataGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResumeParsedDataGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResumeParsedDataGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResumeParsedData model
   */
  readonly fields: ResumeParsedDataFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResumeParsedData.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResumeParsedDataClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    resume<T extends ResumeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResumeDefaultArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResumeParsedData model
   */
  interface ResumeParsedDataFieldRefs {
    readonly id: FieldRef<"ResumeParsedData", 'String'>
    readonly resumeId: FieldRef<"ResumeParsedData", 'String'>
    readonly basics: FieldRef<"ResumeParsedData", 'Json'>
    readonly skills: FieldRef<"ResumeParsedData", 'Json'>
    readonly experience: FieldRef<"ResumeParsedData", 'Json'>
    readonly education: FieldRef<"ResumeParsedData", 'Json'>
    readonly projects: FieldRef<"ResumeParsedData", 'Json'>
    readonly socials: FieldRef<"ResumeParsedData", 'Json'>
    readonly updatedAt: FieldRef<"ResumeParsedData", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResumeParsedData findUnique
   */
  export type ResumeParsedDataFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * Filter, which ResumeParsedData to fetch.
     */
    where: ResumeParsedDataWhereUniqueInput
  }

  /**
   * ResumeParsedData findUniqueOrThrow
   */
  export type ResumeParsedDataFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * Filter, which ResumeParsedData to fetch.
     */
    where: ResumeParsedDataWhereUniqueInput
  }

  /**
   * ResumeParsedData findFirst
   */
  export type ResumeParsedDataFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * Filter, which ResumeParsedData to fetch.
     */
    where?: ResumeParsedDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeParsedData to fetch.
     */
    orderBy?: ResumeParsedDataOrderByWithRelationInput | ResumeParsedDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResumeParsedData.
     */
    cursor?: ResumeParsedDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeParsedData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeParsedData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeParsedData.
     */
    distinct?: ResumeParsedDataScalarFieldEnum | ResumeParsedDataScalarFieldEnum[]
  }

  /**
   * ResumeParsedData findFirstOrThrow
   */
  export type ResumeParsedDataFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * Filter, which ResumeParsedData to fetch.
     */
    where?: ResumeParsedDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeParsedData to fetch.
     */
    orderBy?: ResumeParsedDataOrderByWithRelationInput | ResumeParsedDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResumeParsedData.
     */
    cursor?: ResumeParsedDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeParsedData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeParsedData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeParsedData.
     */
    distinct?: ResumeParsedDataScalarFieldEnum | ResumeParsedDataScalarFieldEnum[]
  }

  /**
   * ResumeParsedData findMany
   */
  export type ResumeParsedDataFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * Filter, which ResumeParsedData to fetch.
     */
    where?: ResumeParsedDataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeParsedData to fetch.
     */
    orderBy?: ResumeParsedDataOrderByWithRelationInput | ResumeParsedDataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResumeParsedData.
     */
    cursor?: ResumeParsedDataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeParsedData from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeParsedData.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeParsedData.
     */
    distinct?: ResumeParsedDataScalarFieldEnum | ResumeParsedDataScalarFieldEnum[]
  }

  /**
   * ResumeParsedData create
   */
  export type ResumeParsedDataCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * The data needed to create a ResumeParsedData.
     */
    data: XOR<ResumeParsedDataCreateInput, ResumeParsedDataUncheckedCreateInput>
  }

  /**
   * ResumeParsedData createMany
   */
  export type ResumeParsedDataCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResumeParsedData.
     */
    data: ResumeParsedDataCreateManyInput | ResumeParsedDataCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResumeParsedData createManyAndReturn
   */
  export type ResumeParsedDataCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * The data used to create many ResumeParsedData.
     */
    data: ResumeParsedDataCreateManyInput | ResumeParsedDataCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResumeParsedData update
   */
  export type ResumeParsedDataUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * The data needed to update a ResumeParsedData.
     */
    data: XOR<ResumeParsedDataUpdateInput, ResumeParsedDataUncheckedUpdateInput>
    /**
     * Choose, which ResumeParsedData to update.
     */
    where: ResumeParsedDataWhereUniqueInput
  }

  /**
   * ResumeParsedData updateMany
   */
  export type ResumeParsedDataUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResumeParsedData.
     */
    data: XOR<ResumeParsedDataUpdateManyMutationInput, ResumeParsedDataUncheckedUpdateManyInput>
    /**
     * Filter which ResumeParsedData to update
     */
    where?: ResumeParsedDataWhereInput
    /**
     * Limit how many ResumeParsedData to update.
     */
    limit?: number
  }

  /**
   * ResumeParsedData updateManyAndReturn
   */
  export type ResumeParsedDataUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * The data used to update ResumeParsedData.
     */
    data: XOR<ResumeParsedDataUpdateManyMutationInput, ResumeParsedDataUncheckedUpdateManyInput>
    /**
     * Filter which ResumeParsedData to update
     */
    where?: ResumeParsedDataWhereInput
    /**
     * Limit how many ResumeParsedData to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResumeParsedData upsert
   */
  export type ResumeParsedDataUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * The filter to search for the ResumeParsedData to update in case it exists.
     */
    where: ResumeParsedDataWhereUniqueInput
    /**
     * In case the ResumeParsedData found by the `where` argument doesn't exist, create a new ResumeParsedData with this data.
     */
    create: XOR<ResumeParsedDataCreateInput, ResumeParsedDataUncheckedCreateInput>
    /**
     * In case the ResumeParsedData was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResumeParsedDataUpdateInput, ResumeParsedDataUncheckedUpdateInput>
  }

  /**
   * ResumeParsedData delete
   */
  export type ResumeParsedDataDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
    /**
     * Filter which ResumeParsedData to delete.
     */
    where: ResumeParsedDataWhereUniqueInput
  }

  /**
   * ResumeParsedData deleteMany
   */
  export type ResumeParsedDataDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResumeParsedData to delete
     */
    where?: ResumeParsedDataWhereInput
    /**
     * Limit how many ResumeParsedData to delete.
     */
    limit?: number
  }

  /**
   * ResumeParsedData without action
   */
  export type ResumeParsedDataDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeParsedData
     */
    select?: ResumeParsedDataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeParsedData
     */
    omit?: ResumeParsedDataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeParsedDataInclude<ExtArgs> | null
  }


  /**
   * Model PortfolioTemplate
   */

  export type AggregatePortfolioTemplate = {
    _count: PortfolioTemplateCountAggregateOutputType | null
    _min: PortfolioTemplateMinAggregateOutputType | null
    _max: PortfolioTemplateMaxAggregateOutputType | null
  }

  export type PortfolioTemplateMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    previewUrl: string | null
    description: string | null
    isPremium: boolean | null
    createdAt: Date | null
  }

  export type PortfolioTemplateMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    previewUrl: string | null
    description: string | null
    isPremium: boolean | null
    createdAt: Date | null
  }

  export type PortfolioTemplateCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    previewUrl: number
    description: number
    isPremium: number
    createdAt: number
    _all: number
  }


  export type PortfolioTemplateMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    previewUrl?: true
    description?: true
    isPremium?: true
    createdAt?: true
  }

  export type PortfolioTemplateMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    previewUrl?: true
    description?: true
    isPremium?: true
    createdAt?: true
  }

  export type PortfolioTemplateCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    previewUrl?: true
    description?: true
    isPremium?: true
    createdAt?: true
    _all?: true
  }

  export type PortfolioTemplateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioTemplate to aggregate.
     */
    where?: PortfolioTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplates to fetch.
     */
    orderBy?: PortfolioTemplateOrderByWithRelationInput | PortfolioTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PortfolioTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PortfolioTemplates
    **/
    _count?: true | PortfolioTemplateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PortfolioTemplateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PortfolioTemplateMaxAggregateInputType
  }

  export type GetPortfolioTemplateAggregateType<T extends PortfolioTemplateAggregateArgs> = {
        [P in keyof T & keyof AggregatePortfolioTemplate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePortfolioTemplate[P]>
      : GetScalarType<T[P], AggregatePortfolioTemplate[P]>
  }




  export type PortfolioTemplateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioTemplateWhereInput
    orderBy?: PortfolioTemplateOrderByWithAggregationInput | PortfolioTemplateOrderByWithAggregationInput[]
    by: PortfolioTemplateScalarFieldEnum[] | PortfolioTemplateScalarFieldEnum
    having?: PortfolioTemplateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PortfolioTemplateCountAggregateInputType | true
    _min?: PortfolioTemplateMinAggregateInputType
    _max?: PortfolioTemplateMaxAggregateInputType
  }

  export type PortfolioTemplateGroupByOutputType = {
    id: string
    name: string
    slug: string
    previewUrl: string
    description: string | null
    isPremium: boolean
    createdAt: Date
    _count: PortfolioTemplateCountAggregateOutputType | null
    _min: PortfolioTemplateMinAggregateOutputType | null
    _max: PortfolioTemplateMaxAggregateOutputType | null
  }

  type GetPortfolioTemplateGroupByPayload<T extends PortfolioTemplateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PortfolioTemplateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PortfolioTemplateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PortfolioTemplateGroupByOutputType[P]>
            : GetScalarType<T[P], PortfolioTemplateGroupByOutputType[P]>
        }
      >
    >


  export type PortfolioTemplateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    previewUrl?: boolean
    description?: boolean
    isPremium?: boolean
    createdAt?: boolean
    portfolios?: boolean | PortfolioTemplate$portfoliosArgs<ExtArgs>
    tags?: boolean | PortfolioTemplate$tagsArgs<ExtArgs>
    _count?: boolean | PortfolioTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioTemplate"]>

  export type PortfolioTemplateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    previewUrl?: boolean
    description?: boolean
    isPremium?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["portfolioTemplate"]>

  export type PortfolioTemplateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    previewUrl?: boolean
    description?: boolean
    isPremium?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["portfolioTemplate"]>

  export type PortfolioTemplateSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    previewUrl?: boolean
    description?: boolean
    isPremium?: boolean
    createdAt?: boolean
  }

  export type PortfolioTemplateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "previewUrl" | "description" | "isPremium" | "createdAt", ExtArgs["result"]["portfolioTemplate"]>
  export type PortfolioTemplateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolios?: boolean | PortfolioTemplate$portfoliosArgs<ExtArgs>
    tags?: boolean | PortfolioTemplate$tagsArgs<ExtArgs>
    _count?: boolean | PortfolioTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PortfolioTemplateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PortfolioTemplateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PortfolioTemplatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PortfolioTemplate"
    objects: {
      portfolios: Prisma.$PortfolioPayload<ExtArgs>[]
      tags: Prisma.$PortfolioTemplateTagPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
      previewUrl: string
      description: string | null
      isPremium: boolean
      createdAt: Date
    }, ExtArgs["result"]["portfolioTemplate"]>
    composites: {}
  }

  type PortfolioTemplateGetPayload<S extends boolean | null | undefined | PortfolioTemplateDefaultArgs> = $Result.GetResult<Prisma.$PortfolioTemplatePayload, S>

  type PortfolioTemplateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PortfolioTemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PortfolioTemplateCountAggregateInputType | true
    }

  export interface PortfolioTemplateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PortfolioTemplate'], meta: { name: 'PortfolioTemplate' } }
    /**
     * Find zero or one PortfolioTemplate that matches the filter.
     * @param {PortfolioTemplateFindUniqueArgs} args - Arguments to find a PortfolioTemplate
     * @example
     * // Get one PortfolioTemplate
     * const portfolioTemplate = await prisma.portfolioTemplate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PortfolioTemplateFindUniqueArgs>(args: SelectSubset<T, PortfolioTemplateFindUniqueArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PortfolioTemplate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PortfolioTemplateFindUniqueOrThrowArgs} args - Arguments to find a PortfolioTemplate
     * @example
     * // Get one PortfolioTemplate
     * const portfolioTemplate = await prisma.portfolioTemplate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PortfolioTemplateFindUniqueOrThrowArgs>(args: SelectSubset<T, PortfolioTemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioTemplate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateFindFirstArgs} args - Arguments to find a PortfolioTemplate
     * @example
     * // Get one PortfolioTemplate
     * const portfolioTemplate = await prisma.portfolioTemplate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PortfolioTemplateFindFirstArgs>(args?: SelectSubset<T, PortfolioTemplateFindFirstArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioTemplate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateFindFirstOrThrowArgs} args - Arguments to find a PortfolioTemplate
     * @example
     * // Get one PortfolioTemplate
     * const portfolioTemplate = await prisma.portfolioTemplate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PortfolioTemplateFindFirstOrThrowArgs>(args?: SelectSubset<T, PortfolioTemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PortfolioTemplates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PortfolioTemplates
     * const portfolioTemplates = await prisma.portfolioTemplate.findMany()
     * 
     * // Get first 10 PortfolioTemplates
     * const portfolioTemplates = await prisma.portfolioTemplate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const portfolioTemplateWithIdOnly = await prisma.portfolioTemplate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PortfolioTemplateFindManyArgs>(args?: SelectSubset<T, PortfolioTemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PortfolioTemplate.
     * @param {PortfolioTemplateCreateArgs} args - Arguments to create a PortfolioTemplate.
     * @example
     * // Create one PortfolioTemplate
     * const PortfolioTemplate = await prisma.portfolioTemplate.create({
     *   data: {
     *     // ... data to create a PortfolioTemplate
     *   }
     * })
     * 
     */
    create<T extends PortfolioTemplateCreateArgs>(args: SelectSubset<T, PortfolioTemplateCreateArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PortfolioTemplates.
     * @param {PortfolioTemplateCreateManyArgs} args - Arguments to create many PortfolioTemplates.
     * @example
     * // Create many PortfolioTemplates
     * const portfolioTemplate = await prisma.portfolioTemplate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PortfolioTemplateCreateManyArgs>(args?: SelectSubset<T, PortfolioTemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PortfolioTemplates and returns the data saved in the database.
     * @param {PortfolioTemplateCreateManyAndReturnArgs} args - Arguments to create many PortfolioTemplates.
     * @example
     * // Create many PortfolioTemplates
     * const portfolioTemplate = await prisma.portfolioTemplate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PortfolioTemplates and only return the `id`
     * const portfolioTemplateWithIdOnly = await prisma.portfolioTemplate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PortfolioTemplateCreateManyAndReturnArgs>(args?: SelectSubset<T, PortfolioTemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PortfolioTemplate.
     * @param {PortfolioTemplateDeleteArgs} args - Arguments to delete one PortfolioTemplate.
     * @example
     * // Delete one PortfolioTemplate
     * const PortfolioTemplate = await prisma.portfolioTemplate.delete({
     *   where: {
     *     // ... filter to delete one PortfolioTemplate
     *   }
     * })
     * 
     */
    delete<T extends PortfolioTemplateDeleteArgs>(args: SelectSubset<T, PortfolioTemplateDeleteArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PortfolioTemplate.
     * @param {PortfolioTemplateUpdateArgs} args - Arguments to update one PortfolioTemplate.
     * @example
     * // Update one PortfolioTemplate
     * const portfolioTemplate = await prisma.portfolioTemplate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PortfolioTemplateUpdateArgs>(args: SelectSubset<T, PortfolioTemplateUpdateArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PortfolioTemplates.
     * @param {PortfolioTemplateDeleteManyArgs} args - Arguments to filter PortfolioTemplates to delete.
     * @example
     * // Delete a few PortfolioTemplates
     * const { count } = await prisma.portfolioTemplate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PortfolioTemplateDeleteManyArgs>(args?: SelectSubset<T, PortfolioTemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PortfolioTemplates
     * const portfolioTemplate = await prisma.portfolioTemplate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PortfolioTemplateUpdateManyArgs>(args: SelectSubset<T, PortfolioTemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioTemplates and returns the data updated in the database.
     * @param {PortfolioTemplateUpdateManyAndReturnArgs} args - Arguments to update many PortfolioTemplates.
     * @example
     * // Update many PortfolioTemplates
     * const portfolioTemplate = await prisma.portfolioTemplate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PortfolioTemplates and only return the `id`
     * const portfolioTemplateWithIdOnly = await prisma.portfolioTemplate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PortfolioTemplateUpdateManyAndReturnArgs>(args: SelectSubset<T, PortfolioTemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PortfolioTemplate.
     * @param {PortfolioTemplateUpsertArgs} args - Arguments to update or create a PortfolioTemplate.
     * @example
     * // Update or create a PortfolioTemplate
     * const portfolioTemplate = await prisma.portfolioTemplate.upsert({
     *   create: {
     *     // ... data to create a PortfolioTemplate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PortfolioTemplate we want to update
     *   }
     * })
     */
    upsert<T extends PortfolioTemplateUpsertArgs>(args: SelectSubset<T, PortfolioTemplateUpsertArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PortfolioTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateCountArgs} args - Arguments to filter PortfolioTemplates to count.
     * @example
     * // Count the number of PortfolioTemplates
     * const count = await prisma.portfolioTemplate.count({
     *   where: {
     *     // ... the filter for the PortfolioTemplates we want to count
     *   }
     * })
    **/
    count<T extends PortfolioTemplateCountArgs>(
      args?: Subset<T, PortfolioTemplateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PortfolioTemplateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PortfolioTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PortfolioTemplateAggregateArgs>(args: Subset<T, PortfolioTemplateAggregateArgs>): Prisma.PrismaPromise<GetPortfolioTemplateAggregateType<T>>

    /**
     * Group by PortfolioTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PortfolioTemplateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PortfolioTemplateGroupByArgs['orderBy'] }
        : { orderBy?: PortfolioTemplateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PortfolioTemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPortfolioTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PortfolioTemplate model
   */
  readonly fields: PortfolioTemplateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PortfolioTemplate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PortfolioTemplateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    portfolios<T extends PortfolioTemplate$portfoliosArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioTemplate$portfoliosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tags<T extends PortfolioTemplate$tagsArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioTemplate$tagsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PortfolioTemplate model
   */
  interface PortfolioTemplateFieldRefs {
    readonly id: FieldRef<"PortfolioTemplate", 'String'>
    readonly name: FieldRef<"PortfolioTemplate", 'String'>
    readonly slug: FieldRef<"PortfolioTemplate", 'String'>
    readonly previewUrl: FieldRef<"PortfolioTemplate", 'String'>
    readonly description: FieldRef<"PortfolioTemplate", 'String'>
    readonly isPremium: FieldRef<"PortfolioTemplate", 'Boolean'>
    readonly createdAt: FieldRef<"PortfolioTemplate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PortfolioTemplate findUnique
   */
  export type PortfolioTemplateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplate to fetch.
     */
    where: PortfolioTemplateWhereUniqueInput
  }

  /**
   * PortfolioTemplate findUniqueOrThrow
   */
  export type PortfolioTemplateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplate to fetch.
     */
    where: PortfolioTemplateWhereUniqueInput
  }

  /**
   * PortfolioTemplate findFirst
   */
  export type PortfolioTemplateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplate to fetch.
     */
    where?: PortfolioTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplates to fetch.
     */
    orderBy?: PortfolioTemplateOrderByWithRelationInput | PortfolioTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioTemplates.
     */
    cursor?: PortfolioTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioTemplates.
     */
    distinct?: PortfolioTemplateScalarFieldEnum | PortfolioTemplateScalarFieldEnum[]
  }

  /**
   * PortfolioTemplate findFirstOrThrow
   */
  export type PortfolioTemplateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplate to fetch.
     */
    where?: PortfolioTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplates to fetch.
     */
    orderBy?: PortfolioTemplateOrderByWithRelationInput | PortfolioTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioTemplates.
     */
    cursor?: PortfolioTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioTemplates.
     */
    distinct?: PortfolioTemplateScalarFieldEnum | PortfolioTemplateScalarFieldEnum[]
  }

  /**
   * PortfolioTemplate findMany
   */
  export type PortfolioTemplateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplates to fetch.
     */
    where?: PortfolioTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplates to fetch.
     */
    orderBy?: PortfolioTemplateOrderByWithRelationInput | PortfolioTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PortfolioTemplates.
     */
    cursor?: PortfolioTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioTemplates.
     */
    distinct?: PortfolioTemplateScalarFieldEnum | PortfolioTemplateScalarFieldEnum[]
  }

  /**
   * PortfolioTemplate create
   */
  export type PortfolioTemplateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * The data needed to create a PortfolioTemplate.
     */
    data: XOR<PortfolioTemplateCreateInput, PortfolioTemplateUncheckedCreateInput>
  }

  /**
   * PortfolioTemplate createMany
   */
  export type PortfolioTemplateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PortfolioTemplates.
     */
    data: PortfolioTemplateCreateManyInput | PortfolioTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PortfolioTemplate createManyAndReturn
   */
  export type PortfolioTemplateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * The data used to create many PortfolioTemplates.
     */
    data: PortfolioTemplateCreateManyInput | PortfolioTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PortfolioTemplate update
   */
  export type PortfolioTemplateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * The data needed to update a PortfolioTemplate.
     */
    data: XOR<PortfolioTemplateUpdateInput, PortfolioTemplateUncheckedUpdateInput>
    /**
     * Choose, which PortfolioTemplate to update.
     */
    where: PortfolioTemplateWhereUniqueInput
  }

  /**
   * PortfolioTemplate updateMany
   */
  export type PortfolioTemplateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PortfolioTemplates.
     */
    data: XOR<PortfolioTemplateUpdateManyMutationInput, PortfolioTemplateUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioTemplates to update
     */
    where?: PortfolioTemplateWhereInput
    /**
     * Limit how many PortfolioTemplates to update.
     */
    limit?: number
  }

  /**
   * PortfolioTemplate updateManyAndReturn
   */
  export type PortfolioTemplateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * The data used to update PortfolioTemplates.
     */
    data: XOR<PortfolioTemplateUpdateManyMutationInput, PortfolioTemplateUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioTemplates to update
     */
    where?: PortfolioTemplateWhereInput
    /**
     * Limit how many PortfolioTemplates to update.
     */
    limit?: number
  }

  /**
   * PortfolioTemplate upsert
   */
  export type PortfolioTemplateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * The filter to search for the PortfolioTemplate to update in case it exists.
     */
    where: PortfolioTemplateWhereUniqueInput
    /**
     * In case the PortfolioTemplate found by the `where` argument doesn't exist, create a new PortfolioTemplate with this data.
     */
    create: XOR<PortfolioTemplateCreateInput, PortfolioTemplateUncheckedCreateInput>
    /**
     * In case the PortfolioTemplate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PortfolioTemplateUpdateInput, PortfolioTemplateUncheckedUpdateInput>
  }

  /**
   * PortfolioTemplate delete
   */
  export type PortfolioTemplateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
    /**
     * Filter which PortfolioTemplate to delete.
     */
    where: PortfolioTemplateWhereUniqueInput
  }

  /**
   * PortfolioTemplate deleteMany
   */
  export type PortfolioTemplateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioTemplates to delete
     */
    where?: PortfolioTemplateWhereInput
    /**
     * Limit how many PortfolioTemplates to delete.
     */
    limit?: number
  }

  /**
   * PortfolioTemplate.portfolios
   */
  export type PortfolioTemplate$portfoliosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    where?: PortfolioWhereInput
    orderBy?: PortfolioOrderByWithRelationInput | PortfolioOrderByWithRelationInput[]
    cursor?: PortfolioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PortfolioScalarFieldEnum | PortfolioScalarFieldEnum[]
  }

  /**
   * PortfolioTemplate.tags
   */
  export type PortfolioTemplate$tagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    where?: PortfolioTemplateTagWhereInput
    orderBy?: PortfolioTemplateTagOrderByWithRelationInput | PortfolioTemplateTagOrderByWithRelationInput[]
    cursor?: PortfolioTemplateTagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PortfolioTemplateTagScalarFieldEnum | PortfolioTemplateTagScalarFieldEnum[]
  }

  /**
   * PortfolioTemplate without action
   */
  export type PortfolioTemplateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplate
     */
    select?: PortfolioTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplate
     */
    omit?: PortfolioTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateInclude<ExtArgs> | null
  }


  /**
   * Model Tag
   */

  export type AggregateTag = {
    _count: TagCountAggregateOutputType | null
    _min: TagMinAggregateOutputType | null
    _max: TagMaxAggregateOutputType | null
  }

  export type TagMinAggregateOutputType = {
    id: string | null
    name: string | null
  }

  export type TagMaxAggregateOutputType = {
    id: string | null
    name: string | null
  }

  export type TagCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type TagMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type TagMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type TagCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type TagAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tag to aggregate.
     */
    where?: TagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tags to fetch.
     */
    orderBy?: TagOrderByWithRelationInput | TagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tags
    **/
    _count?: true | TagCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TagMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TagMaxAggregateInputType
  }

  export type GetTagAggregateType<T extends TagAggregateArgs> = {
        [P in keyof T & keyof AggregateTag]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTag[P]>
      : GetScalarType<T[P], AggregateTag[P]>
  }




  export type TagGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TagWhereInput
    orderBy?: TagOrderByWithAggregationInput | TagOrderByWithAggregationInput[]
    by: TagScalarFieldEnum[] | TagScalarFieldEnum
    having?: TagScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TagCountAggregateInputType | true
    _min?: TagMinAggregateInputType
    _max?: TagMaxAggregateInputType
  }

  export type TagGroupByOutputType = {
    id: string
    name: string
    _count: TagCountAggregateOutputType | null
    _min: TagMinAggregateOutputType | null
    _max: TagMaxAggregateOutputType | null
  }

  type GetTagGroupByPayload<T extends TagGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TagGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TagGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TagGroupByOutputType[P]>
            : GetScalarType<T[P], TagGroupByOutputType[P]>
        }
      >
    >


  export type TagSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    templates?: boolean | Tag$templatesArgs<ExtArgs>
    _count?: boolean | TagCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tag"]>

  export type TagSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["tag"]>

  export type TagSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["tag"]>

  export type TagSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type TagOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["tag"]>
  export type TagInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    templates?: boolean | Tag$templatesArgs<ExtArgs>
    _count?: boolean | TagCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TagIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TagIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TagPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Tag"
    objects: {
      templates: Prisma.$PortfolioTemplateTagPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
    }, ExtArgs["result"]["tag"]>
    composites: {}
  }

  type TagGetPayload<S extends boolean | null | undefined | TagDefaultArgs> = $Result.GetResult<Prisma.$TagPayload, S>

  type TagCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TagFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TagCountAggregateInputType | true
    }

  export interface TagDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Tag'], meta: { name: 'Tag' } }
    /**
     * Find zero or one Tag that matches the filter.
     * @param {TagFindUniqueArgs} args - Arguments to find a Tag
     * @example
     * // Get one Tag
     * const tag = await prisma.tag.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TagFindUniqueArgs>(args: SelectSubset<T, TagFindUniqueArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tag that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TagFindUniqueOrThrowArgs} args - Arguments to find a Tag
     * @example
     * // Get one Tag
     * const tag = await prisma.tag.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TagFindUniqueOrThrowArgs>(args: SelectSubset<T, TagFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tag that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagFindFirstArgs} args - Arguments to find a Tag
     * @example
     * // Get one Tag
     * const tag = await prisma.tag.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TagFindFirstArgs>(args?: SelectSubset<T, TagFindFirstArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tag that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagFindFirstOrThrowArgs} args - Arguments to find a Tag
     * @example
     * // Get one Tag
     * const tag = await prisma.tag.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TagFindFirstOrThrowArgs>(args?: SelectSubset<T, TagFindFirstOrThrowArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tags that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tags
     * const tags = await prisma.tag.findMany()
     * 
     * // Get first 10 Tags
     * const tags = await prisma.tag.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tagWithIdOnly = await prisma.tag.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TagFindManyArgs>(args?: SelectSubset<T, TagFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tag.
     * @param {TagCreateArgs} args - Arguments to create a Tag.
     * @example
     * // Create one Tag
     * const Tag = await prisma.tag.create({
     *   data: {
     *     // ... data to create a Tag
     *   }
     * })
     * 
     */
    create<T extends TagCreateArgs>(args: SelectSubset<T, TagCreateArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tags.
     * @param {TagCreateManyArgs} args - Arguments to create many Tags.
     * @example
     * // Create many Tags
     * const tag = await prisma.tag.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TagCreateManyArgs>(args?: SelectSubset<T, TagCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tags and returns the data saved in the database.
     * @param {TagCreateManyAndReturnArgs} args - Arguments to create many Tags.
     * @example
     * // Create many Tags
     * const tag = await prisma.tag.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tags and only return the `id`
     * const tagWithIdOnly = await prisma.tag.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TagCreateManyAndReturnArgs>(args?: SelectSubset<T, TagCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Tag.
     * @param {TagDeleteArgs} args - Arguments to delete one Tag.
     * @example
     * // Delete one Tag
     * const Tag = await prisma.tag.delete({
     *   where: {
     *     // ... filter to delete one Tag
     *   }
     * })
     * 
     */
    delete<T extends TagDeleteArgs>(args: SelectSubset<T, TagDeleteArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tag.
     * @param {TagUpdateArgs} args - Arguments to update one Tag.
     * @example
     * // Update one Tag
     * const tag = await prisma.tag.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TagUpdateArgs>(args: SelectSubset<T, TagUpdateArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tags.
     * @param {TagDeleteManyArgs} args - Arguments to filter Tags to delete.
     * @example
     * // Delete a few Tags
     * const { count } = await prisma.tag.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TagDeleteManyArgs>(args?: SelectSubset<T, TagDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tags
     * const tag = await prisma.tag.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TagUpdateManyArgs>(args: SelectSubset<T, TagUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tags and returns the data updated in the database.
     * @param {TagUpdateManyAndReturnArgs} args - Arguments to update many Tags.
     * @example
     * // Update many Tags
     * const tag = await prisma.tag.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tags and only return the `id`
     * const tagWithIdOnly = await prisma.tag.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TagUpdateManyAndReturnArgs>(args: SelectSubset<T, TagUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Tag.
     * @param {TagUpsertArgs} args - Arguments to update or create a Tag.
     * @example
     * // Update or create a Tag
     * const tag = await prisma.tag.upsert({
     *   create: {
     *     // ... data to create a Tag
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tag we want to update
     *   }
     * })
     */
    upsert<T extends TagUpsertArgs>(args: SelectSubset<T, TagUpsertArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagCountArgs} args - Arguments to filter Tags to count.
     * @example
     * // Count the number of Tags
     * const count = await prisma.tag.count({
     *   where: {
     *     // ... the filter for the Tags we want to count
     *   }
     * })
    **/
    count<T extends TagCountArgs>(
      args?: Subset<T, TagCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TagCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TagAggregateArgs>(args: Subset<T, TagAggregateArgs>): Prisma.PrismaPromise<GetTagAggregateType<T>>

    /**
     * Group by Tag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TagGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TagGroupByArgs['orderBy'] }
        : { orderBy?: TagGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TagGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTagGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Tag model
   */
  readonly fields: TagFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Tag.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TagClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    templates<T extends Tag$templatesArgs<ExtArgs> = {}>(args?: Subset<T, Tag$templatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Tag model
   */
  interface TagFieldRefs {
    readonly id: FieldRef<"Tag", 'String'>
    readonly name: FieldRef<"Tag", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Tag findUnique
   */
  export type TagFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * Filter, which Tag to fetch.
     */
    where: TagWhereUniqueInput
  }

  /**
   * Tag findUniqueOrThrow
   */
  export type TagFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * Filter, which Tag to fetch.
     */
    where: TagWhereUniqueInput
  }

  /**
   * Tag findFirst
   */
  export type TagFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * Filter, which Tag to fetch.
     */
    where?: TagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tags to fetch.
     */
    orderBy?: TagOrderByWithRelationInput | TagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tags.
     */
    cursor?: TagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tags.
     */
    distinct?: TagScalarFieldEnum | TagScalarFieldEnum[]
  }

  /**
   * Tag findFirstOrThrow
   */
  export type TagFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * Filter, which Tag to fetch.
     */
    where?: TagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tags to fetch.
     */
    orderBy?: TagOrderByWithRelationInput | TagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tags.
     */
    cursor?: TagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tags.
     */
    distinct?: TagScalarFieldEnum | TagScalarFieldEnum[]
  }

  /**
   * Tag findMany
   */
  export type TagFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * Filter, which Tags to fetch.
     */
    where?: TagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tags to fetch.
     */
    orderBy?: TagOrderByWithRelationInput | TagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tags.
     */
    cursor?: TagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tags.
     */
    distinct?: TagScalarFieldEnum | TagScalarFieldEnum[]
  }

  /**
   * Tag create
   */
  export type TagCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * The data needed to create a Tag.
     */
    data: XOR<TagCreateInput, TagUncheckedCreateInput>
  }

  /**
   * Tag createMany
   */
  export type TagCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tags.
     */
    data: TagCreateManyInput | TagCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Tag createManyAndReturn
   */
  export type TagCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * The data used to create many Tags.
     */
    data: TagCreateManyInput | TagCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Tag update
   */
  export type TagUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * The data needed to update a Tag.
     */
    data: XOR<TagUpdateInput, TagUncheckedUpdateInput>
    /**
     * Choose, which Tag to update.
     */
    where: TagWhereUniqueInput
  }

  /**
   * Tag updateMany
   */
  export type TagUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tags.
     */
    data: XOR<TagUpdateManyMutationInput, TagUncheckedUpdateManyInput>
    /**
     * Filter which Tags to update
     */
    where?: TagWhereInput
    /**
     * Limit how many Tags to update.
     */
    limit?: number
  }

  /**
   * Tag updateManyAndReturn
   */
  export type TagUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * The data used to update Tags.
     */
    data: XOR<TagUpdateManyMutationInput, TagUncheckedUpdateManyInput>
    /**
     * Filter which Tags to update
     */
    where?: TagWhereInput
    /**
     * Limit how many Tags to update.
     */
    limit?: number
  }

  /**
   * Tag upsert
   */
  export type TagUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * The filter to search for the Tag to update in case it exists.
     */
    where: TagWhereUniqueInput
    /**
     * In case the Tag found by the `where` argument doesn't exist, create a new Tag with this data.
     */
    create: XOR<TagCreateInput, TagUncheckedCreateInput>
    /**
     * In case the Tag was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TagUpdateInput, TagUncheckedUpdateInput>
  }

  /**
   * Tag delete
   */
  export type TagDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
    /**
     * Filter which Tag to delete.
     */
    where: TagWhereUniqueInput
  }

  /**
   * Tag deleteMany
   */
  export type TagDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tags to delete
     */
    where?: TagWhereInput
    /**
     * Limit how many Tags to delete.
     */
    limit?: number
  }

  /**
   * Tag.templates
   */
  export type Tag$templatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    where?: PortfolioTemplateTagWhereInput
    orderBy?: PortfolioTemplateTagOrderByWithRelationInput | PortfolioTemplateTagOrderByWithRelationInput[]
    cursor?: PortfolioTemplateTagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PortfolioTemplateTagScalarFieldEnum | PortfolioTemplateTagScalarFieldEnum[]
  }

  /**
   * Tag without action
   */
  export type TagDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tag
     */
    select?: TagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tag
     */
    omit?: TagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TagInclude<ExtArgs> | null
  }


  /**
   * Model PortfolioTemplateTag
   */

  export type AggregatePortfolioTemplateTag = {
    _count: PortfolioTemplateTagCountAggregateOutputType | null
    _min: PortfolioTemplateTagMinAggregateOutputType | null
    _max: PortfolioTemplateTagMaxAggregateOutputType | null
  }

  export type PortfolioTemplateTagMinAggregateOutputType = {
    id: string | null
    portfolioTemplateId: string | null
    tagId: string | null
  }

  export type PortfolioTemplateTagMaxAggregateOutputType = {
    id: string | null
    portfolioTemplateId: string | null
    tagId: string | null
  }

  export type PortfolioTemplateTagCountAggregateOutputType = {
    id: number
    portfolioTemplateId: number
    tagId: number
    _all: number
  }


  export type PortfolioTemplateTagMinAggregateInputType = {
    id?: true
    portfolioTemplateId?: true
    tagId?: true
  }

  export type PortfolioTemplateTagMaxAggregateInputType = {
    id?: true
    portfolioTemplateId?: true
    tagId?: true
  }

  export type PortfolioTemplateTagCountAggregateInputType = {
    id?: true
    portfolioTemplateId?: true
    tagId?: true
    _all?: true
  }

  export type PortfolioTemplateTagAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioTemplateTag to aggregate.
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplateTags to fetch.
     */
    orderBy?: PortfolioTemplateTagOrderByWithRelationInput | PortfolioTemplateTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PortfolioTemplateTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplateTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplateTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PortfolioTemplateTags
    **/
    _count?: true | PortfolioTemplateTagCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PortfolioTemplateTagMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PortfolioTemplateTagMaxAggregateInputType
  }

  export type GetPortfolioTemplateTagAggregateType<T extends PortfolioTemplateTagAggregateArgs> = {
        [P in keyof T & keyof AggregatePortfolioTemplateTag]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePortfolioTemplateTag[P]>
      : GetScalarType<T[P], AggregatePortfolioTemplateTag[P]>
  }




  export type PortfolioTemplateTagGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioTemplateTagWhereInput
    orderBy?: PortfolioTemplateTagOrderByWithAggregationInput | PortfolioTemplateTagOrderByWithAggregationInput[]
    by: PortfolioTemplateTagScalarFieldEnum[] | PortfolioTemplateTagScalarFieldEnum
    having?: PortfolioTemplateTagScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PortfolioTemplateTagCountAggregateInputType | true
    _min?: PortfolioTemplateTagMinAggregateInputType
    _max?: PortfolioTemplateTagMaxAggregateInputType
  }

  export type PortfolioTemplateTagGroupByOutputType = {
    id: string
    portfolioTemplateId: string
    tagId: string
    _count: PortfolioTemplateTagCountAggregateOutputType | null
    _min: PortfolioTemplateTagMinAggregateOutputType | null
    _max: PortfolioTemplateTagMaxAggregateOutputType | null
  }

  type GetPortfolioTemplateTagGroupByPayload<T extends PortfolioTemplateTagGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PortfolioTemplateTagGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PortfolioTemplateTagGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PortfolioTemplateTagGroupByOutputType[P]>
            : GetScalarType<T[P], PortfolioTemplateTagGroupByOutputType[P]>
        }
      >
    >


  export type PortfolioTemplateTagSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioTemplateId?: boolean
    tagId?: boolean
    portfolioTemplate?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    tag?: boolean | TagDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioTemplateTag"]>

  export type PortfolioTemplateTagSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioTemplateId?: boolean
    tagId?: boolean
    portfolioTemplate?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    tag?: boolean | TagDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioTemplateTag"]>

  export type PortfolioTemplateTagSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioTemplateId?: boolean
    tagId?: boolean
    portfolioTemplate?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    tag?: boolean | TagDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioTemplateTag"]>

  export type PortfolioTemplateTagSelectScalar = {
    id?: boolean
    portfolioTemplateId?: boolean
    tagId?: boolean
  }

  export type PortfolioTemplateTagOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "portfolioTemplateId" | "tagId", ExtArgs["result"]["portfolioTemplateTag"]>
  export type PortfolioTemplateTagInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolioTemplate?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    tag?: boolean | TagDefaultArgs<ExtArgs>
  }
  export type PortfolioTemplateTagIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolioTemplate?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    tag?: boolean | TagDefaultArgs<ExtArgs>
  }
  export type PortfolioTemplateTagIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolioTemplate?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    tag?: boolean | TagDefaultArgs<ExtArgs>
  }

  export type $PortfolioTemplateTagPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PortfolioTemplateTag"
    objects: {
      portfolioTemplate: Prisma.$PortfolioTemplatePayload<ExtArgs>
      tag: Prisma.$TagPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      portfolioTemplateId: string
      tagId: string
    }, ExtArgs["result"]["portfolioTemplateTag"]>
    composites: {}
  }

  type PortfolioTemplateTagGetPayload<S extends boolean | null | undefined | PortfolioTemplateTagDefaultArgs> = $Result.GetResult<Prisma.$PortfolioTemplateTagPayload, S>

  type PortfolioTemplateTagCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PortfolioTemplateTagFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PortfolioTemplateTagCountAggregateInputType | true
    }

  export interface PortfolioTemplateTagDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PortfolioTemplateTag'], meta: { name: 'PortfolioTemplateTag' } }
    /**
     * Find zero or one PortfolioTemplateTag that matches the filter.
     * @param {PortfolioTemplateTagFindUniqueArgs} args - Arguments to find a PortfolioTemplateTag
     * @example
     * // Get one PortfolioTemplateTag
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PortfolioTemplateTagFindUniqueArgs>(args: SelectSubset<T, PortfolioTemplateTagFindUniqueArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PortfolioTemplateTag that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PortfolioTemplateTagFindUniqueOrThrowArgs} args - Arguments to find a PortfolioTemplateTag
     * @example
     * // Get one PortfolioTemplateTag
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PortfolioTemplateTagFindUniqueOrThrowArgs>(args: SelectSubset<T, PortfolioTemplateTagFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioTemplateTag that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagFindFirstArgs} args - Arguments to find a PortfolioTemplateTag
     * @example
     * // Get one PortfolioTemplateTag
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PortfolioTemplateTagFindFirstArgs>(args?: SelectSubset<T, PortfolioTemplateTagFindFirstArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioTemplateTag that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagFindFirstOrThrowArgs} args - Arguments to find a PortfolioTemplateTag
     * @example
     * // Get one PortfolioTemplateTag
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PortfolioTemplateTagFindFirstOrThrowArgs>(args?: SelectSubset<T, PortfolioTemplateTagFindFirstOrThrowArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PortfolioTemplateTags that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PortfolioTemplateTags
     * const portfolioTemplateTags = await prisma.portfolioTemplateTag.findMany()
     * 
     * // Get first 10 PortfolioTemplateTags
     * const portfolioTemplateTags = await prisma.portfolioTemplateTag.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const portfolioTemplateTagWithIdOnly = await prisma.portfolioTemplateTag.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PortfolioTemplateTagFindManyArgs>(args?: SelectSubset<T, PortfolioTemplateTagFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PortfolioTemplateTag.
     * @param {PortfolioTemplateTagCreateArgs} args - Arguments to create a PortfolioTemplateTag.
     * @example
     * // Create one PortfolioTemplateTag
     * const PortfolioTemplateTag = await prisma.portfolioTemplateTag.create({
     *   data: {
     *     // ... data to create a PortfolioTemplateTag
     *   }
     * })
     * 
     */
    create<T extends PortfolioTemplateTagCreateArgs>(args: SelectSubset<T, PortfolioTemplateTagCreateArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PortfolioTemplateTags.
     * @param {PortfolioTemplateTagCreateManyArgs} args - Arguments to create many PortfolioTemplateTags.
     * @example
     * // Create many PortfolioTemplateTags
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PortfolioTemplateTagCreateManyArgs>(args?: SelectSubset<T, PortfolioTemplateTagCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PortfolioTemplateTags and returns the data saved in the database.
     * @param {PortfolioTemplateTagCreateManyAndReturnArgs} args - Arguments to create many PortfolioTemplateTags.
     * @example
     * // Create many PortfolioTemplateTags
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PortfolioTemplateTags and only return the `id`
     * const portfolioTemplateTagWithIdOnly = await prisma.portfolioTemplateTag.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PortfolioTemplateTagCreateManyAndReturnArgs>(args?: SelectSubset<T, PortfolioTemplateTagCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PortfolioTemplateTag.
     * @param {PortfolioTemplateTagDeleteArgs} args - Arguments to delete one PortfolioTemplateTag.
     * @example
     * // Delete one PortfolioTemplateTag
     * const PortfolioTemplateTag = await prisma.portfolioTemplateTag.delete({
     *   where: {
     *     // ... filter to delete one PortfolioTemplateTag
     *   }
     * })
     * 
     */
    delete<T extends PortfolioTemplateTagDeleteArgs>(args: SelectSubset<T, PortfolioTemplateTagDeleteArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PortfolioTemplateTag.
     * @param {PortfolioTemplateTagUpdateArgs} args - Arguments to update one PortfolioTemplateTag.
     * @example
     * // Update one PortfolioTemplateTag
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PortfolioTemplateTagUpdateArgs>(args: SelectSubset<T, PortfolioTemplateTagUpdateArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PortfolioTemplateTags.
     * @param {PortfolioTemplateTagDeleteManyArgs} args - Arguments to filter PortfolioTemplateTags to delete.
     * @example
     * // Delete a few PortfolioTemplateTags
     * const { count } = await prisma.portfolioTemplateTag.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PortfolioTemplateTagDeleteManyArgs>(args?: SelectSubset<T, PortfolioTemplateTagDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioTemplateTags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PortfolioTemplateTags
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PortfolioTemplateTagUpdateManyArgs>(args: SelectSubset<T, PortfolioTemplateTagUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioTemplateTags and returns the data updated in the database.
     * @param {PortfolioTemplateTagUpdateManyAndReturnArgs} args - Arguments to update many PortfolioTemplateTags.
     * @example
     * // Update many PortfolioTemplateTags
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PortfolioTemplateTags and only return the `id`
     * const portfolioTemplateTagWithIdOnly = await prisma.portfolioTemplateTag.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PortfolioTemplateTagUpdateManyAndReturnArgs>(args: SelectSubset<T, PortfolioTemplateTagUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PortfolioTemplateTag.
     * @param {PortfolioTemplateTagUpsertArgs} args - Arguments to update or create a PortfolioTemplateTag.
     * @example
     * // Update or create a PortfolioTemplateTag
     * const portfolioTemplateTag = await prisma.portfolioTemplateTag.upsert({
     *   create: {
     *     // ... data to create a PortfolioTemplateTag
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PortfolioTemplateTag we want to update
     *   }
     * })
     */
    upsert<T extends PortfolioTemplateTagUpsertArgs>(args: SelectSubset<T, PortfolioTemplateTagUpsertArgs<ExtArgs>>): Prisma__PortfolioTemplateTagClient<$Result.GetResult<Prisma.$PortfolioTemplateTagPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PortfolioTemplateTags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagCountArgs} args - Arguments to filter PortfolioTemplateTags to count.
     * @example
     * // Count the number of PortfolioTemplateTags
     * const count = await prisma.portfolioTemplateTag.count({
     *   where: {
     *     // ... the filter for the PortfolioTemplateTags we want to count
     *   }
     * })
    **/
    count<T extends PortfolioTemplateTagCountArgs>(
      args?: Subset<T, PortfolioTemplateTagCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PortfolioTemplateTagCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PortfolioTemplateTag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PortfolioTemplateTagAggregateArgs>(args: Subset<T, PortfolioTemplateTagAggregateArgs>): Prisma.PrismaPromise<GetPortfolioTemplateTagAggregateType<T>>

    /**
     * Group by PortfolioTemplateTag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioTemplateTagGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PortfolioTemplateTagGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PortfolioTemplateTagGroupByArgs['orderBy'] }
        : { orderBy?: PortfolioTemplateTagGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PortfolioTemplateTagGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPortfolioTemplateTagGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PortfolioTemplateTag model
   */
  readonly fields: PortfolioTemplateTagFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PortfolioTemplateTag.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PortfolioTemplateTagClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    portfolioTemplate<T extends PortfolioTemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioTemplateDefaultArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tag<T extends TagDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TagDefaultArgs<ExtArgs>>): Prisma__TagClient<$Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PortfolioTemplateTag model
   */
  interface PortfolioTemplateTagFieldRefs {
    readonly id: FieldRef<"PortfolioTemplateTag", 'String'>
    readonly portfolioTemplateId: FieldRef<"PortfolioTemplateTag", 'String'>
    readonly tagId: FieldRef<"PortfolioTemplateTag", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PortfolioTemplateTag findUnique
   */
  export type PortfolioTemplateTagFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplateTag to fetch.
     */
    where: PortfolioTemplateTagWhereUniqueInput
  }

  /**
   * PortfolioTemplateTag findUniqueOrThrow
   */
  export type PortfolioTemplateTagFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplateTag to fetch.
     */
    where: PortfolioTemplateTagWhereUniqueInput
  }

  /**
   * PortfolioTemplateTag findFirst
   */
  export type PortfolioTemplateTagFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplateTag to fetch.
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplateTags to fetch.
     */
    orderBy?: PortfolioTemplateTagOrderByWithRelationInput | PortfolioTemplateTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioTemplateTags.
     */
    cursor?: PortfolioTemplateTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplateTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplateTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioTemplateTags.
     */
    distinct?: PortfolioTemplateTagScalarFieldEnum | PortfolioTemplateTagScalarFieldEnum[]
  }

  /**
   * PortfolioTemplateTag findFirstOrThrow
   */
  export type PortfolioTemplateTagFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplateTag to fetch.
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplateTags to fetch.
     */
    orderBy?: PortfolioTemplateTagOrderByWithRelationInput | PortfolioTemplateTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioTemplateTags.
     */
    cursor?: PortfolioTemplateTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplateTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplateTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioTemplateTags.
     */
    distinct?: PortfolioTemplateTagScalarFieldEnum | PortfolioTemplateTagScalarFieldEnum[]
  }

  /**
   * PortfolioTemplateTag findMany
   */
  export type PortfolioTemplateTagFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioTemplateTags to fetch.
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioTemplateTags to fetch.
     */
    orderBy?: PortfolioTemplateTagOrderByWithRelationInput | PortfolioTemplateTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PortfolioTemplateTags.
     */
    cursor?: PortfolioTemplateTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioTemplateTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioTemplateTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioTemplateTags.
     */
    distinct?: PortfolioTemplateTagScalarFieldEnum | PortfolioTemplateTagScalarFieldEnum[]
  }

  /**
   * PortfolioTemplateTag create
   */
  export type PortfolioTemplateTagCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * The data needed to create a PortfolioTemplateTag.
     */
    data: XOR<PortfolioTemplateTagCreateInput, PortfolioTemplateTagUncheckedCreateInput>
  }

  /**
   * PortfolioTemplateTag createMany
   */
  export type PortfolioTemplateTagCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PortfolioTemplateTags.
     */
    data: PortfolioTemplateTagCreateManyInput | PortfolioTemplateTagCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PortfolioTemplateTag createManyAndReturn
   */
  export type PortfolioTemplateTagCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * The data used to create many PortfolioTemplateTags.
     */
    data: PortfolioTemplateTagCreateManyInput | PortfolioTemplateTagCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioTemplateTag update
   */
  export type PortfolioTemplateTagUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * The data needed to update a PortfolioTemplateTag.
     */
    data: XOR<PortfolioTemplateTagUpdateInput, PortfolioTemplateTagUncheckedUpdateInput>
    /**
     * Choose, which PortfolioTemplateTag to update.
     */
    where: PortfolioTemplateTagWhereUniqueInput
  }

  /**
   * PortfolioTemplateTag updateMany
   */
  export type PortfolioTemplateTagUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PortfolioTemplateTags.
     */
    data: XOR<PortfolioTemplateTagUpdateManyMutationInput, PortfolioTemplateTagUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioTemplateTags to update
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * Limit how many PortfolioTemplateTags to update.
     */
    limit?: number
  }

  /**
   * PortfolioTemplateTag updateManyAndReturn
   */
  export type PortfolioTemplateTagUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * The data used to update PortfolioTemplateTags.
     */
    data: XOR<PortfolioTemplateTagUpdateManyMutationInput, PortfolioTemplateTagUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioTemplateTags to update
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * Limit how many PortfolioTemplateTags to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioTemplateTag upsert
   */
  export type PortfolioTemplateTagUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * The filter to search for the PortfolioTemplateTag to update in case it exists.
     */
    where: PortfolioTemplateTagWhereUniqueInput
    /**
     * In case the PortfolioTemplateTag found by the `where` argument doesn't exist, create a new PortfolioTemplateTag with this data.
     */
    create: XOR<PortfolioTemplateTagCreateInput, PortfolioTemplateTagUncheckedCreateInput>
    /**
     * In case the PortfolioTemplateTag was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PortfolioTemplateTagUpdateInput, PortfolioTemplateTagUncheckedUpdateInput>
  }

  /**
   * PortfolioTemplateTag delete
   */
  export type PortfolioTemplateTagDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
    /**
     * Filter which PortfolioTemplateTag to delete.
     */
    where: PortfolioTemplateTagWhereUniqueInput
  }

  /**
   * PortfolioTemplateTag deleteMany
   */
  export type PortfolioTemplateTagDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioTemplateTags to delete
     */
    where?: PortfolioTemplateTagWhereInput
    /**
     * Limit how many PortfolioTemplateTags to delete.
     */
    limit?: number
  }

  /**
   * PortfolioTemplateTag without action
   */
  export type PortfolioTemplateTagDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioTemplateTag
     */
    select?: PortfolioTemplateTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioTemplateTag
     */
    omit?: PortfolioTemplateTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioTemplateTagInclude<ExtArgs> | null
  }


  /**
   * Model Portfolio
   */

  export type AggregatePortfolio = {
    _count: PortfolioCountAggregateOutputType | null
    _min: PortfolioMinAggregateOutputType | null
    _max: PortfolioMaxAggregateOutputType | null
  }

  export type PortfolioMinAggregateOutputType = {
    id: string | null
    userId: string | null
    templateId: string | null
    title: string | null
    status: $Enums.PortfolioStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PortfolioMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    templateId: string | null
    title: string | null
    status: $Enums.PortfolioStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PortfolioCountAggregateOutputType = {
    id: number
    userId: number
    templateId: number
    title: number
    dataSnapshot: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PortfolioMinAggregateInputType = {
    id?: true
    userId?: true
    templateId?: true
    title?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PortfolioMaxAggregateInputType = {
    id?: true
    userId?: true
    templateId?: true
    title?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PortfolioCountAggregateInputType = {
    id?: true
    userId?: true
    templateId?: true
    title?: true
    dataSnapshot?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PortfolioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Portfolio to aggregate.
     */
    where?: PortfolioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Portfolios to fetch.
     */
    orderBy?: PortfolioOrderByWithRelationInput | PortfolioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PortfolioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Portfolios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Portfolios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Portfolios
    **/
    _count?: true | PortfolioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PortfolioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PortfolioMaxAggregateInputType
  }

  export type GetPortfolioAggregateType<T extends PortfolioAggregateArgs> = {
        [P in keyof T & keyof AggregatePortfolio]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePortfolio[P]>
      : GetScalarType<T[P], AggregatePortfolio[P]>
  }




  export type PortfolioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioWhereInput
    orderBy?: PortfolioOrderByWithAggregationInput | PortfolioOrderByWithAggregationInput[]
    by: PortfolioScalarFieldEnum[] | PortfolioScalarFieldEnum
    having?: PortfolioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PortfolioCountAggregateInputType | true
    _min?: PortfolioMinAggregateInputType
    _max?: PortfolioMaxAggregateInputType
  }

  export type PortfolioGroupByOutputType = {
    id: string
    userId: string
    templateId: string
    title: string
    dataSnapshot: JsonValue
    status: $Enums.PortfolioStatus
    createdAt: Date
    updatedAt: Date
    _count: PortfolioCountAggregateOutputType | null
    _min: PortfolioMinAggregateOutputType | null
    _max: PortfolioMaxAggregateOutputType | null
  }

  type GetPortfolioGroupByPayload<T extends PortfolioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PortfolioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PortfolioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PortfolioGroupByOutputType[P]>
            : GetScalarType<T[P], PortfolioGroupByOutputType[P]>
        }
      >
    >


  export type PortfolioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    templateId?: boolean
    title?: boolean
    dataSnapshot?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    sections?: boolean | Portfolio$sectionsArgs<ExtArgs>
    theme?: boolean | Portfolio$themeArgs<ExtArgs>
    public?: boolean | Portfolio$publicArgs<ExtArgs>
    _count?: boolean | PortfolioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolio"]>

  export type PortfolioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    templateId?: boolean
    title?: boolean
    dataSnapshot?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolio"]>

  export type PortfolioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    templateId?: boolean
    title?: boolean
    dataSnapshot?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolio"]>

  export type PortfolioSelectScalar = {
    id?: boolean
    userId?: boolean
    templateId?: boolean
    title?: boolean
    dataSnapshot?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PortfolioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "templateId" | "title" | "dataSnapshot" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["portfolio"]>
  export type PortfolioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
    sections?: boolean | Portfolio$sectionsArgs<ExtArgs>
    theme?: boolean | Portfolio$themeArgs<ExtArgs>
    public?: boolean | Portfolio$publicArgs<ExtArgs>
    _count?: boolean | PortfolioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PortfolioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
  }
  export type PortfolioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    template?: boolean | PortfolioTemplateDefaultArgs<ExtArgs>
  }

  export type $PortfolioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Portfolio"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      template: Prisma.$PortfolioTemplatePayload<ExtArgs>
      sections: Prisma.$PortfolioSectionConfigPayload<ExtArgs>[]
      theme: Prisma.$PortfolioThemeConfigPayload<ExtArgs> | null
      public: Prisma.$PortfolioPublicPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      templateId: string
      title: string
      dataSnapshot: Prisma.JsonValue
      status: $Enums.PortfolioStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["portfolio"]>
    composites: {}
  }

  type PortfolioGetPayload<S extends boolean | null | undefined | PortfolioDefaultArgs> = $Result.GetResult<Prisma.$PortfolioPayload, S>

  type PortfolioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PortfolioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PortfolioCountAggregateInputType | true
    }

  export interface PortfolioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Portfolio'], meta: { name: 'Portfolio' } }
    /**
     * Find zero or one Portfolio that matches the filter.
     * @param {PortfolioFindUniqueArgs} args - Arguments to find a Portfolio
     * @example
     * // Get one Portfolio
     * const portfolio = await prisma.portfolio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PortfolioFindUniqueArgs>(args: SelectSubset<T, PortfolioFindUniqueArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Portfolio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PortfolioFindUniqueOrThrowArgs} args - Arguments to find a Portfolio
     * @example
     * // Get one Portfolio
     * const portfolio = await prisma.portfolio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PortfolioFindUniqueOrThrowArgs>(args: SelectSubset<T, PortfolioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Portfolio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioFindFirstArgs} args - Arguments to find a Portfolio
     * @example
     * // Get one Portfolio
     * const portfolio = await prisma.portfolio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PortfolioFindFirstArgs>(args?: SelectSubset<T, PortfolioFindFirstArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Portfolio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioFindFirstOrThrowArgs} args - Arguments to find a Portfolio
     * @example
     * // Get one Portfolio
     * const portfolio = await prisma.portfolio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PortfolioFindFirstOrThrowArgs>(args?: SelectSubset<T, PortfolioFindFirstOrThrowArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Portfolios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Portfolios
     * const portfolios = await prisma.portfolio.findMany()
     * 
     * // Get first 10 Portfolios
     * const portfolios = await prisma.portfolio.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const portfolioWithIdOnly = await prisma.portfolio.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PortfolioFindManyArgs>(args?: SelectSubset<T, PortfolioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Portfolio.
     * @param {PortfolioCreateArgs} args - Arguments to create a Portfolio.
     * @example
     * // Create one Portfolio
     * const Portfolio = await prisma.portfolio.create({
     *   data: {
     *     // ... data to create a Portfolio
     *   }
     * })
     * 
     */
    create<T extends PortfolioCreateArgs>(args: SelectSubset<T, PortfolioCreateArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Portfolios.
     * @param {PortfolioCreateManyArgs} args - Arguments to create many Portfolios.
     * @example
     * // Create many Portfolios
     * const portfolio = await prisma.portfolio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PortfolioCreateManyArgs>(args?: SelectSubset<T, PortfolioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Portfolios and returns the data saved in the database.
     * @param {PortfolioCreateManyAndReturnArgs} args - Arguments to create many Portfolios.
     * @example
     * // Create many Portfolios
     * const portfolio = await prisma.portfolio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Portfolios and only return the `id`
     * const portfolioWithIdOnly = await prisma.portfolio.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PortfolioCreateManyAndReturnArgs>(args?: SelectSubset<T, PortfolioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Portfolio.
     * @param {PortfolioDeleteArgs} args - Arguments to delete one Portfolio.
     * @example
     * // Delete one Portfolio
     * const Portfolio = await prisma.portfolio.delete({
     *   where: {
     *     // ... filter to delete one Portfolio
     *   }
     * })
     * 
     */
    delete<T extends PortfolioDeleteArgs>(args: SelectSubset<T, PortfolioDeleteArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Portfolio.
     * @param {PortfolioUpdateArgs} args - Arguments to update one Portfolio.
     * @example
     * // Update one Portfolio
     * const portfolio = await prisma.portfolio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PortfolioUpdateArgs>(args: SelectSubset<T, PortfolioUpdateArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Portfolios.
     * @param {PortfolioDeleteManyArgs} args - Arguments to filter Portfolios to delete.
     * @example
     * // Delete a few Portfolios
     * const { count } = await prisma.portfolio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PortfolioDeleteManyArgs>(args?: SelectSubset<T, PortfolioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Portfolios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Portfolios
     * const portfolio = await prisma.portfolio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PortfolioUpdateManyArgs>(args: SelectSubset<T, PortfolioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Portfolios and returns the data updated in the database.
     * @param {PortfolioUpdateManyAndReturnArgs} args - Arguments to update many Portfolios.
     * @example
     * // Update many Portfolios
     * const portfolio = await prisma.portfolio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Portfolios and only return the `id`
     * const portfolioWithIdOnly = await prisma.portfolio.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PortfolioUpdateManyAndReturnArgs>(args: SelectSubset<T, PortfolioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Portfolio.
     * @param {PortfolioUpsertArgs} args - Arguments to update or create a Portfolio.
     * @example
     * // Update or create a Portfolio
     * const portfolio = await prisma.portfolio.upsert({
     *   create: {
     *     // ... data to create a Portfolio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Portfolio we want to update
     *   }
     * })
     */
    upsert<T extends PortfolioUpsertArgs>(args: SelectSubset<T, PortfolioUpsertArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Portfolios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioCountArgs} args - Arguments to filter Portfolios to count.
     * @example
     * // Count the number of Portfolios
     * const count = await prisma.portfolio.count({
     *   where: {
     *     // ... the filter for the Portfolios we want to count
     *   }
     * })
    **/
    count<T extends PortfolioCountArgs>(
      args?: Subset<T, PortfolioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PortfolioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Portfolio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PortfolioAggregateArgs>(args: Subset<T, PortfolioAggregateArgs>): Prisma.PrismaPromise<GetPortfolioAggregateType<T>>

    /**
     * Group by Portfolio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PortfolioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PortfolioGroupByArgs['orderBy'] }
        : { orderBy?: PortfolioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PortfolioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPortfolioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Portfolio model
   */
  readonly fields: PortfolioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Portfolio.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PortfolioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    template<T extends PortfolioTemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioTemplateDefaultArgs<ExtArgs>>): Prisma__PortfolioTemplateClient<$Result.GetResult<Prisma.$PortfolioTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    sections<T extends Portfolio$sectionsArgs<ExtArgs> = {}>(args?: Subset<T, Portfolio$sectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    theme<T extends Portfolio$themeArgs<ExtArgs> = {}>(args?: Subset<T, Portfolio$themeArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    public<T extends Portfolio$publicArgs<ExtArgs> = {}>(args?: Subset<T, Portfolio$publicArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Portfolio model
   */
  interface PortfolioFieldRefs {
    readonly id: FieldRef<"Portfolio", 'String'>
    readonly userId: FieldRef<"Portfolio", 'String'>
    readonly templateId: FieldRef<"Portfolio", 'String'>
    readonly title: FieldRef<"Portfolio", 'String'>
    readonly dataSnapshot: FieldRef<"Portfolio", 'Json'>
    readonly status: FieldRef<"Portfolio", 'PortfolioStatus'>
    readonly createdAt: FieldRef<"Portfolio", 'DateTime'>
    readonly updatedAt: FieldRef<"Portfolio", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Portfolio findUnique
   */
  export type PortfolioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * Filter, which Portfolio to fetch.
     */
    where: PortfolioWhereUniqueInput
  }

  /**
   * Portfolio findUniqueOrThrow
   */
  export type PortfolioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * Filter, which Portfolio to fetch.
     */
    where: PortfolioWhereUniqueInput
  }

  /**
   * Portfolio findFirst
   */
  export type PortfolioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * Filter, which Portfolio to fetch.
     */
    where?: PortfolioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Portfolios to fetch.
     */
    orderBy?: PortfolioOrderByWithRelationInput | PortfolioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Portfolios.
     */
    cursor?: PortfolioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Portfolios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Portfolios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Portfolios.
     */
    distinct?: PortfolioScalarFieldEnum | PortfolioScalarFieldEnum[]
  }

  /**
   * Portfolio findFirstOrThrow
   */
  export type PortfolioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * Filter, which Portfolio to fetch.
     */
    where?: PortfolioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Portfolios to fetch.
     */
    orderBy?: PortfolioOrderByWithRelationInput | PortfolioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Portfolios.
     */
    cursor?: PortfolioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Portfolios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Portfolios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Portfolios.
     */
    distinct?: PortfolioScalarFieldEnum | PortfolioScalarFieldEnum[]
  }

  /**
   * Portfolio findMany
   */
  export type PortfolioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * Filter, which Portfolios to fetch.
     */
    where?: PortfolioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Portfolios to fetch.
     */
    orderBy?: PortfolioOrderByWithRelationInput | PortfolioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Portfolios.
     */
    cursor?: PortfolioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Portfolios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Portfolios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Portfolios.
     */
    distinct?: PortfolioScalarFieldEnum | PortfolioScalarFieldEnum[]
  }

  /**
   * Portfolio create
   */
  export type PortfolioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * The data needed to create a Portfolio.
     */
    data: XOR<PortfolioCreateInput, PortfolioUncheckedCreateInput>
  }

  /**
   * Portfolio createMany
   */
  export type PortfolioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Portfolios.
     */
    data: PortfolioCreateManyInput | PortfolioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Portfolio createManyAndReturn
   */
  export type PortfolioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * The data used to create many Portfolios.
     */
    data: PortfolioCreateManyInput | PortfolioCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Portfolio update
   */
  export type PortfolioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * The data needed to update a Portfolio.
     */
    data: XOR<PortfolioUpdateInput, PortfolioUncheckedUpdateInput>
    /**
     * Choose, which Portfolio to update.
     */
    where: PortfolioWhereUniqueInput
  }

  /**
   * Portfolio updateMany
   */
  export type PortfolioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Portfolios.
     */
    data: XOR<PortfolioUpdateManyMutationInput, PortfolioUncheckedUpdateManyInput>
    /**
     * Filter which Portfolios to update
     */
    where?: PortfolioWhereInput
    /**
     * Limit how many Portfolios to update.
     */
    limit?: number
  }

  /**
   * Portfolio updateManyAndReturn
   */
  export type PortfolioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * The data used to update Portfolios.
     */
    data: XOR<PortfolioUpdateManyMutationInput, PortfolioUncheckedUpdateManyInput>
    /**
     * Filter which Portfolios to update
     */
    where?: PortfolioWhereInput
    /**
     * Limit how many Portfolios to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Portfolio upsert
   */
  export type PortfolioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * The filter to search for the Portfolio to update in case it exists.
     */
    where: PortfolioWhereUniqueInput
    /**
     * In case the Portfolio found by the `where` argument doesn't exist, create a new Portfolio with this data.
     */
    create: XOR<PortfolioCreateInput, PortfolioUncheckedCreateInput>
    /**
     * In case the Portfolio was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PortfolioUpdateInput, PortfolioUncheckedUpdateInput>
  }

  /**
   * Portfolio delete
   */
  export type PortfolioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
    /**
     * Filter which Portfolio to delete.
     */
    where: PortfolioWhereUniqueInput
  }

  /**
   * Portfolio deleteMany
   */
  export type PortfolioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Portfolios to delete
     */
    where?: PortfolioWhereInput
    /**
     * Limit how many Portfolios to delete.
     */
    limit?: number
  }

  /**
   * Portfolio.sections
   */
  export type Portfolio$sectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    where?: PortfolioSectionConfigWhereInput
    orderBy?: PortfolioSectionConfigOrderByWithRelationInput | PortfolioSectionConfigOrderByWithRelationInput[]
    cursor?: PortfolioSectionConfigWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PortfolioSectionConfigScalarFieldEnum | PortfolioSectionConfigScalarFieldEnum[]
  }

  /**
   * Portfolio.theme
   */
  export type Portfolio$themeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    where?: PortfolioThemeConfigWhereInput
  }

  /**
   * Portfolio.public
   */
  export type Portfolio$publicArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    where?: PortfolioPublicWhereInput
  }

  /**
   * Portfolio without action
   */
  export type PortfolioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Portfolio
     */
    select?: PortfolioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Portfolio
     */
    omit?: PortfolioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioInclude<ExtArgs> | null
  }


  /**
   * Model PortfolioSectionConfig
   */

  export type AggregatePortfolioSectionConfig = {
    _count: PortfolioSectionConfigCountAggregateOutputType | null
    _avg: PortfolioSectionConfigAvgAggregateOutputType | null
    _sum: PortfolioSectionConfigSumAggregateOutputType | null
    _min: PortfolioSectionConfigMinAggregateOutputType | null
    _max: PortfolioSectionConfigMaxAggregateOutputType | null
  }

  export type PortfolioSectionConfigAvgAggregateOutputType = {
    orderIndex: number | null
  }

  export type PortfolioSectionConfigSumAggregateOutputType = {
    orderIndex: number | null
  }

  export type PortfolioSectionConfigMinAggregateOutputType = {
    id: string | null
    portfolioId: string | null
    sectionKey: string | null
    orderIndex: number | null
    isVisible: boolean | null
  }

  export type PortfolioSectionConfigMaxAggregateOutputType = {
    id: string | null
    portfolioId: string | null
    sectionKey: string | null
    orderIndex: number | null
    isVisible: boolean | null
  }

  export type PortfolioSectionConfigCountAggregateOutputType = {
    id: number
    portfolioId: number
    sectionKey: number
    orderIndex: number
    isVisible: number
    _all: number
  }


  export type PortfolioSectionConfigAvgAggregateInputType = {
    orderIndex?: true
  }

  export type PortfolioSectionConfigSumAggregateInputType = {
    orderIndex?: true
  }

  export type PortfolioSectionConfigMinAggregateInputType = {
    id?: true
    portfolioId?: true
    sectionKey?: true
    orderIndex?: true
    isVisible?: true
  }

  export type PortfolioSectionConfigMaxAggregateInputType = {
    id?: true
    portfolioId?: true
    sectionKey?: true
    orderIndex?: true
    isVisible?: true
  }

  export type PortfolioSectionConfigCountAggregateInputType = {
    id?: true
    portfolioId?: true
    sectionKey?: true
    orderIndex?: true
    isVisible?: true
    _all?: true
  }

  export type PortfolioSectionConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioSectionConfig to aggregate.
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioSectionConfigs to fetch.
     */
    orderBy?: PortfolioSectionConfigOrderByWithRelationInput | PortfolioSectionConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PortfolioSectionConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioSectionConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioSectionConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PortfolioSectionConfigs
    **/
    _count?: true | PortfolioSectionConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PortfolioSectionConfigAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PortfolioSectionConfigSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PortfolioSectionConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PortfolioSectionConfigMaxAggregateInputType
  }

  export type GetPortfolioSectionConfigAggregateType<T extends PortfolioSectionConfigAggregateArgs> = {
        [P in keyof T & keyof AggregatePortfolioSectionConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePortfolioSectionConfig[P]>
      : GetScalarType<T[P], AggregatePortfolioSectionConfig[P]>
  }




  export type PortfolioSectionConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioSectionConfigWhereInput
    orderBy?: PortfolioSectionConfigOrderByWithAggregationInput | PortfolioSectionConfigOrderByWithAggregationInput[]
    by: PortfolioSectionConfigScalarFieldEnum[] | PortfolioSectionConfigScalarFieldEnum
    having?: PortfolioSectionConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PortfolioSectionConfigCountAggregateInputType | true
    _avg?: PortfolioSectionConfigAvgAggregateInputType
    _sum?: PortfolioSectionConfigSumAggregateInputType
    _min?: PortfolioSectionConfigMinAggregateInputType
    _max?: PortfolioSectionConfigMaxAggregateInputType
  }

  export type PortfolioSectionConfigGroupByOutputType = {
    id: string
    portfolioId: string
    sectionKey: string
    orderIndex: number
    isVisible: boolean
    _count: PortfolioSectionConfigCountAggregateOutputType | null
    _avg: PortfolioSectionConfigAvgAggregateOutputType | null
    _sum: PortfolioSectionConfigSumAggregateOutputType | null
    _min: PortfolioSectionConfigMinAggregateOutputType | null
    _max: PortfolioSectionConfigMaxAggregateOutputType | null
  }

  type GetPortfolioSectionConfigGroupByPayload<T extends PortfolioSectionConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PortfolioSectionConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PortfolioSectionConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PortfolioSectionConfigGroupByOutputType[P]>
            : GetScalarType<T[P], PortfolioSectionConfigGroupByOutputType[P]>
        }
      >
    >


  export type PortfolioSectionConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    sectionKey?: boolean
    orderIndex?: boolean
    isVisible?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioSectionConfig"]>

  export type PortfolioSectionConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    sectionKey?: boolean
    orderIndex?: boolean
    isVisible?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioSectionConfig"]>

  export type PortfolioSectionConfigSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    sectionKey?: boolean
    orderIndex?: boolean
    isVisible?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioSectionConfig"]>

  export type PortfolioSectionConfigSelectScalar = {
    id?: boolean
    portfolioId?: boolean
    sectionKey?: boolean
    orderIndex?: boolean
    isVisible?: boolean
  }

  export type PortfolioSectionConfigOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "portfolioId" | "sectionKey" | "orderIndex" | "isVisible", ExtArgs["result"]["portfolioSectionConfig"]>
  export type PortfolioSectionConfigInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }
  export type PortfolioSectionConfigIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }
  export type PortfolioSectionConfigIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }

  export type $PortfolioSectionConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PortfolioSectionConfig"
    objects: {
      portfolio: Prisma.$PortfolioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      portfolioId: string
      sectionKey: string
      orderIndex: number
      isVisible: boolean
    }, ExtArgs["result"]["portfolioSectionConfig"]>
    composites: {}
  }

  type PortfolioSectionConfigGetPayload<S extends boolean | null | undefined | PortfolioSectionConfigDefaultArgs> = $Result.GetResult<Prisma.$PortfolioSectionConfigPayload, S>

  type PortfolioSectionConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PortfolioSectionConfigFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PortfolioSectionConfigCountAggregateInputType | true
    }

  export interface PortfolioSectionConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PortfolioSectionConfig'], meta: { name: 'PortfolioSectionConfig' } }
    /**
     * Find zero or one PortfolioSectionConfig that matches the filter.
     * @param {PortfolioSectionConfigFindUniqueArgs} args - Arguments to find a PortfolioSectionConfig
     * @example
     * // Get one PortfolioSectionConfig
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PortfolioSectionConfigFindUniqueArgs>(args: SelectSubset<T, PortfolioSectionConfigFindUniqueArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PortfolioSectionConfig that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PortfolioSectionConfigFindUniqueOrThrowArgs} args - Arguments to find a PortfolioSectionConfig
     * @example
     * // Get one PortfolioSectionConfig
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PortfolioSectionConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, PortfolioSectionConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioSectionConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigFindFirstArgs} args - Arguments to find a PortfolioSectionConfig
     * @example
     * // Get one PortfolioSectionConfig
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PortfolioSectionConfigFindFirstArgs>(args?: SelectSubset<T, PortfolioSectionConfigFindFirstArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioSectionConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigFindFirstOrThrowArgs} args - Arguments to find a PortfolioSectionConfig
     * @example
     * // Get one PortfolioSectionConfig
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PortfolioSectionConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, PortfolioSectionConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PortfolioSectionConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PortfolioSectionConfigs
     * const portfolioSectionConfigs = await prisma.portfolioSectionConfig.findMany()
     * 
     * // Get first 10 PortfolioSectionConfigs
     * const portfolioSectionConfigs = await prisma.portfolioSectionConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const portfolioSectionConfigWithIdOnly = await prisma.portfolioSectionConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PortfolioSectionConfigFindManyArgs>(args?: SelectSubset<T, PortfolioSectionConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PortfolioSectionConfig.
     * @param {PortfolioSectionConfigCreateArgs} args - Arguments to create a PortfolioSectionConfig.
     * @example
     * // Create one PortfolioSectionConfig
     * const PortfolioSectionConfig = await prisma.portfolioSectionConfig.create({
     *   data: {
     *     // ... data to create a PortfolioSectionConfig
     *   }
     * })
     * 
     */
    create<T extends PortfolioSectionConfigCreateArgs>(args: SelectSubset<T, PortfolioSectionConfigCreateArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PortfolioSectionConfigs.
     * @param {PortfolioSectionConfigCreateManyArgs} args - Arguments to create many PortfolioSectionConfigs.
     * @example
     * // Create many PortfolioSectionConfigs
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PortfolioSectionConfigCreateManyArgs>(args?: SelectSubset<T, PortfolioSectionConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PortfolioSectionConfigs and returns the data saved in the database.
     * @param {PortfolioSectionConfigCreateManyAndReturnArgs} args - Arguments to create many PortfolioSectionConfigs.
     * @example
     * // Create many PortfolioSectionConfigs
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PortfolioSectionConfigs and only return the `id`
     * const portfolioSectionConfigWithIdOnly = await prisma.portfolioSectionConfig.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PortfolioSectionConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, PortfolioSectionConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PortfolioSectionConfig.
     * @param {PortfolioSectionConfigDeleteArgs} args - Arguments to delete one PortfolioSectionConfig.
     * @example
     * // Delete one PortfolioSectionConfig
     * const PortfolioSectionConfig = await prisma.portfolioSectionConfig.delete({
     *   where: {
     *     // ... filter to delete one PortfolioSectionConfig
     *   }
     * })
     * 
     */
    delete<T extends PortfolioSectionConfigDeleteArgs>(args: SelectSubset<T, PortfolioSectionConfigDeleteArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PortfolioSectionConfig.
     * @param {PortfolioSectionConfigUpdateArgs} args - Arguments to update one PortfolioSectionConfig.
     * @example
     * // Update one PortfolioSectionConfig
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PortfolioSectionConfigUpdateArgs>(args: SelectSubset<T, PortfolioSectionConfigUpdateArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PortfolioSectionConfigs.
     * @param {PortfolioSectionConfigDeleteManyArgs} args - Arguments to filter PortfolioSectionConfigs to delete.
     * @example
     * // Delete a few PortfolioSectionConfigs
     * const { count } = await prisma.portfolioSectionConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PortfolioSectionConfigDeleteManyArgs>(args?: SelectSubset<T, PortfolioSectionConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioSectionConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PortfolioSectionConfigs
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PortfolioSectionConfigUpdateManyArgs>(args: SelectSubset<T, PortfolioSectionConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioSectionConfigs and returns the data updated in the database.
     * @param {PortfolioSectionConfigUpdateManyAndReturnArgs} args - Arguments to update many PortfolioSectionConfigs.
     * @example
     * // Update many PortfolioSectionConfigs
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PortfolioSectionConfigs and only return the `id`
     * const portfolioSectionConfigWithIdOnly = await prisma.portfolioSectionConfig.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PortfolioSectionConfigUpdateManyAndReturnArgs>(args: SelectSubset<T, PortfolioSectionConfigUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PortfolioSectionConfig.
     * @param {PortfolioSectionConfigUpsertArgs} args - Arguments to update or create a PortfolioSectionConfig.
     * @example
     * // Update or create a PortfolioSectionConfig
     * const portfolioSectionConfig = await prisma.portfolioSectionConfig.upsert({
     *   create: {
     *     // ... data to create a PortfolioSectionConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PortfolioSectionConfig we want to update
     *   }
     * })
     */
    upsert<T extends PortfolioSectionConfigUpsertArgs>(args: SelectSubset<T, PortfolioSectionConfigUpsertArgs<ExtArgs>>): Prisma__PortfolioSectionConfigClient<$Result.GetResult<Prisma.$PortfolioSectionConfigPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PortfolioSectionConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigCountArgs} args - Arguments to filter PortfolioSectionConfigs to count.
     * @example
     * // Count the number of PortfolioSectionConfigs
     * const count = await prisma.portfolioSectionConfig.count({
     *   where: {
     *     // ... the filter for the PortfolioSectionConfigs we want to count
     *   }
     * })
    **/
    count<T extends PortfolioSectionConfigCountArgs>(
      args?: Subset<T, PortfolioSectionConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PortfolioSectionConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PortfolioSectionConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PortfolioSectionConfigAggregateArgs>(args: Subset<T, PortfolioSectionConfigAggregateArgs>): Prisma.PrismaPromise<GetPortfolioSectionConfigAggregateType<T>>

    /**
     * Group by PortfolioSectionConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioSectionConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PortfolioSectionConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PortfolioSectionConfigGroupByArgs['orderBy'] }
        : { orderBy?: PortfolioSectionConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PortfolioSectionConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPortfolioSectionConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PortfolioSectionConfig model
   */
  readonly fields: PortfolioSectionConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PortfolioSectionConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PortfolioSectionConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    portfolio<T extends PortfolioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioDefaultArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PortfolioSectionConfig model
   */
  interface PortfolioSectionConfigFieldRefs {
    readonly id: FieldRef<"PortfolioSectionConfig", 'String'>
    readonly portfolioId: FieldRef<"PortfolioSectionConfig", 'String'>
    readonly sectionKey: FieldRef<"PortfolioSectionConfig", 'String'>
    readonly orderIndex: FieldRef<"PortfolioSectionConfig", 'Int'>
    readonly isVisible: FieldRef<"PortfolioSectionConfig", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * PortfolioSectionConfig findUnique
   */
  export type PortfolioSectionConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioSectionConfig to fetch.
     */
    where: PortfolioSectionConfigWhereUniqueInput
  }

  /**
   * PortfolioSectionConfig findUniqueOrThrow
   */
  export type PortfolioSectionConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioSectionConfig to fetch.
     */
    where: PortfolioSectionConfigWhereUniqueInput
  }

  /**
   * PortfolioSectionConfig findFirst
   */
  export type PortfolioSectionConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioSectionConfig to fetch.
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioSectionConfigs to fetch.
     */
    orderBy?: PortfolioSectionConfigOrderByWithRelationInput | PortfolioSectionConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioSectionConfigs.
     */
    cursor?: PortfolioSectionConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioSectionConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioSectionConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioSectionConfigs.
     */
    distinct?: PortfolioSectionConfigScalarFieldEnum | PortfolioSectionConfigScalarFieldEnum[]
  }

  /**
   * PortfolioSectionConfig findFirstOrThrow
   */
  export type PortfolioSectionConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioSectionConfig to fetch.
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioSectionConfigs to fetch.
     */
    orderBy?: PortfolioSectionConfigOrderByWithRelationInput | PortfolioSectionConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioSectionConfigs.
     */
    cursor?: PortfolioSectionConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioSectionConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioSectionConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioSectionConfigs.
     */
    distinct?: PortfolioSectionConfigScalarFieldEnum | PortfolioSectionConfigScalarFieldEnum[]
  }

  /**
   * PortfolioSectionConfig findMany
   */
  export type PortfolioSectionConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioSectionConfigs to fetch.
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioSectionConfigs to fetch.
     */
    orderBy?: PortfolioSectionConfigOrderByWithRelationInput | PortfolioSectionConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PortfolioSectionConfigs.
     */
    cursor?: PortfolioSectionConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioSectionConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioSectionConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioSectionConfigs.
     */
    distinct?: PortfolioSectionConfigScalarFieldEnum | PortfolioSectionConfigScalarFieldEnum[]
  }

  /**
   * PortfolioSectionConfig create
   */
  export type PortfolioSectionConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * The data needed to create a PortfolioSectionConfig.
     */
    data: XOR<PortfolioSectionConfigCreateInput, PortfolioSectionConfigUncheckedCreateInput>
  }

  /**
   * PortfolioSectionConfig createMany
   */
  export type PortfolioSectionConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PortfolioSectionConfigs.
     */
    data: PortfolioSectionConfigCreateManyInput | PortfolioSectionConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PortfolioSectionConfig createManyAndReturn
   */
  export type PortfolioSectionConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * The data used to create many PortfolioSectionConfigs.
     */
    data: PortfolioSectionConfigCreateManyInput | PortfolioSectionConfigCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioSectionConfig update
   */
  export type PortfolioSectionConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * The data needed to update a PortfolioSectionConfig.
     */
    data: XOR<PortfolioSectionConfigUpdateInput, PortfolioSectionConfigUncheckedUpdateInput>
    /**
     * Choose, which PortfolioSectionConfig to update.
     */
    where: PortfolioSectionConfigWhereUniqueInput
  }

  /**
   * PortfolioSectionConfig updateMany
   */
  export type PortfolioSectionConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PortfolioSectionConfigs.
     */
    data: XOR<PortfolioSectionConfigUpdateManyMutationInput, PortfolioSectionConfigUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioSectionConfigs to update
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * Limit how many PortfolioSectionConfigs to update.
     */
    limit?: number
  }

  /**
   * PortfolioSectionConfig updateManyAndReturn
   */
  export type PortfolioSectionConfigUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * The data used to update PortfolioSectionConfigs.
     */
    data: XOR<PortfolioSectionConfigUpdateManyMutationInput, PortfolioSectionConfigUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioSectionConfigs to update
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * Limit how many PortfolioSectionConfigs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioSectionConfig upsert
   */
  export type PortfolioSectionConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * The filter to search for the PortfolioSectionConfig to update in case it exists.
     */
    where: PortfolioSectionConfigWhereUniqueInput
    /**
     * In case the PortfolioSectionConfig found by the `where` argument doesn't exist, create a new PortfolioSectionConfig with this data.
     */
    create: XOR<PortfolioSectionConfigCreateInput, PortfolioSectionConfigUncheckedCreateInput>
    /**
     * In case the PortfolioSectionConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PortfolioSectionConfigUpdateInput, PortfolioSectionConfigUncheckedUpdateInput>
  }

  /**
   * PortfolioSectionConfig delete
   */
  export type PortfolioSectionConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
    /**
     * Filter which PortfolioSectionConfig to delete.
     */
    where: PortfolioSectionConfigWhereUniqueInput
  }

  /**
   * PortfolioSectionConfig deleteMany
   */
  export type PortfolioSectionConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioSectionConfigs to delete
     */
    where?: PortfolioSectionConfigWhereInput
    /**
     * Limit how many PortfolioSectionConfigs to delete.
     */
    limit?: number
  }

  /**
   * PortfolioSectionConfig without action
   */
  export type PortfolioSectionConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioSectionConfig
     */
    select?: PortfolioSectionConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioSectionConfig
     */
    omit?: PortfolioSectionConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioSectionConfigInclude<ExtArgs> | null
  }


  /**
   * Model PortfolioThemeConfig
   */

  export type AggregatePortfolioThemeConfig = {
    _count: PortfolioThemeConfigCountAggregateOutputType | null
    _min: PortfolioThemeConfigMinAggregateOutputType | null
    _max: PortfolioThemeConfigMaxAggregateOutputType | null
  }

  export type PortfolioThemeConfigMinAggregateOutputType = {
    id: string | null
    portfolioId: string | null
    themeName: string | null
  }

  export type PortfolioThemeConfigMaxAggregateOutputType = {
    id: string | null
    portfolioId: string | null
    themeName: string | null
  }

  export type PortfolioThemeConfigCountAggregateOutputType = {
    id: number
    portfolioId: number
    themeName: number
    colors: number
    fonts: number
    layout: number
    _all: number
  }


  export type PortfolioThemeConfigMinAggregateInputType = {
    id?: true
    portfolioId?: true
    themeName?: true
  }

  export type PortfolioThemeConfigMaxAggregateInputType = {
    id?: true
    portfolioId?: true
    themeName?: true
  }

  export type PortfolioThemeConfigCountAggregateInputType = {
    id?: true
    portfolioId?: true
    themeName?: true
    colors?: true
    fonts?: true
    layout?: true
    _all?: true
  }

  export type PortfolioThemeConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioThemeConfig to aggregate.
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioThemeConfigs to fetch.
     */
    orderBy?: PortfolioThemeConfigOrderByWithRelationInput | PortfolioThemeConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PortfolioThemeConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioThemeConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioThemeConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PortfolioThemeConfigs
    **/
    _count?: true | PortfolioThemeConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PortfolioThemeConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PortfolioThemeConfigMaxAggregateInputType
  }

  export type GetPortfolioThemeConfigAggregateType<T extends PortfolioThemeConfigAggregateArgs> = {
        [P in keyof T & keyof AggregatePortfolioThemeConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePortfolioThemeConfig[P]>
      : GetScalarType<T[P], AggregatePortfolioThemeConfig[P]>
  }




  export type PortfolioThemeConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioThemeConfigWhereInput
    orderBy?: PortfolioThemeConfigOrderByWithAggregationInput | PortfolioThemeConfigOrderByWithAggregationInput[]
    by: PortfolioThemeConfigScalarFieldEnum[] | PortfolioThemeConfigScalarFieldEnum
    having?: PortfolioThemeConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PortfolioThemeConfigCountAggregateInputType | true
    _min?: PortfolioThemeConfigMinAggregateInputType
    _max?: PortfolioThemeConfigMaxAggregateInputType
  }

  export type PortfolioThemeConfigGroupByOutputType = {
    id: string
    portfolioId: string
    themeName: string
    colors: JsonValue
    fonts: JsonValue
    layout: JsonValue
    _count: PortfolioThemeConfigCountAggregateOutputType | null
    _min: PortfolioThemeConfigMinAggregateOutputType | null
    _max: PortfolioThemeConfigMaxAggregateOutputType | null
  }

  type GetPortfolioThemeConfigGroupByPayload<T extends PortfolioThemeConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PortfolioThemeConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PortfolioThemeConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PortfolioThemeConfigGroupByOutputType[P]>
            : GetScalarType<T[P], PortfolioThemeConfigGroupByOutputType[P]>
        }
      >
    >


  export type PortfolioThemeConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    themeName?: boolean
    colors?: boolean
    fonts?: boolean
    layout?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioThemeConfig"]>

  export type PortfolioThemeConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    themeName?: boolean
    colors?: boolean
    fonts?: boolean
    layout?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioThemeConfig"]>

  export type PortfolioThemeConfigSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    themeName?: boolean
    colors?: boolean
    fonts?: boolean
    layout?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioThemeConfig"]>

  export type PortfolioThemeConfigSelectScalar = {
    id?: boolean
    portfolioId?: boolean
    themeName?: boolean
    colors?: boolean
    fonts?: boolean
    layout?: boolean
  }

  export type PortfolioThemeConfigOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "portfolioId" | "themeName" | "colors" | "fonts" | "layout", ExtArgs["result"]["portfolioThemeConfig"]>
  export type PortfolioThemeConfigInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }
  export type PortfolioThemeConfigIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }
  export type PortfolioThemeConfigIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }

  export type $PortfolioThemeConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PortfolioThemeConfig"
    objects: {
      portfolio: Prisma.$PortfolioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      portfolioId: string
      themeName: string
      colors: Prisma.JsonValue
      fonts: Prisma.JsonValue
      layout: Prisma.JsonValue
    }, ExtArgs["result"]["portfolioThemeConfig"]>
    composites: {}
  }

  type PortfolioThemeConfigGetPayload<S extends boolean | null | undefined | PortfolioThemeConfigDefaultArgs> = $Result.GetResult<Prisma.$PortfolioThemeConfigPayload, S>

  type PortfolioThemeConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PortfolioThemeConfigFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PortfolioThemeConfigCountAggregateInputType | true
    }

  export interface PortfolioThemeConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PortfolioThemeConfig'], meta: { name: 'PortfolioThemeConfig' } }
    /**
     * Find zero or one PortfolioThemeConfig that matches the filter.
     * @param {PortfolioThemeConfigFindUniqueArgs} args - Arguments to find a PortfolioThemeConfig
     * @example
     * // Get one PortfolioThemeConfig
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PortfolioThemeConfigFindUniqueArgs>(args: SelectSubset<T, PortfolioThemeConfigFindUniqueArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PortfolioThemeConfig that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PortfolioThemeConfigFindUniqueOrThrowArgs} args - Arguments to find a PortfolioThemeConfig
     * @example
     * // Get one PortfolioThemeConfig
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PortfolioThemeConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, PortfolioThemeConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioThemeConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigFindFirstArgs} args - Arguments to find a PortfolioThemeConfig
     * @example
     * // Get one PortfolioThemeConfig
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PortfolioThemeConfigFindFirstArgs>(args?: SelectSubset<T, PortfolioThemeConfigFindFirstArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioThemeConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigFindFirstOrThrowArgs} args - Arguments to find a PortfolioThemeConfig
     * @example
     * // Get one PortfolioThemeConfig
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PortfolioThemeConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, PortfolioThemeConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PortfolioThemeConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PortfolioThemeConfigs
     * const portfolioThemeConfigs = await prisma.portfolioThemeConfig.findMany()
     * 
     * // Get first 10 PortfolioThemeConfigs
     * const portfolioThemeConfigs = await prisma.portfolioThemeConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const portfolioThemeConfigWithIdOnly = await prisma.portfolioThemeConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PortfolioThemeConfigFindManyArgs>(args?: SelectSubset<T, PortfolioThemeConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PortfolioThemeConfig.
     * @param {PortfolioThemeConfigCreateArgs} args - Arguments to create a PortfolioThemeConfig.
     * @example
     * // Create one PortfolioThemeConfig
     * const PortfolioThemeConfig = await prisma.portfolioThemeConfig.create({
     *   data: {
     *     // ... data to create a PortfolioThemeConfig
     *   }
     * })
     * 
     */
    create<T extends PortfolioThemeConfigCreateArgs>(args: SelectSubset<T, PortfolioThemeConfigCreateArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PortfolioThemeConfigs.
     * @param {PortfolioThemeConfigCreateManyArgs} args - Arguments to create many PortfolioThemeConfigs.
     * @example
     * // Create many PortfolioThemeConfigs
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PortfolioThemeConfigCreateManyArgs>(args?: SelectSubset<T, PortfolioThemeConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PortfolioThemeConfigs and returns the data saved in the database.
     * @param {PortfolioThemeConfigCreateManyAndReturnArgs} args - Arguments to create many PortfolioThemeConfigs.
     * @example
     * // Create many PortfolioThemeConfigs
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PortfolioThemeConfigs and only return the `id`
     * const portfolioThemeConfigWithIdOnly = await prisma.portfolioThemeConfig.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PortfolioThemeConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, PortfolioThemeConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PortfolioThemeConfig.
     * @param {PortfolioThemeConfigDeleteArgs} args - Arguments to delete one PortfolioThemeConfig.
     * @example
     * // Delete one PortfolioThemeConfig
     * const PortfolioThemeConfig = await prisma.portfolioThemeConfig.delete({
     *   where: {
     *     // ... filter to delete one PortfolioThemeConfig
     *   }
     * })
     * 
     */
    delete<T extends PortfolioThemeConfigDeleteArgs>(args: SelectSubset<T, PortfolioThemeConfigDeleteArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PortfolioThemeConfig.
     * @param {PortfolioThemeConfigUpdateArgs} args - Arguments to update one PortfolioThemeConfig.
     * @example
     * // Update one PortfolioThemeConfig
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PortfolioThemeConfigUpdateArgs>(args: SelectSubset<T, PortfolioThemeConfigUpdateArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PortfolioThemeConfigs.
     * @param {PortfolioThemeConfigDeleteManyArgs} args - Arguments to filter PortfolioThemeConfigs to delete.
     * @example
     * // Delete a few PortfolioThemeConfigs
     * const { count } = await prisma.portfolioThemeConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PortfolioThemeConfigDeleteManyArgs>(args?: SelectSubset<T, PortfolioThemeConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioThemeConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PortfolioThemeConfigs
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PortfolioThemeConfigUpdateManyArgs>(args: SelectSubset<T, PortfolioThemeConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioThemeConfigs and returns the data updated in the database.
     * @param {PortfolioThemeConfigUpdateManyAndReturnArgs} args - Arguments to update many PortfolioThemeConfigs.
     * @example
     * // Update many PortfolioThemeConfigs
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PortfolioThemeConfigs and only return the `id`
     * const portfolioThemeConfigWithIdOnly = await prisma.portfolioThemeConfig.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PortfolioThemeConfigUpdateManyAndReturnArgs>(args: SelectSubset<T, PortfolioThemeConfigUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PortfolioThemeConfig.
     * @param {PortfolioThemeConfigUpsertArgs} args - Arguments to update or create a PortfolioThemeConfig.
     * @example
     * // Update or create a PortfolioThemeConfig
     * const portfolioThemeConfig = await prisma.portfolioThemeConfig.upsert({
     *   create: {
     *     // ... data to create a PortfolioThemeConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PortfolioThemeConfig we want to update
     *   }
     * })
     */
    upsert<T extends PortfolioThemeConfigUpsertArgs>(args: SelectSubset<T, PortfolioThemeConfigUpsertArgs<ExtArgs>>): Prisma__PortfolioThemeConfigClient<$Result.GetResult<Prisma.$PortfolioThemeConfigPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PortfolioThemeConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigCountArgs} args - Arguments to filter PortfolioThemeConfigs to count.
     * @example
     * // Count the number of PortfolioThemeConfigs
     * const count = await prisma.portfolioThemeConfig.count({
     *   where: {
     *     // ... the filter for the PortfolioThemeConfigs we want to count
     *   }
     * })
    **/
    count<T extends PortfolioThemeConfigCountArgs>(
      args?: Subset<T, PortfolioThemeConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PortfolioThemeConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PortfolioThemeConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PortfolioThemeConfigAggregateArgs>(args: Subset<T, PortfolioThemeConfigAggregateArgs>): Prisma.PrismaPromise<GetPortfolioThemeConfigAggregateType<T>>

    /**
     * Group by PortfolioThemeConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioThemeConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PortfolioThemeConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PortfolioThemeConfigGroupByArgs['orderBy'] }
        : { orderBy?: PortfolioThemeConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PortfolioThemeConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPortfolioThemeConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PortfolioThemeConfig model
   */
  readonly fields: PortfolioThemeConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PortfolioThemeConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PortfolioThemeConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    portfolio<T extends PortfolioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioDefaultArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PortfolioThemeConfig model
   */
  interface PortfolioThemeConfigFieldRefs {
    readonly id: FieldRef<"PortfolioThemeConfig", 'String'>
    readonly portfolioId: FieldRef<"PortfolioThemeConfig", 'String'>
    readonly themeName: FieldRef<"PortfolioThemeConfig", 'String'>
    readonly colors: FieldRef<"PortfolioThemeConfig", 'Json'>
    readonly fonts: FieldRef<"PortfolioThemeConfig", 'Json'>
    readonly layout: FieldRef<"PortfolioThemeConfig", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * PortfolioThemeConfig findUnique
   */
  export type PortfolioThemeConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioThemeConfig to fetch.
     */
    where: PortfolioThemeConfigWhereUniqueInput
  }

  /**
   * PortfolioThemeConfig findUniqueOrThrow
   */
  export type PortfolioThemeConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioThemeConfig to fetch.
     */
    where: PortfolioThemeConfigWhereUniqueInput
  }

  /**
   * PortfolioThemeConfig findFirst
   */
  export type PortfolioThemeConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioThemeConfig to fetch.
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioThemeConfigs to fetch.
     */
    orderBy?: PortfolioThemeConfigOrderByWithRelationInput | PortfolioThemeConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioThemeConfigs.
     */
    cursor?: PortfolioThemeConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioThemeConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioThemeConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioThemeConfigs.
     */
    distinct?: PortfolioThemeConfigScalarFieldEnum | PortfolioThemeConfigScalarFieldEnum[]
  }

  /**
   * PortfolioThemeConfig findFirstOrThrow
   */
  export type PortfolioThemeConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioThemeConfig to fetch.
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioThemeConfigs to fetch.
     */
    orderBy?: PortfolioThemeConfigOrderByWithRelationInput | PortfolioThemeConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioThemeConfigs.
     */
    cursor?: PortfolioThemeConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioThemeConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioThemeConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioThemeConfigs.
     */
    distinct?: PortfolioThemeConfigScalarFieldEnum | PortfolioThemeConfigScalarFieldEnum[]
  }

  /**
   * PortfolioThemeConfig findMany
   */
  export type PortfolioThemeConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioThemeConfigs to fetch.
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioThemeConfigs to fetch.
     */
    orderBy?: PortfolioThemeConfigOrderByWithRelationInput | PortfolioThemeConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PortfolioThemeConfigs.
     */
    cursor?: PortfolioThemeConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioThemeConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioThemeConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioThemeConfigs.
     */
    distinct?: PortfolioThemeConfigScalarFieldEnum | PortfolioThemeConfigScalarFieldEnum[]
  }

  /**
   * PortfolioThemeConfig create
   */
  export type PortfolioThemeConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * The data needed to create a PortfolioThemeConfig.
     */
    data: XOR<PortfolioThemeConfigCreateInput, PortfolioThemeConfigUncheckedCreateInput>
  }

  /**
   * PortfolioThemeConfig createMany
   */
  export type PortfolioThemeConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PortfolioThemeConfigs.
     */
    data: PortfolioThemeConfigCreateManyInput | PortfolioThemeConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PortfolioThemeConfig createManyAndReturn
   */
  export type PortfolioThemeConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * The data used to create many PortfolioThemeConfigs.
     */
    data: PortfolioThemeConfigCreateManyInput | PortfolioThemeConfigCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioThemeConfig update
   */
  export type PortfolioThemeConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * The data needed to update a PortfolioThemeConfig.
     */
    data: XOR<PortfolioThemeConfigUpdateInput, PortfolioThemeConfigUncheckedUpdateInput>
    /**
     * Choose, which PortfolioThemeConfig to update.
     */
    where: PortfolioThemeConfigWhereUniqueInput
  }

  /**
   * PortfolioThemeConfig updateMany
   */
  export type PortfolioThemeConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PortfolioThemeConfigs.
     */
    data: XOR<PortfolioThemeConfigUpdateManyMutationInput, PortfolioThemeConfigUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioThemeConfigs to update
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * Limit how many PortfolioThemeConfigs to update.
     */
    limit?: number
  }

  /**
   * PortfolioThemeConfig updateManyAndReturn
   */
  export type PortfolioThemeConfigUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * The data used to update PortfolioThemeConfigs.
     */
    data: XOR<PortfolioThemeConfigUpdateManyMutationInput, PortfolioThemeConfigUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioThemeConfigs to update
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * Limit how many PortfolioThemeConfigs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioThemeConfig upsert
   */
  export type PortfolioThemeConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * The filter to search for the PortfolioThemeConfig to update in case it exists.
     */
    where: PortfolioThemeConfigWhereUniqueInput
    /**
     * In case the PortfolioThemeConfig found by the `where` argument doesn't exist, create a new PortfolioThemeConfig with this data.
     */
    create: XOR<PortfolioThemeConfigCreateInput, PortfolioThemeConfigUncheckedCreateInput>
    /**
     * In case the PortfolioThemeConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PortfolioThemeConfigUpdateInput, PortfolioThemeConfigUncheckedUpdateInput>
  }

  /**
   * PortfolioThemeConfig delete
   */
  export type PortfolioThemeConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
    /**
     * Filter which PortfolioThemeConfig to delete.
     */
    where: PortfolioThemeConfigWhereUniqueInput
  }

  /**
   * PortfolioThemeConfig deleteMany
   */
  export type PortfolioThemeConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioThemeConfigs to delete
     */
    where?: PortfolioThemeConfigWhereInput
    /**
     * Limit how many PortfolioThemeConfigs to delete.
     */
    limit?: number
  }

  /**
   * PortfolioThemeConfig without action
   */
  export type PortfolioThemeConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioThemeConfig
     */
    select?: PortfolioThemeConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioThemeConfig
     */
    omit?: PortfolioThemeConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioThemeConfigInclude<ExtArgs> | null
  }


  /**
   * Model PortfolioPublic
   */

  export type AggregatePortfolioPublic = {
    _count: PortfolioPublicCountAggregateOutputType | null
    _avg: PortfolioPublicAvgAggregateOutputType | null
    _sum: PortfolioPublicSumAggregateOutputType | null
    _min: PortfolioPublicMinAggregateOutputType | null
    _max: PortfolioPublicMaxAggregateOutputType | null
  }

  export type PortfolioPublicAvgAggregateOutputType = {
    views: number | null
  }

  export type PortfolioPublicSumAggregateOutputType = {
    views: number | null
  }

  export type PortfolioPublicMinAggregateOutputType = {
    id: string | null
    portfolioId: string | null
    slug: string | null
    views: number | null
    publishedAt: Date | null
  }

  export type PortfolioPublicMaxAggregateOutputType = {
    id: string | null
    portfolioId: string | null
    slug: string | null
    views: number | null
    publishedAt: Date | null
  }

  export type PortfolioPublicCountAggregateOutputType = {
    id: number
    portfolioId: number
    slug: number
    views: number
    publishedAt: number
    _all: number
  }


  export type PortfolioPublicAvgAggregateInputType = {
    views?: true
  }

  export type PortfolioPublicSumAggregateInputType = {
    views?: true
  }

  export type PortfolioPublicMinAggregateInputType = {
    id?: true
    portfolioId?: true
    slug?: true
    views?: true
    publishedAt?: true
  }

  export type PortfolioPublicMaxAggregateInputType = {
    id?: true
    portfolioId?: true
    slug?: true
    views?: true
    publishedAt?: true
  }

  export type PortfolioPublicCountAggregateInputType = {
    id?: true
    portfolioId?: true
    slug?: true
    views?: true
    publishedAt?: true
    _all?: true
  }

  export type PortfolioPublicAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioPublic to aggregate.
     */
    where?: PortfolioPublicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioPublics to fetch.
     */
    orderBy?: PortfolioPublicOrderByWithRelationInput | PortfolioPublicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PortfolioPublicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioPublics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioPublics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PortfolioPublics
    **/
    _count?: true | PortfolioPublicCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PortfolioPublicAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PortfolioPublicSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PortfolioPublicMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PortfolioPublicMaxAggregateInputType
  }

  export type GetPortfolioPublicAggregateType<T extends PortfolioPublicAggregateArgs> = {
        [P in keyof T & keyof AggregatePortfolioPublic]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePortfolioPublic[P]>
      : GetScalarType<T[P], AggregatePortfolioPublic[P]>
  }




  export type PortfolioPublicGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PortfolioPublicWhereInput
    orderBy?: PortfolioPublicOrderByWithAggregationInput | PortfolioPublicOrderByWithAggregationInput[]
    by: PortfolioPublicScalarFieldEnum[] | PortfolioPublicScalarFieldEnum
    having?: PortfolioPublicScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PortfolioPublicCountAggregateInputType | true
    _avg?: PortfolioPublicAvgAggregateInputType
    _sum?: PortfolioPublicSumAggregateInputType
    _min?: PortfolioPublicMinAggregateInputType
    _max?: PortfolioPublicMaxAggregateInputType
  }

  export type PortfolioPublicGroupByOutputType = {
    id: string
    portfolioId: string
    slug: string
    views: number
    publishedAt: Date
    _count: PortfolioPublicCountAggregateOutputType | null
    _avg: PortfolioPublicAvgAggregateOutputType | null
    _sum: PortfolioPublicSumAggregateOutputType | null
    _min: PortfolioPublicMinAggregateOutputType | null
    _max: PortfolioPublicMaxAggregateOutputType | null
  }

  type GetPortfolioPublicGroupByPayload<T extends PortfolioPublicGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PortfolioPublicGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PortfolioPublicGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PortfolioPublicGroupByOutputType[P]>
            : GetScalarType<T[P], PortfolioPublicGroupByOutputType[P]>
        }
      >
    >


  export type PortfolioPublicSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    slug?: boolean
    views?: boolean
    publishedAt?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioPublic"]>

  export type PortfolioPublicSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    slug?: boolean
    views?: boolean
    publishedAt?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioPublic"]>

  export type PortfolioPublicSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    portfolioId?: boolean
    slug?: boolean
    views?: boolean
    publishedAt?: boolean
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["portfolioPublic"]>

  export type PortfolioPublicSelectScalar = {
    id?: boolean
    portfolioId?: boolean
    slug?: boolean
    views?: boolean
    publishedAt?: boolean
  }

  export type PortfolioPublicOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "portfolioId" | "slug" | "views" | "publishedAt", ExtArgs["result"]["portfolioPublic"]>
  export type PortfolioPublicInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }
  export type PortfolioPublicIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }
  export type PortfolioPublicIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    portfolio?: boolean | PortfolioDefaultArgs<ExtArgs>
  }

  export type $PortfolioPublicPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PortfolioPublic"
    objects: {
      portfolio: Prisma.$PortfolioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      portfolioId: string
      slug: string
      views: number
      publishedAt: Date
    }, ExtArgs["result"]["portfolioPublic"]>
    composites: {}
  }

  type PortfolioPublicGetPayload<S extends boolean | null | undefined | PortfolioPublicDefaultArgs> = $Result.GetResult<Prisma.$PortfolioPublicPayload, S>

  type PortfolioPublicCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PortfolioPublicFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PortfolioPublicCountAggregateInputType | true
    }

  export interface PortfolioPublicDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PortfolioPublic'], meta: { name: 'PortfolioPublic' } }
    /**
     * Find zero or one PortfolioPublic that matches the filter.
     * @param {PortfolioPublicFindUniqueArgs} args - Arguments to find a PortfolioPublic
     * @example
     * // Get one PortfolioPublic
     * const portfolioPublic = await prisma.portfolioPublic.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PortfolioPublicFindUniqueArgs>(args: SelectSubset<T, PortfolioPublicFindUniqueArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PortfolioPublic that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PortfolioPublicFindUniqueOrThrowArgs} args - Arguments to find a PortfolioPublic
     * @example
     * // Get one PortfolioPublic
     * const portfolioPublic = await prisma.portfolioPublic.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PortfolioPublicFindUniqueOrThrowArgs>(args: SelectSubset<T, PortfolioPublicFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioPublic that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicFindFirstArgs} args - Arguments to find a PortfolioPublic
     * @example
     * // Get one PortfolioPublic
     * const portfolioPublic = await prisma.portfolioPublic.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PortfolioPublicFindFirstArgs>(args?: SelectSubset<T, PortfolioPublicFindFirstArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PortfolioPublic that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicFindFirstOrThrowArgs} args - Arguments to find a PortfolioPublic
     * @example
     * // Get one PortfolioPublic
     * const portfolioPublic = await prisma.portfolioPublic.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PortfolioPublicFindFirstOrThrowArgs>(args?: SelectSubset<T, PortfolioPublicFindFirstOrThrowArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PortfolioPublics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PortfolioPublics
     * const portfolioPublics = await prisma.portfolioPublic.findMany()
     * 
     * // Get first 10 PortfolioPublics
     * const portfolioPublics = await prisma.portfolioPublic.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const portfolioPublicWithIdOnly = await prisma.portfolioPublic.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PortfolioPublicFindManyArgs>(args?: SelectSubset<T, PortfolioPublicFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PortfolioPublic.
     * @param {PortfolioPublicCreateArgs} args - Arguments to create a PortfolioPublic.
     * @example
     * // Create one PortfolioPublic
     * const PortfolioPublic = await prisma.portfolioPublic.create({
     *   data: {
     *     // ... data to create a PortfolioPublic
     *   }
     * })
     * 
     */
    create<T extends PortfolioPublicCreateArgs>(args: SelectSubset<T, PortfolioPublicCreateArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PortfolioPublics.
     * @param {PortfolioPublicCreateManyArgs} args - Arguments to create many PortfolioPublics.
     * @example
     * // Create many PortfolioPublics
     * const portfolioPublic = await prisma.portfolioPublic.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PortfolioPublicCreateManyArgs>(args?: SelectSubset<T, PortfolioPublicCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PortfolioPublics and returns the data saved in the database.
     * @param {PortfolioPublicCreateManyAndReturnArgs} args - Arguments to create many PortfolioPublics.
     * @example
     * // Create many PortfolioPublics
     * const portfolioPublic = await prisma.portfolioPublic.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PortfolioPublics and only return the `id`
     * const portfolioPublicWithIdOnly = await prisma.portfolioPublic.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PortfolioPublicCreateManyAndReturnArgs>(args?: SelectSubset<T, PortfolioPublicCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PortfolioPublic.
     * @param {PortfolioPublicDeleteArgs} args - Arguments to delete one PortfolioPublic.
     * @example
     * // Delete one PortfolioPublic
     * const PortfolioPublic = await prisma.portfolioPublic.delete({
     *   where: {
     *     // ... filter to delete one PortfolioPublic
     *   }
     * })
     * 
     */
    delete<T extends PortfolioPublicDeleteArgs>(args: SelectSubset<T, PortfolioPublicDeleteArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PortfolioPublic.
     * @param {PortfolioPublicUpdateArgs} args - Arguments to update one PortfolioPublic.
     * @example
     * // Update one PortfolioPublic
     * const portfolioPublic = await prisma.portfolioPublic.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PortfolioPublicUpdateArgs>(args: SelectSubset<T, PortfolioPublicUpdateArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PortfolioPublics.
     * @param {PortfolioPublicDeleteManyArgs} args - Arguments to filter PortfolioPublics to delete.
     * @example
     * // Delete a few PortfolioPublics
     * const { count } = await prisma.portfolioPublic.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PortfolioPublicDeleteManyArgs>(args?: SelectSubset<T, PortfolioPublicDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioPublics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PortfolioPublics
     * const portfolioPublic = await prisma.portfolioPublic.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PortfolioPublicUpdateManyArgs>(args: SelectSubset<T, PortfolioPublicUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PortfolioPublics and returns the data updated in the database.
     * @param {PortfolioPublicUpdateManyAndReturnArgs} args - Arguments to update many PortfolioPublics.
     * @example
     * // Update many PortfolioPublics
     * const portfolioPublic = await prisma.portfolioPublic.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PortfolioPublics and only return the `id`
     * const portfolioPublicWithIdOnly = await prisma.portfolioPublic.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PortfolioPublicUpdateManyAndReturnArgs>(args: SelectSubset<T, PortfolioPublicUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PortfolioPublic.
     * @param {PortfolioPublicUpsertArgs} args - Arguments to update or create a PortfolioPublic.
     * @example
     * // Update or create a PortfolioPublic
     * const portfolioPublic = await prisma.portfolioPublic.upsert({
     *   create: {
     *     // ... data to create a PortfolioPublic
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PortfolioPublic we want to update
     *   }
     * })
     */
    upsert<T extends PortfolioPublicUpsertArgs>(args: SelectSubset<T, PortfolioPublicUpsertArgs<ExtArgs>>): Prisma__PortfolioPublicClient<$Result.GetResult<Prisma.$PortfolioPublicPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PortfolioPublics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicCountArgs} args - Arguments to filter PortfolioPublics to count.
     * @example
     * // Count the number of PortfolioPublics
     * const count = await prisma.portfolioPublic.count({
     *   where: {
     *     // ... the filter for the PortfolioPublics we want to count
     *   }
     * })
    **/
    count<T extends PortfolioPublicCountArgs>(
      args?: Subset<T, PortfolioPublicCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PortfolioPublicCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PortfolioPublic.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PortfolioPublicAggregateArgs>(args: Subset<T, PortfolioPublicAggregateArgs>): Prisma.PrismaPromise<GetPortfolioPublicAggregateType<T>>

    /**
     * Group by PortfolioPublic.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PortfolioPublicGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PortfolioPublicGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PortfolioPublicGroupByArgs['orderBy'] }
        : { orderBy?: PortfolioPublicGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PortfolioPublicGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPortfolioPublicGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PortfolioPublic model
   */
  readonly fields: PortfolioPublicFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PortfolioPublic.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PortfolioPublicClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    portfolio<T extends PortfolioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PortfolioDefaultArgs<ExtArgs>>): Prisma__PortfolioClient<$Result.GetResult<Prisma.$PortfolioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PortfolioPublic model
   */
  interface PortfolioPublicFieldRefs {
    readonly id: FieldRef<"PortfolioPublic", 'String'>
    readonly portfolioId: FieldRef<"PortfolioPublic", 'String'>
    readonly slug: FieldRef<"PortfolioPublic", 'String'>
    readonly views: FieldRef<"PortfolioPublic", 'Int'>
    readonly publishedAt: FieldRef<"PortfolioPublic", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PortfolioPublic findUnique
   */
  export type PortfolioPublicFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioPublic to fetch.
     */
    where: PortfolioPublicWhereUniqueInput
  }

  /**
   * PortfolioPublic findUniqueOrThrow
   */
  export type PortfolioPublicFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioPublic to fetch.
     */
    where: PortfolioPublicWhereUniqueInput
  }

  /**
   * PortfolioPublic findFirst
   */
  export type PortfolioPublicFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioPublic to fetch.
     */
    where?: PortfolioPublicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioPublics to fetch.
     */
    orderBy?: PortfolioPublicOrderByWithRelationInput | PortfolioPublicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioPublics.
     */
    cursor?: PortfolioPublicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioPublics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioPublics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioPublics.
     */
    distinct?: PortfolioPublicScalarFieldEnum | PortfolioPublicScalarFieldEnum[]
  }

  /**
   * PortfolioPublic findFirstOrThrow
   */
  export type PortfolioPublicFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioPublic to fetch.
     */
    where?: PortfolioPublicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioPublics to fetch.
     */
    orderBy?: PortfolioPublicOrderByWithRelationInput | PortfolioPublicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PortfolioPublics.
     */
    cursor?: PortfolioPublicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioPublics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioPublics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioPublics.
     */
    distinct?: PortfolioPublicScalarFieldEnum | PortfolioPublicScalarFieldEnum[]
  }

  /**
   * PortfolioPublic findMany
   */
  export type PortfolioPublicFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * Filter, which PortfolioPublics to fetch.
     */
    where?: PortfolioPublicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PortfolioPublics to fetch.
     */
    orderBy?: PortfolioPublicOrderByWithRelationInput | PortfolioPublicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PortfolioPublics.
     */
    cursor?: PortfolioPublicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PortfolioPublics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PortfolioPublics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PortfolioPublics.
     */
    distinct?: PortfolioPublicScalarFieldEnum | PortfolioPublicScalarFieldEnum[]
  }

  /**
   * PortfolioPublic create
   */
  export type PortfolioPublicCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * The data needed to create a PortfolioPublic.
     */
    data: XOR<PortfolioPublicCreateInput, PortfolioPublicUncheckedCreateInput>
  }

  /**
   * PortfolioPublic createMany
   */
  export type PortfolioPublicCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PortfolioPublics.
     */
    data: PortfolioPublicCreateManyInput | PortfolioPublicCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PortfolioPublic createManyAndReturn
   */
  export type PortfolioPublicCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * The data used to create many PortfolioPublics.
     */
    data: PortfolioPublicCreateManyInput | PortfolioPublicCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioPublic update
   */
  export type PortfolioPublicUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * The data needed to update a PortfolioPublic.
     */
    data: XOR<PortfolioPublicUpdateInput, PortfolioPublicUncheckedUpdateInput>
    /**
     * Choose, which PortfolioPublic to update.
     */
    where: PortfolioPublicWhereUniqueInput
  }

  /**
   * PortfolioPublic updateMany
   */
  export type PortfolioPublicUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PortfolioPublics.
     */
    data: XOR<PortfolioPublicUpdateManyMutationInput, PortfolioPublicUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioPublics to update
     */
    where?: PortfolioPublicWhereInput
    /**
     * Limit how many PortfolioPublics to update.
     */
    limit?: number
  }

  /**
   * PortfolioPublic updateManyAndReturn
   */
  export type PortfolioPublicUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * The data used to update PortfolioPublics.
     */
    data: XOR<PortfolioPublicUpdateManyMutationInput, PortfolioPublicUncheckedUpdateManyInput>
    /**
     * Filter which PortfolioPublics to update
     */
    where?: PortfolioPublicWhereInput
    /**
     * Limit how many PortfolioPublics to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PortfolioPublic upsert
   */
  export type PortfolioPublicUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * The filter to search for the PortfolioPublic to update in case it exists.
     */
    where: PortfolioPublicWhereUniqueInput
    /**
     * In case the PortfolioPublic found by the `where` argument doesn't exist, create a new PortfolioPublic with this data.
     */
    create: XOR<PortfolioPublicCreateInput, PortfolioPublicUncheckedCreateInput>
    /**
     * In case the PortfolioPublic was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PortfolioPublicUpdateInput, PortfolioPublicUncheckedUpdateInput>
  }

  /**
   * PortfolioPublic delete
   */
  export type PortfolioPublicDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
    /**
     * Filter which PortfolioPublic to delete.
     */
    where: PortfolioPublicWhereUniqueInput
  }

  /**
   * PortfolioPublic deleteMany
   */
  export type PortfolioPublicDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PortfolioPublics to delete
     */
    where?: PortfolioPublicWhereInput
    /**
     * Limit how many PortfolioPublics to delete.
     */
    limit?: number
  }

  /**
   * PortfolioPublic without action
   */
  export type PortfolioPublicDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PortfolioPublic
     */
    select?: PortfolioPublicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PortfolioPublic
     */
    omit?: PortfolioPublicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PortfolioPublicInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    avatarUrl: 'avatarUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ResumeScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    originalFilename: 'originalFilename',
    fileUrl: 'fileUrl',
    fileType: 'fileType',
    fileHash: 'fileHash',
    status: 'status',
    uploadedAt: 'uploadedAt'
  };

  export type ResumeScalarFieldEnum = (typeof ResumeScalarFieldEnum)[keyof typeof ResumeScalarFieldEnum]


  export const ResumeParsedDataScalarFieldEnum: {
    id: 'id',
    resumeId: 'resumeId',
    basics: 'basics',
    skills: 'skills',
    experience: 'experience',
    education: 'education',
    projects: 'projects',
    socials: 'socials',
    updatedAt: 'updatedAt'
  };

  export type ResumeParsedDataScalarFieldEnum = (typeof ResumeParsedDataScalarFieldEnum)[keyof typeof ResumeParsedDataScalarFieldEnum]


  export const PortfolioTemplateScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    previewUrl: 'previewUrl',
    description: 'description',
    isPremium: 'isPremium',
    createdAt: 'createdAt'
  };

  export type PortfolioTemplateScalarFieldEnum = (typeof PortfolioTemplateScalarFieldEnum)[keyof typeof PortfolioTemplateScalarFieldEnum]


  export const TagScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type TagScalarFieldEnum = (typeof TagScalarFieldEnum)[keyof typeof TagScalarFieldEnum]


  export const PortfolioTemplateTagScalarFieldEnum: {
    id: 'id',
    portfolioTemplateId: 'portfolioTemplateId',
    tagId: 'tagId'
  };

  export type PortfolioTemplateTagScalarFieldEnum = (typeof PortfolioTemplateTagScalarFieldEnum)[keyof typeof PortfolioTemplateTagScalarFieldEnum]


  export const PortfolioScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    templateId: 'templateId',
    title: 'title',
    dataSnapshot: 'dataSnapshot',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PortfolioScalarFieldEnum = (typeof PortfolioScalarFieldEnum)[keyof typeof PortfolioScalarFieldEnum]


  export const PortfolioSectionConfigScalarFieldEnum: {
    id: 'id',
    portfolioId: 'portfolioId',
    sectionKey: 'sectionKey',
    orderIndex: 'orderIndex',
    isVisible: 'isVisible'
  };

  export type PortfolioSectionConfigScalarFieldEnum = (typeof PortfolioSectionConfigScalarFieldEnum)[keyof typeof PortfolioSectionConfigScalarFieldEnum]


  export const PortfolioThemeConfigScalarFieldEnum: {
    id: 'id',
    portfolioId: 'portfolioId',
    themeName: 'themeName',
    colors: 'colors',
    fonts: 'fonts',
    layout: 'layout'
  };

  export type PortfolioThemeConfigScalarFieldEnum = (typeof PortfolioThemeConfigScalarFieldEnum)[keyof typeof PortfolioThemeConfigScalarFieldEnum]


  export const PortfolioPublicScalarFieldEnum: {
    id: 'id',
    portfolioId: 'portfolioId',
    slug: 'slug',
    views: 'views',
    publishedAt: 'publishedAt'
  };

  export type PortfolioPublicScalarFieldEnum = (typeof PortfolioPublicScalarFieldEnum)[keyof typeof PortfolioPublicScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'ResumeStatus'
   */
  export type EnumResumeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResumeStatus'>
    


  /**
   * Reference to a field of type 'ResumeStatus[]'
   */
  export type ListEnumResumeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResumeStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'PortfolioStatus'
   */
  export type EnumPortfolioStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PortfolioStatus'>
    


  /**
   * Reference to a field of type 'PortfolioStatus[]'
   */
  export type ListEnumPortfolioStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PortfolioStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    resumes?: ResumeListRelationFilter
    portfolios?: PortfolioListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    resumes?: ResumeOrderByRelationAggregateInput
    portfolios?: PortfolioOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    password?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    resumes?: ResumeListRelationFilter
    portfolios?: PortfolioListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ResumeWhereInput = {
    AND?: ResumeWhereInput | ResumeWhereInput[]
    OR?: ResumeWhereInput[]
    NOT?: ResumeWhereInput | ResumeWhereInput[]
    id?: StringFilter<"Resume"> | string
    userId?: StringFilter<"Resume"> | string
    originalFilename?: StringFilter<"Resume"> | string
    fileUrl?: StringFilter<"Resume"> | string
    fileType?: StringFilter<"Resume"> | string
    fileHash?: StringFilter<"Resume"> | string
    status?: EnumResumeStatusFilter<"Resume"> | $Enums.ResumeStatus
    uploadedAt?: DateTimeFilter<"Resume"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    parsedData?: XOR<ResumeParsedDataNullableScalarRelationFilter, ResumeParsedDataWhereInput> | null
  }

  export type ResumeOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    originalFilename?: SortOrder
    fileUrl?: SortOrder
    fileType?: SortOrder
    fileHash?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    parsedData?: ResumeParsedDataOrderByWithRelationInput
  }

  export type ResumeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResumeWhereInput | ResumeWhereInput[]
    OR?: ResumeWhereInput[]
    NOT?: ResumeWhereInput | ResumeWhereInput[]
    userId?: StringFilter<"Resume"> | string
    originalFilename?: StringFilter<"Resume"> | string
    fileUrl?: StringFilter<"Resume"> | string
    fileType?: StringFilter<"Resume"> | string
    fileHash?: StringFilter<"Resume"> | string
    status?: EnumResumeStatusFilter<"Resume"> | $Enums.ResumeStatus
    uploadedAt?: DateTimeFilter<"Resume"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    parsedData?: XOR<ResumeParsedDataNullableScalarRelationFilter, ResumeParsedDataWhereInput> | null
  }, "id">

  export type ResumeOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    originalFilename?: SortOrder
    fileUrl?: SortOrder
    fileType?: SortOrder
    fileHash?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
    _count?: ResumeCountOrderByAggregateInput
    _max?: ResumeMaxOrderByAggregateInput
    _min?: ResumeMinOrderByAggregateInput
  }

  export type ResumeScalarWhereWithAggregatesInput = {
    AND?: ResumeScalarWhereWithAggregatesInput | ResumeScalarWhereWithAggregatesInput[]
    OR?: ResumeScalarWhereWithAggregatesInput[]
    NOT?: ResumeScalarWhereWithAggregatesInput | ResumeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Resume"> | string
    userId?: StringWithAggregatesFilter<"Resume"> | string
    originalFilename?: StringWithAggregatesFilter<"Resume"> | string
    fileUrl?: StringWithAggregatesFilter<"Resume"> | string
    fileType?: StringWithAggregatesFilter<"Resume"> | string
    fileHash?: StringWithAggregatesFilter<"Resume"> | string
    status?: EnumResumeStatusWithAggregatesFilter<"Resume"> | $Enums.ResumeStatus
    uploadedAt?: DateTimeWithAggregatesFilter<"Resume"> | Date | string
  }

  export type ResumeParsedDataWhereInput = {
    AND?: ResumeParsedDataWhereInput | ResumeParsedDataWhereInput[]
    OR?: ResumeParsedDataWhereInput[]
    NOT?: ResumeParsedDataWhereInput | ResumeParsedDataWhereInput[]
    id?: StringFilter<"ResumeParsedData"> | string
    resumeId?: StringFilter<"ResumeParsedData"> | string
    basics?: JsonFilter<"ResumeParsedData">
    skills?: JsonFilter<"ResumeParsedData">
    experience?: JsonFilter<"ResumeParsedData">
    education?: JsonFilter<"ResumeParsedData">
    projects?: JsonFilter<"ResumeParsedData">
    socials?: JsonFilter<"ResumeParsedData">
    updatedAt?: DateTimeFilter<"ResumeParsedData"> | Date | string
    resume?: XOR<ResumeScalarRelationFilter, ResumeWhereInput>
  }

  export type ResumeParsedDataOrderByWithRelationInput = {
    id?: SortOrder
    resumeId?: SortOrder
    basics?: SortOrder
    skills?: SortOrder
    experience?: SortOrder
    education?: SortOrder
    projects?: SortOrder
    socials?: SortOrder
    updatedAt?: SortOrder
    resume?: ResumeOrderByWithRelationInput
  }

  export type ResumeParsedDataWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    resumeId?: string
    AND?: ResumeParsedDataWhereInput | ResumeParsedDataWhereInput[]
    OR?: ResumeParsedDataWhereInput[]
    NOT?: ResumeParsedDataWhereInput | ResumeParsedDataWhereInput[]
    basics?: JsonFilter<"ResumeParsedData">
    skills?: JsonFilter<"ResumeParsedData">
    experience?: JsonFilter<"ResumeParsedData">
    education?: JsonFilter<"ResumeParsedData">
    projects?: JsonFilter<"ResumeParsedData">
    socials?: JsonFilter<"ResumeParsedData">
    updatedAt?: DateTimeFilter<"ResumeParsedData"> | Date | string
    resume?: XOR<ResumeScalarRelationFilter, ResumeWhereInput>
  }, "id" | "resumeId">

  export type ResumeParsedDataOrderByWithAggregationInput = {
    id?: SortOrder
    resumeId?: SortOrder
    basics?: SortOrder
    skills?: SortOrder
    experience?: SortOrder
    education?: SortOrder
    projects?: SortOrder
    socials?: SortOrder
    updatedAt?: SortOrder
    _count?: ResumeParsedDataCountOrderByAggregateInput
    _max?: ResumeParsedDataMaxOrderByAggregateInput
    _min?: ResumeParsedDataMinOrderByAggregateInput
  }

  export type ResumeParsedDataScalarWhereWithAggregatesInput = {
    AND?: ResumeParsedDataScalarWhereWithAggregatesInput | ResumeParsedDataScalarWhereWithAggregatesInput[]
    OR?: ResumeParsedDataScalarWhereWithAggregatesInput[]
    NOT?: ResumeParsedDataScalarWhereWithAggregatesInput | ResumeParsedDataScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ResumeParsedData"> | string
    resumeId?: StringWithAggregatesFilter<"ResumeParsedData"> | string
    basics?: JsonWithAggregatesFilter<"ResumeParsedData">
    skills?: JsonWithAggregatesFilter<"ResumeParsedData">
    experience?: JsonWithAggregatesFilter<"ResumeParsedData">
    education?: JsonWithAggregatesFilter<"ResumeParsedData">
    projects?: JsonWithAggregatesFilter<"ResumeParsedData">
    socials?: JsonWithAggregatesFilter<"ResumeParsedData">
    updatedAt?: DateTimeWithAggregatesFilter<"ResumeParsedData"> | Date | string
  }

  export type PortfolioTemplateWhereInput = {
    AND?: PortfolioTemplateWhereInput | PortfolioTemplateWhereInput[]
    OR?: PortfolioTemplateWhereInput[]
    NOT?: PortfolioTemplateWhereInput | PortfolioTemplateWhereInput[]
    id?: StringFilter<"PortfolioTemplate"> | string
    name?: StringFilter<"PortfolioTemplate"> | string
    slug?: StringFilter<"PortfolioTemplate"> | string
    previewUrl?: StringFilter<"PortfolioTemplate"> | string
    description?: StringNullableFilter<"PortfolioTemplate"> | string | null
    isPremium?: BoolFilter<"PortfolioTemplate"> | boolean
    createdAt?: DateTimeFilter<"PortfolioTemplate"> | Date | string
    portfolios?: PortfolioListRelationFilter
    tags?: PortfolioTemplateTagListRelationFilter
  }

  export type PortfolioTemplateOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    previewUrl?: SortOrder
    description?: SortOrderInput | SortOrder
    isPremium?: SortOrder
    createdAt?: SortOrder
    portfolios?: PortfolioOrderByRelationAggregateInput
    tags?: PortfolioTemplateTagOrderByRelationAggregateInput
  }

  export type PortfolioTemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: PortfolioTemplateWhereInput | PortfolioTemplateWhereInput[]
    OR?: PortfolioTemplateWhereInput[]
    NOT?: PortfolioTemplateWhereInput | PortfolioTemplateWhereInput[]
    name?: StringFilter<"PortfolioTemplate"> | string
    previewUrl?: StringFilter<"PortfolioTemplate"> | string
    description?: StringNullableFilter<"PortfolioTemplate"> | string | null
    isPremium?: BoolFilter<"PortfolioTemplate"> | boolean
    createdAt?: DateTimeFilter<"PortfolioTemplate"> | Date | string
    portfolios?: PortfolioListRelationFilter
    tags?: PortfolioTemplateTagListRelationFilter
  }, "id" | "slug">

  export type PortfolioTemplateOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    previewUrl?: SortOrder
    description?: SortOrderInput | SortOrder
    isPremium?: SortOrder
    createdAt?: SortOrder
    _count?: PortfolioTemplateCountOrderByAggregateInput
    _max?: PortfolioTemplateMaxOrderByAggregateInput
    _min?: PortfolioTemplateMinOrderByAggregateInput
  }

  export type PortfolioTemplateScalarWhereWithAggregatesInput = {
    AND?: PortfolioTemplateScalarWhereWithAggregatesInput | PortfolioTemplateScalarWhereWithAggregatesInput[]
    OR?: PortfolioTemplateScalarWhereWithAggregatesInput[]
    NOT?: PortfolioTemplateScalarWhereWithAggregatesInput | PortfolioTemplateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PortfolioTemplate"> | string
    name?: StringWithAggregatesFilter<"PortfolioTemplate"> | string
    slug?: StringWithAggregatesFilter<"PortfolioTemplate"> | string
    previewUrl?: StringWithAggregatesFilter<"PortfolioTemplate"> | string
    description?: StringNullableWithAggregatesFilter<"PortfolioTemplate"> | string | null
    isPremium?: BoolWithAggregatesFilter<"PortfolioTemplate"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PortfolioTemplate"> | Date | string
  }

  export type TagWhereInput = {
    AND?: TagWhereInput | TagWhereInput[]
    OR?: TagWhereInput[]
    NOT?: TagWhereInput | TagWhereInput[]
    id?: StringFilter<"Tag"> | string
    name?: StringFilter<"Tag"> | string
    templates?: PortfolioTemplateTagListRelationFilter
  }

  export type TagOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    templates?: PortfolioTemplateTagOrderByRelationAggregateInput
  }

  export type TagWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: TagWhereInput | TagWhereInput[]
    OR?: TagWhereInput[]
    NOT?: TagWhereInput | TagWhereInput[]
    templates?: PortfolioTemplateTagListRelationFilter
  }, "id" | "name">

  export type TagOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: TagCountOrderByAggregateInput
    _max?: TagMaxOrderByAggregateInput
    _min?: TagMinOrderByAggregateInput
  }

  export type TagScalarWhereWithAggregatesInput = {
    AND?: TagScalarWhereWithAggregatesInput | TagScalarWhereWithAggregatesInput[]
    OR?: TagScalarWhereWithAggregatesInput[]
    NOT?: TagScalarWhereWithAggregatesInput | TagScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Tag"> | string
    name?: StringWithAggregatesFilter<"Tag"> | string
  }

  export type PortfolioTemplateTagWhereInput = {
    AND?: PortfolioTemplateTagWhereInput | PortfolioTemplateTagWhereInput[]
    OR?: PortfolioTemplateTagWhereInput[]
    NOT?: PortfolioTemplateTagWhereInput | PortfolioTemplateTagWhereInput[]
    id?: StringFilter<"PortfolioTemplateTag"> | string
    portfolioTemplateId?: StringFilter<"PortfolioTemplateTag"> | string
    tagId?: StringFilter<"PortfolioTemplateTag"> | string
    portfolioTemplate?: XOR<PortfolioTemplateScalarRelationFilter, PortfolioTemplateWhereInput>
    tag?: XOR<TagScalarRelationFilter, TagWhereInput>
  }

  export type PortfolioTemplateTagOrderByWithRelationInput = {
    id?: SortOrder
    portfolioTemplateId?: SortOrder
    tagId?: SortOrder
    portfolioTemplate?: PortfolioTemplateOrderByWithRelationInput
    tag?: TagOrderByWithRelationInput
  }

  export type PortfolioTemplateTagWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    portfolioTemplateId_tagId?: PortfolioTemplateTagPortfolioTemplateIdTagIdCompoundUniqueInput
    AND?: PortfolioTemplateTagWhereInput | PortfolioTemplateTagWhereInput[]
    OR?: PortfolioTemplateTagWhereInput[]
    NOT?: PortfolioTemplateTagWhereInput | PortfolioTemplateTagWhereInput[]
    portfolioTemplateId?: StringFilter<"PortfolioTemplateTag"> | string
    tagId?: StringFilter<"PortfolioTemplateTag"> | string
    portfolioTemplate?: XOR<PortfolioTemplateScalarRelationFilter, PortfolioTemplateWhereInput>
    tag?: XOR<TagScalarRelationFilter, TagWhereInput>
  }, "id" | "portfolioTemplateId_tagId">

  export type PortfolioTemplateTagOrderByWithAggregationInput = {
    id?: SortOrder
    portfolioTemplateId?: SortOrder
    tagId?: SortOrder
    _count?: PortfolioTemplateTagCountOrderByAggregateInput
    _max?: PortfolioTemplateTagMaxOrderByAggregateInput
    _min?: PortfolioTemplateTagMinOrderByAggregateInput
  }

  export type PortfolioTemplateTagScalarWhereWithAggregatesInput = {
    AND?: PortfolioTemplateTagScalarWhereWithAggregatesInput | PortfolioTemplateTagScalarWhereWithAggregatesInput[]
    OR?: PortfolioTemplateTagScalarWhereWithAggregatesInput[]
    NOT?: PortfolioTemplateTagScalarWhereWithAggregatesInput | PortfolioTemplateTagScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PortfolioTemplateTag"> | string
    portfolioTemplateId?: StringWithAggregatesFilter<"PortfolioTemplateTag"> | string
    tagId?: StringWithAggregatesFilter<"PortfolioTemplateTag"> | string
  }

  export type PortfolioWhereInput = {
    AND?: PortfolioWhereInput | PortfolioWhereInput[]
    OR?: PortfolioWhereInput[]
    NOT?: PortfolioWhereInput | PortfolioWhereInput[]
    id?: StringFilter<"Portfolio"> | string
    userId?: StringFilter<"Portfolio"> | string
    templateId?: StringFilter<"Portfolio"> | string
    title?: StringFilter<"Portfolio"> | string
    dataSnapshot?: JsonFilter<"Portfolio">
    status?: EnumPortfolioStatusFilter<"Portfolio"> | $Enums.PortfolioStatus
    createdAt?: DateTimeFilter<"Portfolio"> | Date | string
    updatedAt?: DateTimeFilter<"Portfolio"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    template?: XOR<PortfolioTemplateScalarRelationFilter, PortfolioTemplateWhereInput>
    sections?: PortfolioSectionConfigListRelationFilter
    theme?: XOR<PortfolioThemeConfigNullableScalarRelationFilter, PortfolioThemeConfigWhereInput> | null
    public?: XOR<PortfolioPublicNullableScalarRelationFilter, PortfolioPublicWhereInput> | null
  }

  export type PortfolioOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    templateId?: SortOrder
    title?: SortOrder
    dataSnapshot?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    template?: PortfolioTemplateOrderByWithRelationInput
    sections?: PortfolioSectionConfigOrderByRelationAggregateInput
    theme?: PortfolioThemeConfigOrderByWithRelationInput
    public?: PortfolioPublicOrderByWithRelationInput
  }

  export type PortfolioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PortfolioWhereInput | PortfolioWhereInput[]
    OR?: PortfolioWhereInput[]
    NOT?: PortfolioWhereInput | PortfolioWhereInput[]
    userId?: StringFilter<"Portfolio"> | string
    templateId?: StringFilter<"Portfolio"> | string
    title?: StringFilter<"Portfolio"> | string
    dataSnapshot?: JsonFilter<"Portfolio">
    status?: EnumPortfolioStatusFilter<"Portfolio"> | $Enums.PortfolioStatus
    createdAt?: DateTimeFilter<"Portfolio"> | Date | string
    updatedAt?: DateTimeFilter<"Portfolio"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    template?: XOR<PortfolioTemplateScalarRelationFilter, PortfolioTemplateWhereInput>
    sections?: PortfolioSectionConfigListRelationFilter
    theme?: XOR<PortfolioThemeConfigNullableScalarRelationFilter, PortfolioThemeConfigWhereInput> | null
    public?: XOR<PortfolioPublicNullableScalarRelationFilter, PortfolioPublicWhereInput> | null
  }, "id">

  export type PortfolioOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    templateId?: SortOrder
    title?: SortOrder
    dataSnapshot?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PortfolioCountOrderByAggregateInput
    _max?: PortfolioMaxOrderByAggregateInput
    _min?: PortfolioMinOrderByAggregateInput
  }

  export type PortfolioScalarWhereWithAggregatesInput = {
    AND?: PortfolioScalarWhereWithAggregatesInput | PortfolioScalarWhereWithAggregatesInput[]
    OR?: PortfolioScalarWhereWithAggregatesInput[]
    NOT?: PortfolioScalarWhereWithAggregatesInput | PortfolioScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Portfolio"> | string
    userId?: StringWithAggregatesFilter<"Portfolio"> | string
    templateId?: StringWithAggregatesFilter<"Portfolio"> | string
    title?: StringWithAggregatesFilter<"Portfolio"> | string
    dataSnapshot?: JsonWithAggregatesFilter<"Portfolio">
    status?: EnumPortfolioStatusWithAggregatesFilter<"Portfolio"> | $Enums.PortfolioStatus
    createdAt?: DateTimeWithAggregatesFilter<"Portfolio"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Portfolio"> | Date | string
  }

  export type PortfolioSectionConfigWhereInput = {
    AND?: PortfolioSectionConfigWhereInput | PortfolioSectionConfigWhereInput[]
    OR?: PortfolioSectionConfigWhereInput[]
    NOT?: PortfolioSectionConfigWhereInput | PortfolioSectionConfigWhereInput[]
    id?: StringFilter<"PortfolioSectionConfig"> | string
    portfolioId?: StringFilter<"PortfolioSectionConfig"> | string
    sectionKey?: StringFilter<"PortfolioSectionConfig"> | string
    orderIndex?: IntFilter<"PortfolioSectionConfig"> | number
    isVisible?: BoolFilter<"PortfolioSectionConfig"> | boolean
    portfolio?: XOR<PortfolioScalarRelationFilter, PortfolioWhereInput>
  }

  export type PortfolioSectionConfigOrderByWithRelationInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    sectionKey?: SortOrder
    orderIndex?: SortOrder
    isVisible?: SortOrder
    portfolio?: PortfolioOrderByWithRelationInput
  }

  export type PortfolioSectionConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PortfolioSectionConfigWhereInput | PortfolioSectionConfigWhereInput[]
    OR?: PortfolioSectionConfigWhereInput[]
    NOT?: PortfolioSectionConfigWhereInput | PortfolioSectionConfigWhereInput[]
    portfolioId?: StringFilter<"PortfolioSectionConfig"> | string
    sectionKey?: StringFilter<"PortfolioSectionConfig"> | string
    orderIndex?: IntFilter<"PortfolioSectionConfig"> | number
    isVisible?: BoolFilter<"PortfolioSectionConfig"> | boolean
    portfolio?: XOR<PortfolioScalarRelationFilter, PortfolioWhereInput>
  }, "id">

  export type PortfolioSectionConfigOrderByWithAggregationInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    sectionKey?: SortOrder
    orderIndex?: SortOrder
    isVisible?: SortOrder
    _count?: PortfolioSectionConfigCountOrderByAggregateInput
    _avg?: PortfolioSectionConfigAvgOrderByAggregateInput
    _max?: PortfolioSectionConfigMaxOrderByAggregateInput
    _min?: PortfolioSectionConfigMinOrderByAggregateInput
    _sum?: PortfolioSectionConfigSumOrderByAggregateInput
  }

  export type PortfolioSectionConfigScalarWhereWithAggregatesInput = {
    AND?: PortfolioSectionConfigScalarWhereWithAggregatesInput | PortfolioSectionConfigScalarWhereWithAggregatesInput[]
    OR?: PortfolioSectionConfigScalarWhereWithAggregatesInput[]
    NOT?: PortfolioSectionConfigScalarWhereWithAggregatesInput | PortfolioSectionConfigScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PortfolioSectionConfig"> | string
    portfolioId?: StringWithAggregatesFilter<"PortfolioSectionConfig"> | string
    sectionKey?: StringWithAggregatesFilter<"PortfolioSectionConfig"> | string
    orderIndex?: IntWithAggregatesFilter<"PortfolioSectionConfig"> | number
    isVisible?: BoolWithAggregatesFilter<"PortfolioSectionConfig"> | boolean
  }

  export type PortfolioThemeConfigWhereInput = {
    AND?: PortfolioThemeConfigWhereInput | PortfolioThemeConfigWhereInput[]
    OR?: PortfolioThemeConfigWhereInput[]
    NOT?: PortfolioThemeConfigWhereInput | PortfolioThemeConfigWhereInput[]
    id?: StringFilter<"PortfolioThemeConfig"> | string
    portfolioId?: StringFilter<"PortfolioThemeConfig"> | string
    themeName?: StringFilter<"PortfolioThemeConfig"> | string
    colors?: JsonFilter<"PortfolioThemeConfig">
    fonts?: JsonFilter<"PortfolioThemeConfig">
    layout?: JsonFilter<"PortfolioThemeConfig">
    portfolio?: XOR<PortfolioScalarRelationFilter, PortfolioWhereInput>
  }

  export type PortfolioThemeConfigOrderByWithRelationInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    themeName?: SortOrder
    colors?: SortOrder
    fonts?: SortOrder
    layout?: SortOrder
    portfolio?: PortfolioOrderByWithRelationInput
  }

  export type PortfolioThemeConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    portfolioId?: string
    AND?: PortfolioThemeConfigWhereInput | PortfolioThemeConfigWhereInput[]
    OR?: PortfolioThemeConfigWhereInput[]
    NOT?: PortfolioThemeConfigWhereInput | PortfolioThemeConfigWhereInput[]
    themeName?: StringFilter<"PortfolioThemeConfig"> | string
    colors?: JsonFilter<"PortfolioThemeConfig">
    fonts?: JsonFilter<"PortfolioThemeConfig">
    layout?: JsonFilter<"PortfolioThemeConfig">
    portfolio?: XOR<PortfolioScalarRelationFilter, PortfolioWhereInput>
  }, "id" | "portfolioId">

  export type PortfolioThemeConfigOrderByWithAggregationInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    themeName?: SortOrder
    colors?: SortOrder
    fonts?: SortOrder
    layout?: SortOrder
    _count?: PortfolioThemeConfigCountOrderByAggregateInput
    _max?: PortfolioThemeConfigMaxOrderByAggregateInput
    _min?: PortfolioThemeConfigMinOrderByAggregateInput
  }

  export type PortfolioThemeConfigScalarWhereWithAggregatesInput = {
    AND?: PortfolioThemeConfigScalarWhereWithAggregatesInput | PortfolioThemeConfigScalarWhereWithAggregatesInput[]
    OR?: PortfolioThemeConfigScalarWhereWithAggregatesInput[]
    NOT?: PortfolioThemeConfigScalarWhereWithAggregatesInput | PortfolioThemeConfigScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PortfolioThemeConfig"> | string
    portfolioId?: StringWithAggregatesFilter<"PortfolioThemeConfig"> | string
    themeName?: StringWithAggregatesFilter<"PortfolioThemeConfig"> | string
    colors?: JsonWithAggregatesFilter<"PortfolioThemeConfig">
    fonts?: JsonWithAggregatesFilter<"PortfolioThemeConfig">
    layout?: JsonWithAggregatesFilter<"PortfolioThemeConfig">
  }

  export type PortfolioPublicWhereInput = {
    AND?: PortfolioPublicWhereInput | PortfolioPublicWhereInput[]
    OR?: PortfolioPublicWhereInput[]
    NOT?: PortfolioPublicWhereInput | PortfolioPublicWhereInput[]
    id?: StringFilter<"PortfolioPublic"> | string
    portfolioId?: StringFilter<"PortfolioPublic"> | string
    slug?: StringFilter<"PortfolioPublic"> | string
    views?: IntFilter<"PortfolioPublic"> | number
    publishedAt?: DateTimeFilter<"PortfolioPublic"> | Date | string
    portfolio?: XOR<PortfolioScalarRelationFilter, PortfolioWhereInput>
  }

  export type PortfolioPublicOrderByWithRelationInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    slug?: SortOrder
    views?: SortOrder
    publishedAt?: SortOrder
    portfolio?: PortfolioOrderByWithRelationInput
  }

  export type PortfolioPublicWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    portfolioId?: string
    slug?: string
    AND?: PortfolioPublicWhereInput | PortfolioPublicWhereInput[]
    OR?: PortfolioPublicWhereInput[]
    NOT?: PortfolioPublicWhereInput | PortfolioPublicWhereInput[]
    views?: IntFilter<"PortfolioPublic"> | number
    publishedAt?: DateTimeFilter<"PortfolioPublic"> | Date | string
    portfolio?: XOR<PortfolioScalarRelationFilter, PortfolioWhereInput>
  }, "id" | "portfolioId" | "slug">

  export type PortfolioPublicOrderByWithAggregationInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    slug?: SortOrder
    views?: SortOrder
    publishedAt?: SortOrder
    _count?: PortfolioPublicCountOrderByAggregateInput
    _avg?: PortfolioPublicAvgOrderByAggregateInput
    _max?: PortfolioPublicMaxOrderByAggregateInput
    _min?: PortfolioPublicMinOrderByAggregateInput
    _sum?: PortfolioPublicSumOrderByAggregateInput
  }

  export type PortfolioPublicScalarWhereWithAggregatesInput = {
    AND?: PortfolioPublicScalarWhereWithAggregatesInput | PortfolioPublicScalarWhereWithAggregatesInput[]
    OR?: PortfolioPublicScalarWhereWithAggregatesInput[]
    NOT?: PortfolioPublicScalarWhereWithAggregatesInput | PortfolioPublicScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PortfolioPublic"> | string
    portfolioId?: StringWithAggregatesFilter<"PortfolioPublic"> | string
    slug?: StringWithAggregatesFilter<"PortfolioPublic"> | string
    views?: IntWithAggregatesFilter<"PortfolioPublic"> | number
    publishedAt?: DateTimeWithAggregatesFilter<"PortfolioPublic"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeCreateNestedManyWithoutUserInput
    portfolios?: PortfolioCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeUncheckedCreateNestedManyWithoutUserInput
    portfolios?: PortfolioUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUpdateManyWithoutUserNestedInput
    portfolios?: PortfolioUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUncheckedUpdateManyWithoutUserNestedInput
    portfolios?: PortfolioUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeCreateInput = {
    id?: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
    user: UserCreateNestedOneWithoutResumesInput
    parsedData?: ResumeParsedDataCreateNestedOneWithoutResumeInput
  }

  export type ResumeUncheckedCreateInput = {
    id?: string
    userId: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
    parsedData?: ResumeParsedDataUncheckedCreateNestedOneWithoutResumeInput
  }

  export type ResumeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutResumesNestedInput
    parsedData?: ResumeParsedDataUpdateOneWithoutResumeNestedInput
  }

  export type ResumeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parsedData?: ResumeParsedDataUncheckedUpdateOneWithoutResumeNestedInput
  }

  export type ResumeCreateManyInput = {
    id?: string
    userId: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
  }

  export type ResumeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeParsedDataCreateInput = {
    id?: string
    basics: JsonNullValueInput | InputJsonValue
    skills: JsonNullValueInput | InputJsonValue
    experience: JsonNullValueInput | InputJsonValue
    education: JsonNullValueInput | InputJsonValue
    projects: JsonNullValueInput | InputJsonValue
    socials: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
    resume: ResumeCreateNestedOneWithoutParsedDataInput
  }

  export type ResumeParsedDataUncheckedCreateInput = {
    id?: string
    resumeId: string
    basics: JsonNullValueInput | InputJsonValue
    skills: JsonNullValueInput | InputJsonValue
    experience: JsonNullValueInput | InputJsonValue
    education: JsonNullValueInput | InputJsonValue
    projects: JsonNullValueInput | InputJsonValue
    socials: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type ResumeParsedDataUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    basics?: JsonNullValueInput | InputJsonValue
    skills?: JsonNullValueInput | InputJsonValue
    experience?: JsonNullValueInput | InputJsonValue
    education?: JsonNullValueInput | InputJsonValue
    projects?: JsonNullValueInput | InputJsonValue
    socials?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resume?: ResumeUpdateOneRequiredWithoutParsedDataNestedInput
  }

  export type ResumeParsedDataUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    basics?: JsonNullValueInput | InputJsonValue
    skills?: JsonNullValueInput | InputJsonValue
    experience?: JsonNullValueInput | InputJsonValue
    education?: JsonNullValueInput | InputJsonValue
    projects?: JsonNullValueInput | InputJsonValue
    socials?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeParsedDataCreateManyInput = {
    id?: string
    resumeId: string
    basics: JsonNullValueInput | InputJsonValue
    skills: JsonNullValueInput | InputJsonValue
    experience: JsonNullValueInput | InputJsonValue
    education: JsonNullValueInput | InputJsonValue
    projects: JsonNullValueInput | InputJsonValue
    socials: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type ResumeParsedDataUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    basics?: JsonNullValueInput | InputJsonValue
    skills?: JsonNullValueInput | InputJsonValue
    experience?: JsonNullValueInput | InputJsonValue
    education?: JsonNullValueInput | InputJsonValue
    projects?: JsonNullValueInput | InputJsonValue
    socials?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeParsedDataUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    basics?: JsonNullValueInput | InputJsonValue
    skills?: JsonNullValueInput | InputJsonValue
    experience?: JsonNullValueInput | InputJsonValue
    education?: JsonNullValueInput | InputJsonValue
    projects?: JsonNullValueInput | InputJsonValue
    socials?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioTemplateCreateInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
    portfolios?: PortfolioCreateNestedManyWithoutTemplateInput
    tags?: PortfolioTemplateTagCreateNestedManyWithoutPortfolioTemplateInput
  }

  export type PortfolioTemplateUncheckedCreateInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
    portfolios?: PortfolioUncheckedCreateNestedManyWithoutTemplateInput
    tags?: PortfolioTemplateTagUncheckedCreateNestedManyWithoutPortfolioTemplateInput
  }

  export type PortfolioTemplateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolios?: PortfolioUpdateManyWithoutTemplateNestedInput
    tags?: PortfolioTemplateTagUpdateManyWithoutPortfolioTemplateNestedInput
  }

  export type PortfolioTemplateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolios?: PortfolioUncheckedUpdateManyWithoutTemplateNestedInput
    tags?: PortfolioTemplateTagUncheckedUpdateManyWithoutPortfolioTemplateNestedInput
  }

  export type PortfolioTemplateCreateManyInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
  }

  export type PortfolioTemplateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioTemplateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TagCreateInput = {
    id?: string
    name: string
    templates?: PortfolioTemplateTagCreateNestedManyWithoutTagInput
  }

  export type TagUncheckedCreateInput = {
    id?: string
    name: string
    templates?: PortfolioTemplateTagUncheckedCreateNestedManyWithoutTagInput
  }

  export type TagUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    templates?: PortfolioTemplateTagUpdateManyWithoutTagNestedInput
  }

  export type TagUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    templates?: PortfolioTemplateTagUncheckedUpdateManyWithoutTagNestedInput
  }

  export type TagCreateManyInput = {
    id?: string
    name: string
  }

  export type TagUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TagUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioTemplateTagCreateInput = {
    id?: string
    portfolioTemplate: PortfolioTemplateCreateNestedOneWithoutTagsInput
    tag: TagCreateNestedOneWithoutTemplatesInput
  }

  export type PortfolioTemplateTagUncheckedCreateInput = {
    id?: string
    portfolioTemplateId: string
    tagId: string
  }

  export type PortfolioTemplateTagUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioTemplate?: PortfolioTemplateUpdateOneRequiredWithoutTagsNestedInput
    tag?: TagUpdateOneRequiredWithoutTemplatesNestedInput
  }

  export type PortfolioTemplateTagUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioTemplateId?: StringFieldUpdateOperationsInput | string
    tagId?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioTemplateTagCreateManyInput = {
    id?: string
    portfolioTemplateId: string
    tagId: string
  }

  export type PortfolioTemplateTagUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioTemplateTagUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioTemplateId?: StringFieldUpdateOperationsInput | string
    tagId?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioCreateInput = {
    id?: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutPortfoliosInput
    template: PortfolioTemplateCreateNestedOneWithoutPortfoliosInput
    sections?: PortfolioSectionConfigCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUncheckedCreateInput = {
    id?: string
    userId: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: PortfolioSectionConfigUncheckedCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigUncheckedCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicUncheckedCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPortfoliosNestedInput
    template?: PortfolioTemplateUpdateOneRequiredWithoutPortfoliosNestedInput
    sections?: PortfolioSectionConfigUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUncheckedUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUncheckedUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioCreateManyInput = {
    id?: string
    userId: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PortfolioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioSectionConfigCreateInput = {
    id?: string
    sectionKey: string
    orderIndex: number
    isVisible?: boolean
    portfolio: PortfolioCreateNestedOneWithoutSectionsInput
  }

  export type PortfolioSectionConfigUncheckedCreateInput = {
    id?: string
    portfolioId: string
    sectionKey: string
    orderIndex: number
    isVisible?: boolean
  }

  export type PortfolioSectionConfigUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    portfolio?: PortfolioUpdateOneRequiredWithoutSectionsNestedInput
  }

  export type PortfolioSectionConfigUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioId?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PortfolioSectionConfigCreateManyInput = {
    id?: string
    portfolioId: string
    sectionKey: string
    orderIndex: number
    isVisible?: boolean
  }

  export type PortfolioSectionConfigUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PortfolioSectionConfigUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioId?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PortfolioThemeConfigCreateInput = {
    id?: string
    themeName: string
    colors: JsonNullValueInput | InputJsonValue
    fonts: JsonNullValueInput | InputJsonValue
    layout: JsonNullValueInput | InputJsonValue
    portfolio: PortfolioCreateNestedOneWithoutThemeInput
  }

  export type PortfolioThemeConfigUncheckedCreateInput = {
    id?: string
    portfolioId: string
    themeName: string
    colors: JsonNullValueInput | InputJsonValue
    fonts: JsonNullValueInput | InputJsonValue
    layout: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    themeName?: StringFieldUpdateOperationsInput | string
    colors?: JsonNullValueInput | InputJsonValue
    fonts?: JsonNullValueInput | InputJsonValue
    layout?: JsonNullValueInput | InputJsonValue
    portfolio?: PortfolioUpdateOneRequiredWithoutThemeNestedInput
  }

  export type PortfolioThemeConfigUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioId?: StringFieldUpdateOperationsInput | string
    themeName?: StringFieldUpdateOperationsInput | string
    colors?: JsonNullValueInput | InputJsonValue
    fonts?: JsonNullValueInput | InputJsonValue
    layout?: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigCreateManyInput = {
    id?: string
    portfolioId: string
    themeName: string
    colors: JsonNullValueInput | InputJsonValue
    fonts: JsonNullValueInput | InputJsonValue
    layout: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    themeName?: StringFieldUpdateOperationsInput | string
    colors?: JsonNullValueInput | InputJsonValue
    fonts?: JsonNullValueInput | InputJsonValue
    layout?: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioId?: StringFieldUpdateOperationsInput | string
    themeName?: StringFieldUpdateOperationsInput | string
    colors?: JsonNullValueInput | InputJsonValue
    fonts?: JsonNullValueInput | InputJsonValue
    layout?: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioPublicCreateInput = {
    id?: string
    slug: string
    views?: number
    publishedAt?: Date | string
    portfolio: PortfolioCreateNestedOneWithoutPublicInput
  }

  export type PortfolioPublicUncheckedCreateInput = {
    id?: string
    portfolioId: string
    slug: string
    views?: number
    publishedAt?: Date | string
  }

  export type PortfolioPublicUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolio?: PortfolioUpdateOneRequiredWithoutPublicNestedInput
  }

  export type PortfolioPublicUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioId?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioPublicCreateManyInput = {
    id?: string
    portfolioId: string
    slug: string
    views?: number
    publishedAt?: Date | string
  }

  export type PortfolioPublicUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioPublicUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioId?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ResumeListRelationFilter = {
    every?: ResumeWhereInput
    some?: ResumeWhereInput
    none?: ResumeWhereInput
  }

  export type PortfolioListRelationFilter = {
    every?: PortfolioWhereInput
    some?: PortfolioWhereInput
    none?: PortfolioWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ResumeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PortfolioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumResumeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ResumeStatus | EnumResumeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResumeStatusFilter<$PrismaModel> | $Enums.ResumeStatus
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ResumeParsedDataNullableScalarRelationFilter = {
    is?: ResumeParsedDataWhereInput | null
    isNot?: ResumeParsedDataWhereInput | null
  }

  export type ResumeCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    originalFilename?: SortOrder
    fileUrl?: SortOrder
    fileType?: SortOrder
    fileHash?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
  }

  export type ResumeMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    originalFilename?: SortOrder
    fileUrl?: SortOrder
    fileType?: SortOrder
    fileHash?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
  }

  export type ResumeMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    originalFilename?: SortOrder
    fileUrl?: SortOrder
    fileType?: SortOrder
    fileHash?: SortOrder
    status?: SortOrder
    uploadedAt?: SortOrder
  }

  export type EnumResumeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResumeStatus | EnumResumeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResumeStatusWithAggregatesFilter<$PrismaModel> | $Enums.ResumeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResumeStatusFilter<$PrismaModel>
    _max?: NestedEnumResumeStatusFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ResumeScalarRelationFilter = {
    is?: ResumeWhereInput
    isNot?: ResumeWhereInput
  }

  export type ResumeParsedDataCountOrderByAggregateInput = {
    id?: SortOrder
    resumeId?: SortOrder
    basics?: SortOrder
    skills?: SortOrder
    experience?: SortOrder
    education?: SortOrder
    projects?: SortOrder
    socials?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeParsedDataMaxOrderByAggregateInput = {
    id?: SortOrder
    resumeId?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeParsedDataMinOrderByAggregateInput = {
    id?: SortOrder
    resumeId?: SortOrder
    updatedAt?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type PortfolioTemplateTagListRelationFilter = {
    every?: PortfolioTemplateTagWhereInput
    some?: PortfolioTemplateTagWhereInput
    none?: PortfolioTemplateTagWhereInput
  }

  export type PortfolioTemplateTagOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PortfolioTemplateCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    previewUrl?: SortOrder
    description?: SortOrder
    isPremium?: SortOrder
    createdAt?: SortOrder
  }

  export type PortfolioTemplateMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    previewUrl?: SortOrder
    description?: SortOrder
    isPremium?: SortOrder
    createdAt?: SortOrder
  }

  export type PortfolioTemplateMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    previewUrl?: SortOrder
    description?: SortOrder
    isPremium?: SortOrder
    createdAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type TagCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type TagMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type TagMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type PortfolioTemplateScalarRelationFilter = {
    is?: PortfolioTemplateWhereInput
    isNot?: PortfolioTemplateWhereInput
  }

  export type TagScalarRelationFilter = {
    is?: TagWhereInput
    isNot?: TagWhereInput
  }

  export type PortfolioTemplateTagPortfolioTemplateIdTagIdCompoundUniqueInput = {
    portfolioTemplateId: string
    tagId: string
  }

  export type PortfolioTemplateTagCountOrderByAggregateInput = {
    id?: SortOrder
    portfolioTemplateId?: SortOrder
    tagId?: SortOrder
  }

  export type PortfolioTemplateTagMaxOrderByAggregateInput = {
    id?: SortOrder
    portfolioTemplateId?: SortOrder
    tagId?: SortOrder
  }

  export type PortfolioTemplateTagMinOrderByAggregateInput = {
    id?: SortOrder
    portfolioTemplateId?: SortOrder
    tagId?: SortOrder
  }

  export type EnumPortfolioStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PortfolioStatus | EnumPortfolioStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPortfolioStatusFilter<$PrismaModel> | $Enums.PortfolioStatus
  }

  export type PortfolioSectionConfigListRelationFilter = {
    every?: PortfolioSectionConfigWhereInput
    some?: PortfolioSectionConfigWhereInput
    none?: PortfolioSectionConfigWhereInput
  }

  export type PortfolioThemeConfigNullableScalarRelationFilter = {
    is?: PortfolioThemeConfigWhereInput | null
    isNot?: PortfolioThemeConfigWhereInput | null
  }

  export type PortfolioPublicNullableScalarRelationFilter = {
    is?: PortfolioPublicWhereInput | null
    isNot?: PortfolioPublicWhereInput | null
  }

  export type PortfolioSectionConfigOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PortfolioCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    templateId?: SortOrder
    title?: SortOrder
    dataSnapshot?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PortfolioMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    templateId?: SortOrder
    title?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PortfolioMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    templateId?: SortOrder
    title?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumPortfolioStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PortfolioStatus | EnumPortfolioStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPortfolioStatusWithAggregatesFilter<$PrismaModel> | $Enums.PortfolioStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPortfolioStatusFilter<$PrismaModel>
    _max?: NestedEnumPortfolioStatusFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type PortfolioScalarRelationFilter = {
    is?: PortfolioWhereInput
    isNot?: PortfolioWhereInput
  }

  export type PortfolioSectionConfigCountOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    sectionKey?: SortOrder
    orderIndex?: SortOrder
    isVisible?: SortOrder
  }

  export type PortfolioSectionConfigAvgOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type PortfolioSectionConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    sectionKey?: SortOrder
    orderIndex?: SortOrder
    isVisible?: SortOrder
  }

  export type PortfolioSectionConfigMinOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    sectionKey?: SortOrder
    orderIndex?: SortOrder
    isVisible?: SortOrder
  }

  export type PortfolioSectionConfigSumOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type PortfolioThemeConfigCountOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    themeName?: SortOrder
    colors?: SortOrder
    fonts?: SortOrder
    layout?: SortOrder
  }

  export type PortfolioThemeConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    themeName?: SortOrder
  }

  export type PortfolioThemeConfigMinOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    themeName?: SortOrder
  }

  export type PortfolioPublicCountOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    slug?: SortOrder
    views?: SortOrder
    publishedAt?: SortOrder
  }

  export type PortfolioPublicAvgOrderByAggregateInput = {
    views?: SortOrder
  }

  export type PortfolioPublicMaxOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    slug?: SortOrder
    views?: SortOrder
    publishedAt?: SortOrder
  }

  export type PortfolioPublicMinOrderByAggregateInput = {
    id?: SortOrder
    portfolioId?: SortOrder
    slug?: SortOrder
    views?: SortOrder
    publishedAt?: SortOrder
  }

  export type PortfolioPublicSumOrderByAggregateInput = {
    views?: SortOrder
  }

  export type ResumeCreateNestedManyWithoutUserInput = {
    create?: XOR<ResumeCreateWithoutUserInput, ResumeUncheckedCreateWithoutUserInput> | ResumeCreateWithoutUserInput[] | ResumeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutUserInput | ResumeCreateOrConnectWithoutUserInput[]
    createMany?: ResumeCreateManyUserInputEnvelope
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
  }

  export type PortfolioCreateNestedManyWithoutUserInput = {
    create?: XOR<PortfolioCreateWithoutUserInput, PortfolioUncheckedCreateWithoutUserInput> | PortfolioCreateWithoutUserInput[] | PortfolioUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutUserInput | PortfolioCreateOrConnectWithoutUserInput[]
    createMany?: PortfolioCreateManyUserInputEnvelope
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
  }

  export type ResumeUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ResumeCreateWithoutUserInput, ResumeUncheckedCreateWithoutUserInput> | ResumeCreateWithoutUserInput[] | ResumeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutUserInput | ResumeCreateOrConnectWithoutUserInput[]
    createMany?: ResumeCreateManyUserInputEnvelope
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
  }

  export type PortfolioUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PortfolioCreateWithoutUserInput, PortfolioUncheckedCreateWithoutUserInput> | PortfolioCreateWithoutUserInput[] | PortfolioUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutUserInput | PortfolioCreateOrConnectWithoutUserInput[]
    createMany?: PortfolioCreateManyUserInputEnvelope
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ResumeUpdateManyWithoutUserNestedInput = {
    create?: XOR<ResumeCreateWithoutUserInput, ResumeUncheckedCreateWithoutUserInput> | ResumeCreateWithoutUserInput[] | ResumeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutUserInput | ResumeCreateOrConnectWithoutUserInput[]
    upsert?: ResumeUpsertWithWhereUniqueWithoutUserInput | ResumeUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ResumeCreateManyUserInputEnvelope
    set?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    disconnect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    delete?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    update?: ResumeUpdateWithWhereUniqueWithoutUserInput | ResumeUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ResumeUpdateManyWithWhereWithoutUserInput | ResumeUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
  }

  export type PortfolioUpdateManyWithoutUserNestedInput = {
    create?: XOR<PortfolioCreateWithoutUserInput, PortfolioUncheckedCreateWithoutUserInput> | PortfolioCreateWithoutUserInput[] | PortfolioUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutUserInput | PortfolioCreateOrConnectWithoutUserInput[]
    upsert?: PortfolioUpsertWithWhereUniqueWithoutUserInput | PortfolioUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PortfolioCreateManyUserInputEnvelope
    set?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    disconnect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    delete?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    update?: PortfolioUpdateWithWhereUniqueWithoutUserInput | PortfolioUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PortfolioUpdateManyWithWhereWithoutUserInput | PortfolioUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PortfolioScalarWhereInput | PortfolioScalarWhereInput[]
  }

  export type ResumeUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ResumeCreateWithoutUserInput, ResumeUncheckedCreateWithoutUserInput> | ResumeCreateWithoutUserInput[] | ResumeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutUserInput | ResumeCreateOrConnectWithoutUserInput[]
    upsert?: ResumeUpsertWithWhereUniqueWithoutUserInput | ResumeUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ResumeCreateManyUserInputEnvelope
    set?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    disconnect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    delete?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    update?: ResumeUpdateWithWhereUniqueWithoutUserInput | ResumeUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ResumeUpdateManyWithWhereWithoutUserInput | ResumeUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
  }

  export type PortfolioUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PortfolioCreateWithoutUserInput, PortfolioUncheckedCreateWithoutUserInput> | PortfolioCreateWithoutUserInput[] | PortfolioUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutUserInput | PortfolioCreateOrConnectWithoutUserInput[]
    upsert?: PortfolioUpsertWithWhereUniqueWithoutUserInput | PortfolioUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PortfolioCreateManyUserInputEnvelope
    set?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    disconnect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    delete?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    update?: PortfolioUpdateWithWhereUniqueWithoutUserInput | PortfolioUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PortfolioUpdateManyWithWhereWithoutUserInput | PortfolioUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PortfolioScalarWhereInput | PortfolioScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutResumesInput = {
    create?: XOR<UserCreateWithoutResumesInput, UserUncheckedCreateWithoutResumesInput>
    connectOrCreate?: UserCreateOrConnectWithoutResumesInput
    connect?: UserWhereUniqueInput
  }

  export type ResumeParsedDataCreateNestedOneWithoutResumeInput = {
    create?: XOR<ResumeParsedDataCreateWithoutResumeInput, ResumeParsedDataUncheckedCreateWithoutResumeInput>
    connectOrCreate?: ResumeParsedDataCreateOrConnectWithoutResumeInput
    connect?: ResumeParsedDataWhereUniqueInput
  }

  export type ResumeParsedDataUncheckedCreateNestedOneWithoutResumeInput = {
    create?: XOR<ResumeParsedDataCreateWithoutResumeInput, ResumeParsedDataUncheckedCreateWithoutResumeInput>
    connectOrCreate?: ResumeParsedDataCreateOrConnectWithoutResumeInput
    connect?: ResumeParsedDataWhereUniqueInput
  }

  export type EnumResumeStatusFieldUpdateOperationsInput = {
    set?: $Enums.ResumeStatus
  }

  export type UserUpdateOneRequiredWithoutResumesNestedInput = {
    create?: XOR<UserCreateWithoutResumesInput, UserUncheckedCreateWithoutResumesInput>
    connectOrCreate?: UserCreateOrConnectWithoutResumesInput
    upsert?: UserUpsertWithoutResumesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutResumesInput, UserUpdateWithoutResumesInput>, UserUncheckedUpdateWithoutResumesInput>
  }

  export type ResumeParsedDataUpdateOneWithoutResumeNestedInput = {
    create?: XOR<ResumeParsedDataCreateWithoutResumeInput, ResumeParsedDataUncheckedCreateWithoutResumeInput>
    connectOrCreate?: ResumeParsedDataCreateOrConnectWithoutResumeInput
    upsert?: ResumeParsedDataUpsertWithoutResumeInput
    disconnect?: ResumeParsedDataWhereInput | boolean
    delete?: ResumeParsedDataWhereInput | boolean
    connect?: ResumeParsedDataWhereUniqueInput
    update?: XOR<XOR<ResumeParsedDataUpdateToOneWithWhereWithoutResumeInput, ResumeParsedDataUpdateWithoutResumeInput>, ResumeParsedDataUncheckedUpdateWithoutResumeInput>
  }

  export type ResumeParsedDataUncheckedUpdateOneWithoutResumeNestedInput = {
    create?: XOR<ResumeParsedDataCreateWithoutResumeInput, ResumeParsedDataUncheckedCreateWithoutResumeInput>
    connectOrCreate?: ResumeParsedDataCreateOrConnectWithoutResumeInput
    upsert?: ResumeParsedDataUpsertWithoutResumeInput
    disconnect?: ResumeParsedDataWhereInput | boolean
    delete?: ResumeParsedDataWhereInput | boolean
    connect?: ResumeParsedDataWhereUniqueInput
    update?: XOR<XOR<ResumeParsedDataUpdateToOneWithWhereWithoutResumeInput, ResumeParsedDataUpdateWithoutResumeInput>, ResumeParsedDataUncheckedUpdateWithoutResumeInput>
  }

  export type ResumeCreateNestedOneWithoutParsedDataInput = {
    create?: XOR<ResumeCreateWithoutParsedDataInput, ResumeUncheckedCreateWithoutParsedDataInput>
    connectOrCreate?: ResumeCreateOrConnectWithoutParsedDataInput
    connect?: ResumeWhereUniqueInput
  }

  export type ResumeUpdateOneRequiredWithoutParsedDataNestedInput = {
    create?: XOR<ResumeCreateWithoutParsedDataInput, ResumeUncheckedCreateWithoutParsedDataInput>
    connectOrCreate?: ResumeCreateOrConnectWithoutParsedDataInput
    upsert?: ResumeUpsertWithoutParsedDataInput
    connect?: ResumeWhereUniqueInput
    update?: XOR<XOR<ResumeUpdateToOneWithWhereWithoutParsedDataInput, ResumeUpdateWithoutParsedDataInput>, ResumeUncheckedUpdateWithoutParsedDataInput>
  }

  export type PortfolioCreateNestedManyWithoutTemplateInput = {
    create?: XOR<PortfolioCreateWithoutTemplateInput, PortfolioUncheckedCreateWithoutTemplateInput> | PortfolioCreateWithoutTemplateInput[] | PortfolioUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutTemplateInput | PortfolioCreateOrConnectWithoutTemplateInput[]
    createMany?: PortfolioCreateManyTemplateInputEnvelope
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
  }

  export type PortfolioTemplateTagCreateNestedManyWithoutPortfolioTemplateInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput> | PortfolioTemplateTagCreateWithoutPortfolioTemplateInput[] | PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput | PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput[]
    createMany?: PortfolioTemplateTagCreateManyPortfolioTemplateInputEnvelope
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
  }

  export type PortfolioUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<PortfolioCreateWithoutTemplateInput, PortfolioUncheckedCreateWithoutTemplateInput> | PortfolioCreateWithoutTemplateInput[] | PortfolioUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutTemplateInput | PortfolioCreateOrConnectWithoutTemplateInput[]
    createMany?: PortfolioCreateManyTemplateInputEnvelope
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
  }

  export type PortfolioTemplateTagUncheckedCreateNestedManyWithoutPortfolioTemplateInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput> | PortfolioTemplateTagCreateWithoutPortfolioTemplateInput[] | PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput | PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput[]
    createMany?: PortfolioTemplateTagCreateManyPortfolioTemplateInputEnvelope
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type PortfolioUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<PortfolioCreateWithoutTemplateInput, PortfolioUncheckedCreateWithoutTemplateInput> | PortfolioCreateWithoutTemplateInput[] | PortfolioUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutTemplateInput | PortfolioCreateOrConnectWithoutTemplateInput[]
    upsert?: PortfolioUpsertWithWhereUniqueWithoutTemplateInput | PortfolioUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: PortfolioCreateManyTemplateInputEnvelope
    set?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    disconnect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    delete?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    update?: PortfolioUpdateWithWhereUniqueWithoutTemplateInput | PortfolioUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: PortfolioUpdateManyWithWhereWithoutTemplateInput | PortfolioUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: PortfolioScalarWhereInput | PortfolioScalarWhereInput[]
  }

  export type PortfolioTemplateTagUpdateManyWithoutPortfolioTemplateNestedInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput> | PortfolioTemplateTagCreateWithoutPortfolioTemplateInput[] | PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput | PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput[]
    upsert?: PortfolioTemplateTagUpsertWithWhereUniqueWithoutPortfolioTemplateInput | PortfolioTemplateTagUpsertWithWhereUniqueWithoutPortfolioTemplateInput[]
    createMany?: PortfolioTemplateTagCreateManyPortfolioTemplateInputEnvelope
    set?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    disconnect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    delete?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    update?: PortfolioTemplateTagUpdateWithWhereUniqueWithoutPortfolioTemplateInput | PortfolioTemplateTagUpdateWithWhereUniqueWithoutPortfolioTemplateInput[]
    updateMany?: PortfolioTemplateTagUpdateManyWithWhereWithoutPortfolioTemplateInput | PortfolioTemplateTagUpdateManyWithWhereWithoutPortfolioTemplateInput[]
    deleteMany?: PortfolioTemplateTagScalarWhereInput | PortfolioTemplateTagScalarWhereInput[]
  }

  export type PortfolioUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<PortfolioCreateWithoutTemplateInput, PortfolioUncheckedCreateWithoutTemplateInput> | PortfolioCreateWithoutTemplateInput[] | PortfolioUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: PortfolioCreateOrConnectWithoutTemplateInput | PortfolioCreateOrConnectWithoutTemplateInput[]
    upsert?: PortfolioUpsertWithWhereUniqueWithoutTemplateInput | PortfolioUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: PortfolioCreateManyTemplateInputEnvelope
    set?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    disconnect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    delete?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    connect?: PortfolioWhereUniqueInput | PortfolioWhereUniqueInput[]
    update?: PortfolioUpdateWithWhereUniqueWithoutTemplateInput | PortfolioUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: PortfolioUpdateManyWithWhereWithoutTemplateInput | PortfolioUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: PortfolioScalarWhereInput | PortfolioScalarWhereInput[]
  }

  export type PortfolioTemplateTagUncheckedUpdateManyWithoutPortfolioTemplateNestedInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput> | PortfolioTemplateTagCreateWithoutPortfolioTemplateInput[] | PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput | PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput[]
    upsert?: PortfolioTemplateTagUpsertWithWhereUniqueWithoutPortfolioTemplateInput | PortfolioTemplateTagUpsertWithWhereUniqueWithoutPortfolioTemplateInput[]
    createMany?: PortfolioTemplateTagCreateManyPortfolioTemplateInputEnvelope
    set?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    disconnect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    delete?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    update?: PortfolioTemplateTagUpdateWithWhereUniqueWithoutPortfolioTemplateInput | PortfolioTemplateTagUpdateWithWhereUniqueWithoutPortfolioTemplateInput[]
    updateMany?: PortfolioTemplateTagUpdateManyWithWhereWithoutPortfolioTemplateInput | PortfolioTemplateTagUpdateManyWithWhereWithoutPortfolioTemplateInput[]
    deleteMany?: PortfolioTemplateTagScalarWhereInput | PortfolioTemplateTagScalarWhereInput[]
  }

  export type PortfolioTemplateTagCreateNestedManyWithoutTagInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutTagInput, PortfolioTemplateTagUncheckedCreateWithoutTagInput> | PortfolioTemplateTagCreateWithoutTagInput[] | PortfolioTemplateTagUncheckedCreateWithoutTagInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutTagInput | PortfolioTemplateTagCreateOrConnectWithoutTagInput[]
    createMany?: PortfolioTemplateTagCreateManyTagInputEnvelope
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
  }

  export type PortfolioTemplateTagUncheckedCreateNestedManyWithoutTagInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutTagInput, PortfolioTemplateTagUncheckedCreateWithoutTagInput> | PortfolioTemplateTagCreateWithoutTagInput[] | PortfolioTemplateTagUncheckedCreateWithoutTagInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutTagInput | PortfolioTemplateTagCreateOrConnectWithoutTagInput[]
    createMany?: PortfolioTemplateTagCreateManyTagInputEnvelope
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
  }

  export type PortfolioTemplateTagUpdateManyWithoutTagNestedInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutTagInput, PortfolioTemplateTagUncheckedCreateWithoutTagInput> | PortfolioTemplateTagCreateWithoutTagInput[] | PortfolioTemplateTagUncheckedCreateWithoutTagInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutTagInput | PortfolioTemplateTagCreateOrConnectWithoutTagInput[]
    upsert?: PortfolioTemplateTagUpsertWithWhereUniqueWithoutTagInput | PortfolioTemplateTagUpsertWithWhereUniqueWithoutTagInput[]
    createMany?: PortfolioTemplateTagCreateManyTagInputEnvelope
    set?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    disconnect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    delete?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    update?: PortfolioTemplateTagUpdateWithWhereUniqueWithoutTagInput | PortfolioTemplateTagUpdateWithWhereUniqueWithoutTagInput[]
    updateMany?: PortfolioTemplateTagUpdateManyWithWhereWithoutTagInput | PortfolioTemplateTagUpdateManyWithWhereWithoutTagInput[]
    deleteMany?: PortfolioTemplateTagScalarWhereInput | PortfolioTemplateTagScalarWhereInput[]
  }

  export type PortfolioTemplateTagUncheckedUpdateManyWithoutTagNestedInput = {
    create?: XOR<PortfolioTemplateTagCreateWithoutTagInput, PortfolioTemplateTagUncheckedCreateWithoutTagInput> | PortfolioTemplateTagCreateWithoutTagInput[] | PortfolioTemplateTagUncheckedCreateWithoutTagInput[]
    connectOrCreate?: PortfolioTemplateTagCreateOrConnectWithoutTagInput | PortfolioTemplateTagCreateOrConnectWithoutTagInput[]
    upsert?: PortfolioTemplateTagUpsertWithWhereUniqueWithoutTagInput | PortfolioTemplateTagUpsertWithWhereUniqueWithoutTagInput[]
    createMany?: PortfolioTemplateTagCreateManyTagInputEnvelope
    set?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    disconnect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    delete?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    connect?: PortfolioTemplateTagWhereUniqueInput | PortfolioTemplateTagWhereUniqueInput[]
    update?: PortfolioTemplateTagUpdateWithWhereUniqueWithoutTagInput | PortfolioTemplateTagUpdateWithWhereUniqueWithoutTagInput[]
    updateMany?: PortfolioTemplateTagUpdateManyWithWhereWithoutTagInput | PortfolioTemplateTagUpdateManyWithWhereWithoutTagInput[]
    deleteMany?: PortfolioTemplateTagScalarWhereInput | PortfolioTemplateTagScalarWhereInput[]
  }

  export type PortfolioTemplateCreateNestedOneWithoutTagsInput = {
    create?: XOR<PortfolioTemplateCreateWithoutTagsInput, PortfolioTemplateUncheckedCreateWithoutTagsInput>
    connectOrCreate?: PortfolioTemplateCreateOrConnectWithoutTagsInput
    connect?: PortfolioTemplateWhereUniqueInput
  }

  export type TagCreateNestedOneWithoutTemplatesInput = {
    create?: XOR<TagCreateWithoutTemplatesInput, TagUncheckedCreateWithoutTemplatesInput>
    connectOrCreate?: TagCreateOrConnectWithoutTemplatesInput
    connect?: TagWhereUniqueInput
  }

  export type PortfolioTemplateUpdateOneRequiredWithoutTagsNestedInput = {
    create?: XOR<PortfolioTemplateCreateWithoutTagsInput, PortfolioTemplateUncheckedCreateWithoutTagsInput>
    connectOrCreate?: PortfolioTemplateCreateOrConnectWithoutTagsInput
    upsert?: PortfolioTemplateUpsertWithoutTagsInput
    connect?: PortfolioTemplateWhereUniqueInput
    update?: XOR<XOR<PortfolioTemplateUpdateToOneWithWhereWithoutTagsInput, PortfolioTemplateUpdateWithoutTagsInput>, PortfolioTemplateUncheckedUpdateWithoutTagsInput>
  }

  export type TagUpdateOneRequiredWithoutTemplatesNestedInput = {
    create?: XOR<TagCreateWithoutTemplatesInput, TagUncheckedCreateWithoutTemplatesInput>
    connectOrCreate?: TagCreateOrConnectWithoutTemplatesInput
    upsert?: TagUpsertWithoutTemplatesInput
    connect?: TagWhereUniqueInput
    update?: XOR<XOR<TagUpdateToOneWithWhereWithoutTemplatesInput, TagUpdateWithoutTemplatesInput>, TagUncheckedUpdateWithoutTemplatesInput>
  }

  export type UserCreateNestedOneWithoutPortfoliosInput = {
    create?: XOR<UserCreateWithoutPortfoliosInput, UserUncheckedCreateWithoutPortfoliosInput>
    connectOrCreate?: UserCreateOrConnectWithoutPortfoliosInput
    connect?: UserWhereUniqueInput
  }

  export type PortfolioTemplateCreateNestedOneWithoutPortfoliosInput = {
    create?: XOR<PortfolioTemplateCreateWithoutPortfoliosInput, PortfolioTemplateUncheckedCreateWithoutPortfoliosInput>
    connectOrCreate?: PortfolioTemplateCreateOrConnectWithoutPortfoliosInput
    connect?: PortfolioTemplateWhereUniqueInput
  }

  export type PortfolioSectionConfigCreateNestedManyWithoutPortfolioInput = {
    create?: XOR<PortfolioSectionConfigCreateWithoutPortfolioInput, PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput> | PortfolioSectionConfigCreateWithoutPortfolioInput[] | PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput[]
    connectOrCreate?: PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput | PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput[]
    createMany?: PortfolioSectionConfigCreateManyPortfolioInputEnvelope
    connect?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
  }

  export type PortfolioThemeConfigCreateNestedOneWithoutPortfolioInput = {
    create?: XOR<PortfolioThemeConfigCreateWithoutPortfolioInput, PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioThemeConfigCreateOrConnectWithoutPortfolioInput
    connect?: PortfolioThemeConfigWhereUniqueInput
  }

  export type PortfolioPublicCreateNestedOneWithoutPortfolioInput = {
    create?: XOR<PortfolioPublicCreateWithoutPortfolioInput, PortfolioPublicUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioPublicCreateOrConnectWithoutPortfolioInput
    connect?: PortfolioPublicWhereUniqueInput
  }

  export type PortfolioSectionConfigUncheckedCreateNestedManyWithoutPortfolioInput = {
    create?: XOR<PortfolioSectionConfigCreateWithoutPortfolioInput, PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput> | PortfolioSectionConfigCreateWithoutPortfolioInput[] | PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput[]
    connectOrCreate?: PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput | PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput[]
    createMany?: PortfolioSectionConfigCreateManyPortfolioInputEnvelope
    connect?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
  }

  export type PortfolioThemeConfigUncheckedCreateNestedOneWithoutPortfolioInput = {
    create?: XOR<PortfolioThemeConfigCreateWithoutPortfolioInput, PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioThemeConfigCreateOrConnectWithoutPortfolioInput
    connect?: PortfolioThemeConfigWhereUniqueInput
  }

  export type PortfolioPublicUncheckedCreateNestedOneWithoutPortfolioInput = {
    create?: XOR<PortfolioPublicCreateWithoutPortfolioInput, PortfolioPublicUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioPublicCreateOrConnectWithoutPortfolioInput
    connect?: PortfolioPublicWhereUniqueInput
  }

  export type EnumPortfolioStatusFieldUpdateOperationsInput = {
    set?: $Enums.PortfolioStatus
  }

  export type UserUpdateOneRequiredWithoutPortfoliosNestedInput = {
    create?: XOR<UserCreateWithoutPortfoliosInput, UserUncheckedCreateWithoutPortfoliosInput>
    connectOrCreate?: UserCreateOrConnectWithoutPortfoliosInput
    upsert?: UserUpsertWithoutPortfoliosInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPortfoliosInput, UserUpdateWithoutPortfoliosInput>, UserUncheckedUpdateWithoutPortfoliosInput>
  }

  export type PortfolioTemplateUpdateOneRequiredWithoutPortfoliosNestedInput = {
    create?: XOR<PortfolioTemplateCreateWithoutPortfoliosInput, PortfolioTemplateUncheckedCreateWithoutPortfoliosInput>
    connectOrCreate?: PortfolioTemplateCreateOrConnectWithoutPortfoliosInput
    upsert?: PortfolioTemplateUpsertWithoutPortfoliosInput
    connect?: PortfolioTemplateWhereUniqueInput
    update?: XOR<XOR<PortfolioTemplateUpdateToOneWithWhereWithoutPortfoliosInput, PortfolioTemplateUpdateWithoutPortfoliosInput>, PortfolioTemplateUncheckedUpdateWithoutPortfoliosInput>
  }

  export type PortfolioSectionConfigUpdateManyWithoutPortfolioNestedInput = {
    create?: XOR<PortfolioSectionConfigCreateWithoutPortfolioInput, PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput> | PortfolioSectionConfigCreateWithoutPortfolioInput[] | PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput[]
    connectOrCreate?: PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput | PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput[]
    upsert?: PortfolioSectionConfigUpsertWithWhereUniqueWithoutPortfolioInput | PortfolioSectionConfigUpsertWithWhereUniqueWithoutPortfolioInput[]
    createMany?: PortfolioSectionConfigCreateManyPortfolioInputEnvelope
    set?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    disconnect?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    delete?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    connect?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    update?: PortfolioSectionConfigUpdateWithWhereUniqueWithoutPortfolioInput | PortfolioSectionConfigUpdateWithWhereUniqueWithoutPortfolioInput[]
    updateMany?: PortfolioSectionConfigUpdateManyWithWhereWithoutPortfolioInput | PortfolioSectionConfigUpdateManyWithWhereWithoutPortfolioInput[]
    deleteMany?: PortfolioSectionConfigScalarWhereInput | PortfolioSectionConfigScalarWhereInput[]
  }

  export type PortfolioThemeConfigUpdateOneWithoutPortfolioNestedInput = {
    create?: XOR<PortfolioThemeConfigCreateWithoutPortfolioInput, PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioThemeConfigCreateOrConnectWithoutPortfolioInput
    upsert?: PortfolioThemeConfigUpsertWithoutPortfolioInput
    disconnect?: PortfolioThemeConfigWhereInput | boolean
    delete?: PortfolioThemeConfigWhereInput | boolean
    connect?: PortfolioThemeConfigWhereUniqueInput
    update?: XOR<XOR<PortfolioThemeConfigUpdateToOneWithWhereWithoutPortfolioInput, PortfolioThemeConfigUpdateWithoutPortfolioInput>, PortfolioThemeConfigUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioPublicUpdateOneWithoutPortfolioNestedInput = {
    create?: XOR<PortfolioPublicCreateWithoutPortfolioInput, PortfolioPublicUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioPublicCreateOrConnectWithoutPortfolioInput
    upsert?: PortfolioPublicUpsertWithoutPortfolioInput
    disconnect?: PortfolioPublicWhereInput | boolean
    delete?: PortfolioPublicWhereInput | boolean
    connect?: PortfolioPublicWhereUniqueInput
    update?: XOR<XOR<PortfolioPublicUpdateToOneWithWhereWithoutPortfolioInput, PortfolioPublicUpdateWithoutPortfolioInput>, PortfolioPublicUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioNestedInput = {
    create?: XOR<PortfolioSectionConfigCreateWithoutPortfolioInput, PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput> | PortfolioSectionConfigCreateWithoutPortfolioInput[] | PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput[]
    connectOrCreate?: PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput | PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput[]
    upsert?: PortfolioSectionConfigUpsertWithWhereUniqueWithoutPortfolioInput | PortfolioSectionConfigUpsertWithWhereUniqueWithoutPortfolioInput[]
    createMany?: PortfolioSectionConfigCreateManyPortfolioInputEnvelope
    set?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    disconnect?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    delete?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    connect?: PortfolioSectionConfigWhereUniqueInput | PortfolioSectionConfigWhereUniqueInput[]
    update?: PortfolioSectionConfigUpdateWithWhereUniqueWithoutPortfolioInput | PortfolioSectionConfigUpdateWithWhereUniqueWithoutPortfolioInput[]
    updateMany?: PortfolioSectionConfigUpdateManyWithWhereWithoutPortfolioInput | PortfolioSectionConfigUpdateManyWithWhereWithoutPortfolioInput[]
    deleteMany?: PortfolioSectionConfigScalarWhereInput | PortfolioSectionConfigScalarWhereInput[]
  }

  export type PortfolioThemeConfigUncheckedUpdateOneWithoutPortfolioNestedInput = {
    create?: XOR<PortfolioThemeConfigCreateWithoutPortfolioInput, PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioThemeConfigCreateOrConnectWithoutPortfolioInput
    upsert?: PortfolioThemeConfigUpsertWithoutPortfolioInput
    disconnect?: PortfolioThemeConfigWhereInput | boolean
    delete?: PortfolioThemeConfigWhereInput | boolean
    connect?: PortfolioThemeConfigWhereUniqueInput
    update?: XOR<XOR<PortfolioThemeConfigUpdateToOneWithWhereWithoutPortfolioInput, PortfolioThemeConfigUpdateWithoutPortfolioInput>, PortfolioThemeConfigUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioPublicUncheckedUpdateOneWithoutPortfolioNestedInput = {
    create?: XOR<PortfolioPublicCreateWithoutPortfolioInput, PortfolioPublicUncheckedCreateWithoutPortfolioInput>
    connectOrCreate?: PortfolioPublicCreateOrConnectWithoutPortfolioInput
    upsert?: PortfolioPublicUpsertWithoutPortfolioInput
    disconnect?: PortfolioPublicWhereInput | boolean
    delete?: PortfolioPublicWhereInput | boolean
    connect?: PortfolioPublicWhereUniqueInput
    update?: XOR<XOR<PortfolioPublicUpdateToOneWithWhereWithoutPortfolioInput, PortfolioPublicUpdateWithoutPortfolioInput>, PortfolioPublicUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioCreateNestedOneWithoutSectionsInput = {
    create?: XOR<PortfolioCreateWithoutSectionsInput, PortfolioUncheckedCreateWithoutSectionsInput>
    connectOrCreate?: PortfolioCreateOrConnectWithoutSectionsInput
    connect?: PortfolioWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PortfolioUpdateOneRequiredWithoutSectionsNestedInput = {
    create?: XOR<PortfolioCreateWithoutSectionsInput, PortfolioUncheckedCreateWithoutSectionsInput>
    connectOrCreate?: PortfolioCreateOrConnectWithoutSectionsInput
    upsert?: PortfolioUpsertWithoutSectionsInput
    connect?: PortfolioWhereUniqueInput
    update?: XOR<XOR<PortfolioUpdateToOneWithWhereWithoutSectionsInput, PortfolioUpdateWithoutSectionsInput>, PortfolioUncheckedUpdateWithoutSectionsInput>
  }

  export type PortfolioCreateNestedOneWithoutThemeInput = {
    create?: XOR<PortfolioCreateWithoutThemeInput, PortfolioUncheckedCreateWithoutThemeInput>
    connectOrCreate?: PortfolioCreateOrConnectWithoutThemeInput
    connect?: PortfolioWhereUniqueInput
  }

  export type PortfolioUpdateOneRequiredWithoutThemeNestedInput = {
    create?: XOR<PortfolioCreateWithoutThemeInput, PortfolioUncheckedCreateWithoutThemeInput>
    connectOrCreate?: PortfolioCreateOrConnectWithoutThemeInput
    upsert?: PortfolioUpsertWithoutThemeInput
    connect?: PortfolioWhereUniqueInput
    update?: XOR<XOR<PortfolioUpdateToOneWithWhereWithoutThemeInput, PortfolioUpdateWithoutThemeInput>, PortfolioUncheckedUpdateWithoutThemeInput>
  }

  export type PortfolioCreateNestedOneWithoutPublicInput = {
    create?: XOR<PortfolioCreateWithoutPublicInput, PortfolioUncheckedCreateWithoutPublicInput>
    connectOrCreate?: PortfolioCreateOrConnectWithoutPublicInput
    connect?: PortfolioWhereUniqueInput
  }

  export type PortfolioUpdateOneRequiredWithoutPublicNestedInput = {
    create?: XOR<PortfolioCreateWithoutPublicInput, PortfolioUncheckedCreateWithoutPublicInput>
    connectOrCreate?: PortfolioCreateOrConnectWithoutPublicInput
    upsert?: PortfolioUpsertWithoutPublicInput
    connect?: PortfolioWhereUniqueInput
    update?: XOR<XOR<PortfolioUpdateToOneWithWhereWithoutPublicInput, PortfolioUpdateWithoutPublicInput>, PortfolioUncheckedUpdateWithoutPublicInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumResumeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ResumeStatus | EnumResumeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResumeStatusFilter<$PrismaModel> | $Enums.ResumeStatus
  }

  export type NestedEnumResumeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResumeStatus | EnumResumeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResumeStatus[] | ListEnumResumeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResumeStatusWithAggregatesFilter<$PrismaModel> | $Enums.ResumeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResumeStatusFilter<$PrismaModel>
    _max?: NestedEnumResumeStatusFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumPortfolioStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PortfolioStatus | EnumPortfolioStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPortfolioStatusFilter<$PrismaModel> | $Enums.PortfolioStatus
  }

  export type NestedEnumPortfolioStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PortfolioStatus | EnumPortfolioStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PortfolioStatus[] | ListEnumPortfolioStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPortfolioStatusWithAggregatesFilter<$PrismaModel> | $Enums.PortfolioStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPortfolioStatusFilter<$PrismaModel>
    _max?: NestedEnumPortfolioStatusFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type ResumeCreateWithoutUserInput = {
    id?: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
    parsedData?: ResumeParsedDataCreateNestedOneWithoutResumeInput
  }

  export type ResumeUncheckedCreateWithoutUserInput = {
    id?: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
    parsedData?: ResumeParsedDataUncheckedCreateNestedOneWithoutResumeInput
  }

  export type ResumeCreateOrConnectWithoutUserInput = {
    where: ResumeWhereUniqueInput
    create: XOR<ResumeCreateWithoutUserInput, ResumeUncheckedCreateWithoutUserInput>
  }

  export type ResumeCreateManyUserInputEnvelope = {
    data: ResumeCreateManyUserInput | ResumeCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PortfolioCreateWithoutUserInput = {
    id?: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    template: PortfolioTemplateCreateNestedOneWithoutPortfoliosInput
    sections?: PortfolioSectionConfigCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUncheckedCreateWithoutUserInput = {
    id?: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: PortfolioSectionConfigUncheckedCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigUncheckedCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicUncheckedCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioCreateOrConnectWithoutUserInput = {
    where: PortfolioWhereUniqueInput
    create: XOR<PortfolioCreateWithoutUserInput, PortfolioUncheckedCreateWithoutUserInput>
  }

  export type PortfolioCreateManyUserInputEnvelope = {
    data: PortfolioCreateManyUserInput | PortfolioCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ResumeUpsertWithWhereUniqueWithoutUserInput = {
    where: ResumeWhereUniqueInput
    update: XOR<ResumeUpdateWithoutUserInput, ResumeUncheckedUpdateWithoutUserInput>
    create: XOR<ResumeCreateWithoutUserInput, ResumeUncheckedCreateWithoutUserInput>
  }

  export type ResumeUpdateWithWhereUniqueWithoutUserInput = {
    where: ResumeWhereUniqueInput
    data: XOR<ResumeUpdateWithoutUserInput, ResumeUncheckedUpdateWithoutUserInput>
  }

  export type ResumeUpdateManyWithWhereWithoutUserInput = {
    where: ResumeScalarWhereInput
    data: XOR<ResumeUpdateManyMutationInput, ResumeUncheckedUpdateManyWithoutUserInput>
  }

  export type ResumeScalarWhereInput = {
    AND?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
    OR?: ResumeScalarWhereInput[]
    NOT?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
    id?: StringFilter<"Resume"> | string
    userId?: StringFilter<"Resume"> | string
    originalFilename?: StringFilter<"Resume"> | string
    fileUrl?: StringFilter<"Resume"> | string
    fileType?: StringFilter<"Resume"> | string
    fileHash?: StringFilter<"Resume"> | string
    status?: EnumResumeStatusFilter<"Resume"> | $Enums.ResumeStatus
    uploadedAt?: DateTimeFilter<"Resume"> | Date | string
  }

  export type PortfolioUpsertWithWhereUniqueWithoutUserInput = {
    where: PortfolioWhereUniqueInput
    update: XOR<PortfolioUpdateWithoutUserInput, PortfolioUncheckedUpdateWithoutUserInput>
    create: XOR<PortfolioCreateWithoutUserInput, PortfolioUncheckedCreateWithoutUserInput>
  }

  export type PortfolioUpdateWithWhereUniqueWithoutUserInput = {
    where: PortfolioWhereUniqueInput
    data: XOR<PortfolioUpdateWithoutUserInput, PortfolioUncheckedUpdateWithoutUserInput>
  }

  export type PortfolioUpdateManyWithWhereWithoutUserInput = {
    where: PortfolioScalarWhereInput
    data: XOR<PortfolioUpdateManyMutationInput, PortfolioUncheckedUpdateManyWithoutUserInput>
  }

  export type PortfolioScalarWhereInput = {
    AND?: PortfolioScalarWhereInput | PortfolioScalarWhereInput[]
    OR?: PortfolioScalarWhereInput[]
    NOT?: PortfolioScalarWhereInput | PortfolioScalarWhereInput[]
    id?: StringFilter<"Portfolio"> | string
    userId?: StringFilter<"Portfolio"> | string
    templateId?: StringFilter<"Portfolio"> | string
    title?: StringFilter<"Portfolio"> | string
    dataSnapshot?: JsonFilter<"Portfolio">
    status?: EnumPortfolioStatusFilter<"Portfolio"> | $Enums.PortfolioStatus
    createdAt?: DateTimeFilter<"Portfolio"> | Date | string
    updatedAt?: DateTimeFilter<"Portfolio"> | Date | string
  }

  export type UserCreateWithoutResumesInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    portfolios?: PortfolioCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutResumesInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    portfolios?: PortfolioUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutResumesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutResumesInput, UserUncheckedCreateWithoutResumesInput>
  }

  export type ResumeParsedDataCreateWithoutResumeInput = {
    id?: string
    basics: JsonNullValueInput | InputJsonValue
    skills: JsonNullValueInput | InputJsonValue
    experience: JsonNullValueInput | InputJsonValue
    education: JsonNullValueInput | InputJsonValue
    projects: JsonNullValueInput | InputJsonValue
    socials: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type ResumeParsedDataUncheckedCreateWithoutResumeInput = {
    id?: string
    basics: JsonNullValueInput | InputJsonValue
    skills: JsonNullValueInput | InputJsonValue
    experience: JsonNullValueInput | InputJsonValue
    education: JsonNullValueInput | InputJsonValue
    projects: JsonNullValueInput | InputJsonValue
    socials: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type ResumeParsedDataCreateOrConnectWithoutResumeInput = {
    where: ResumeParsedDataWhereUniqueInput
    create: XOR<ResumeParsedDataCreateWithoutResumeInput, ResumeParsedDataUncheckedCreateWithoutResumeInput>
  }

  export type UserUpsertWithoutResumesInput = {
    update: XOR<UserUpdateWithoutResumesInput, UserUncheckedUpdateWithoutResumesInput>
    create: XOR<UserCreateWithoutResumesInput, UserUncheckedCreateWithoutResumesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutResumesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutResumesInput, UserUncheckedUpdateWithoutResumesInput>
  }

  export type UserUpdateWithoutResumesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolios?: PortfolioUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutResumesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolios?: PortfolioUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ResumeParsedDataUpsertWithoutResumeInput = {
    update: XOR<ResumeParsedDataUpdateWithoutResumeInput, ResumeParsedDataUncheckedUpdateWithoutResumeInput>
    create: XOR<ResumeParsedDataCreateWithoutResumeInput, ResumeParsedDataUncheckedCreateWithoutResumeInput>
    where?: ResumeParsedDataWhereInput
  }

  export type ResumeParsedDataUpdateToOneWithWhereWithoutResumeInput = {
    where?: ResumeParsedDataWhereInput
    data: XOR<ResumeParsedDataUpdateWithoutResumeInput, ResumeParsedDataUncheckedUpdateWithoutResumeInput>
  }

  export type ResumeParsedDataUpdateWithoutResumeInput = {
    id?: StringFieldUpdateOperationsInput | string
    basics?: JsonNullValueInput | InputJsonValue
    skills?: JsonNullValueInput | InputJsonValue
    experience?: JsonNullValueInput | InputJsonValue
    education?: JsonNullValueInput | InputJsonValue
    projects?: JsonNullValueInput | InputJsonValue
    socials?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeParsedDataUncheckedUpdateWithoutResumeInput = {
    id?: StringFieldUpdateOperationsInput | string
    basics?: JsonNullValueInput | InputJsonValue
    skills?: JsonNullValueInput | InputJsonValue
    experience?: JsonNullValueInput | InputJsonValue
    education?: JsonNullValueInput | InputJsonValue
    projects?: JsonNullValueInput | InputJsonValue
    socials?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeCreateWithoutParsedDataInput = {
    id?: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
    user: UserCreateNestedOneWithoutResumesInput
  }

  export type ResumeUncheckedCreateWithoutParsedDataInput = {
    id?: string
    userId: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
  }

  export type ResumeCreateOrConnectWithoutParsedDataInput = {
    where: ResumeWhereUniqueInput
    create: XOR<ResumeCreateWithoutParsedDataInput, ResumeUncheckedCreateWithoutParsedDataInput>
  }

  export type ResumeUpsertWithoutParsedDataInput = {
    update: XOR<ResumeUpdateWithoutParsedDataInput, ResumeUncheckedUpdateWithoutParsedDataInput>
    create: XOR<ResumeCreateWithoutParsedDataInput, ResumeUncheckedCreateWithoutParsedDataInput>
    where?: ResumeWhereInput
  }

  export type ResumeUpdateToOneWithWhereWithoutParsedDataInput = {
    where?: ResumeWhereInput
    data: XOR<ResumeUpdateWithoutParsedDataInput, ResumeUncheckedUpdateWithoutParsedDataInput>
  }

  export type ResumeUpdateWithoutParsedDataInput = {
    id?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutResumesNestedInput
  }

  export type ResumeUncheckedUpdateWithoutParsedDataInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioCreateWithoutTemplateInput = {
    id?: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutPortfoliosInput
    sections?: PortfolioSectionConfigCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUncheckedCreateWithoutTemplateInput = {
    id?: string
    userId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: PortfolioSectionConfigUncheckedCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigUncheckedCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicUncheckedCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioCreateOrConnectWithoutTemplateInput = {
    where: PortfolioWhereUniqueInput
    create: XOR<PortfolioCreateWithoutTemplateInput, PortfolioUncheckedCreateWithoutTemplateInput>
  }

  export type PortfolioCreateManyTemplateInputEnvelope = {
    data: PortfolioCreateManyTemplateInput | PortfolioCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type PortfolioTemplateTagCreateWithoutPortfolioTemplateInput = {
    id?: string
    tag: TagCreateNestedOneWithoutTemplatesInput
  }

  export type PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput = {
    id?: string
    tagId: string
  }

  export type PortfolioTemplateTagCreateOrConnectWithoutPortfolioTemplateInput = {
    where: PortfolioTemplateTagWhereUniqueInput
    create: XOR<PortfolioTemplateTagCreateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput>
  }

  export type PortfolioTemplateTagCreateManyPortfolioTemplateInputEnvelope = {
    data: PortfolioTemplateTagCreateManyPortfolioTemplateInput | PortfolioTemplateTagCreateManyPortfolioTemplateInput[]
    skipDuplicates?: boolean
  }

  export type PortfolioUpsertWithWhereUniqueWithoutTemplateInput = {
    where: PortfolioWhereUniqueInput
    update: XOR<PortfolioUpdateWithoutTemplateInput, PortfolioUncheckedUpdateWithoutTemplateInput>
    create: XOR<PortfolioCreateWithoutTemplateInput, PortfolioUncheckedCreateWithoutTemplateInput>
  }

  export type PortfolioUpdateWithWhereUniqueWithoutTemplateInput = {
    where: PortfolioWhereUniqueInput
    data: XOR<PortfolioUpdateWithoutTemplateInput, PortfolioUncheckedUpdateWithoutTemplateInput>
  }

  export type PortfolioUpdateManyWithWhereWithoutTemplateInput = {
    where: PortfolioScalarWhereInput
    data: XOR<PortfolioUpdateManyMutationInput, PortfolioUncheckedUpdateManyWithoutTemplateInput>
  }

  export type PortfolioTemplateTagUpsertWithWhereUniqueWithoutPortfolioTemplateInput = {
    where: PortfolioTemplateTagWhereUniqueInput
    update: XOR<PortfolioTemplateTagUpdateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedUpdateWithoutPortfolioTemplateInput>
    create: XOR<PortfolioTemplateTagCreateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedCreateWithoutPortfolioTemplateInput>
  }

  export type PortfolioTemplateTagUpdateWithWhereUniqueWithoutPortfolioTemplateInput = {
    where: PortfolioTemplateTagWhereUniqueInput
    data: XOR<PortfolioTemplateTagUpdateWithoutPortfolioTemplateInput, PortfolioTemplateTagUncheckedUpdateWithoutPortfolioTemplateInput>
  }

  export type PortfolioTemplateTagUpdateManyWithWhereWithoutPortfolioTemplateInput = {
    where: PortfolioTemplateTagScalarWhereInput
    data: XOR<PortfolioTemplateTagUpdateManyMutationInput, PortfolioTemplateTagUncheckedUpdateManyWithoutPortfolioTemplateInput>
  }

  export type PortfolioTemplateTagScalarWhereInput = {
    AND?: PortfolioTemplateTagScalarWhereInput | PortfolioTemplateTagScalarWhereInput[]
    OR?: PortfolioTemplateTagScalarWhereInput[]
    NOT?: PortfolioTemplateTagScalarWhereInput | PortfolioTemplateTagScalarWhereInput[]
    id?: StringFilter<"PortfolioTemplateTag"> | string
    portfolioTemplateId?: StringFilter<"PortfolioTemplateTag"> | string
    tagId?: StringFilter<"PortfolioTemplateTag"> | string
  }

  export type PortfolioTemplateTagCreateWithoutTagInput = {
    id?: string
    portfolioTemplate: PortfolioTemplateCreateNestedOneWithoutTagsInput
  }

  export type PortfolioTemplateTagUncheckedCreateWithoutTagInput = {
    id?: string
    portfolioTemplateId: string
  }

  export type PortfolioTemplateTagCreateOrConnectWithoutTagInput = {
    where: PortfolioTemplateTagWhereUniqueInput
    create: XOR<PortfolioTemplateTagCreateWithoutTagInput, PortfolioTemplateTagUncheckedCreateWithoutTagInput>
  }

  export type PortfolioTemplateTagCreateManyTagInputEnvelope = {
    data: PortfolioTemplateTagCreateManyTagInput | PortfolioTemplateTagCreateManyTagInput[]
    skipDuplicates?: boolean
  }

  export type PortfolioTemplateTagUpsertWithWhereUniqueWithoutTagInput = {
    where: PortfolioTemplateTagWhereUniqueInput
    update: XOR<PortfolioTemplateTagUpdateWithoutTagInput, PortfolioTemplateTagUncheckedUpdateWithoutTagInput>
    create: XOR<PortfolioTemplateTagCreateWithoutTagInput, PortfolioTemplateTagUncheckedCreateWithoutTagInput>
  }

  export type PortfolioTemplateTagUpdateWithWhereUniqueWithoutTagInput = {
    where: PortfolioTemplateTagWhereUniqueInput
    data: XOR<PortfolioTemplateTagUpdateWithoutTagInput, PortfolioTemplateTagUncheckedUpdateWithoutTagInput>
  }

  export type PortfolioTemplateTagUpdateManyWithWhereWithoutTagInput = {
    where: PortfolioTemplateTagScalarWhereInput
    data: XOR<PortfolioTemplateTagUpdateManyMutationInput, PortfolioTemplateTagUncheckedUpdateManyWithoutTagInput>
  }

  export type PortfolioTemplateCreateWithoutTagsInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
    portfolios?: PortfolioCreateNestedManyWithoutTemplateInput
  }

  export type PortfolioTemplateUncheckedCreateWithoutTagsInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
    portfolios?: PortfolioUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type PortfolioTemplateCreateOrConnectWithoutTagsInput = {
    where: PortfolioTemplateWhereUniqueInput
    create: XOR<PortfolioTemplateCreateWithoutTagsInput, PortfolioTemplateUncheckedCreateWithoutTagsInput>
  }

  export type TagCreateWithoutTemplatesInput = {
    id?: string
    name: string
  }

  export type TagUncheckedCreateWithoutTemplatesInput = {
    id?: string
    name: string
  }

  export type TagCreateOrConnectWithoutTemplatesInput = {
    where: TagWhereUniqueInput
    create: XOR<TagCreateWithoutTemplatesInput, TagUncheckedCreateWithoutTemplatesInput>
  }

  export type PortfolioTemplateUpsertWithoutTagsInput = {
    update: XOR<PortfolioTemplateUpdateWithoutTagsInput, PortfolioTemplateUncheckedUpdateWithoutTagsInput>
    create: XOR<PortfolioTemplateCreateWithoutTagsInput, PortfolioTemplateUncheckedCreateWithoutTagsInput>
    where?: PortfolioTemplateWhereInput
  }

  export type PortfolioTemplateUpdateToOneWithWhereWithoutTagsInput = {
    where?: PortfolioTemplateWhereInput
    data: XOR<PortfolioTemplateUpdateWithoutTagsInput, PortfolioTemplateUncheckedUpdateWithoutTagsInput>
  }

  export type PortfolioTemplateUpdateWithoutTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolios?: PortfolioUpdateManyWithoutTemplateNestedInput
  }

  export type PortfolioTemplateUncheckedUpdateWithoutTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portfolios?: PortfolioUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type TagUpsertWithoutTemplatesInput = {
    update: XOR<TagUpdateWithoutTemplatesInput, TagUncheckedUpdateWithoutTemplatesInput>
    create: XOR<TagCreateWithoutTemplatesInput, TagUncheckedCreateWithoutTemplatesInput>
    where?: TagWhereInput
  }

  export type TagUpdateToOneWithWhereWithoutTemplatesInput = {
    where?: TagWhereInput
    data: XOR<TagUpdateWithoutTemplatesInput, TagUncheckedUpdateWithoutTemplatesInput>
  }

  export type TagUpdateWithoutTemplatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TagUncheckedUpdateWithoutTemplatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type UserCreateWithoutPortfoliosInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPortfoliosInput = {
    id?: string
    name?: string | null
    email: string
    password: string
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPortfoliosInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPortfoliosInput, UserUncheckedCreateWithoutPortfoliosInput>
  }

  export type PortfolioTemplateCreateWithoutPortfoliosInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
    tags?: PortfolioTemplateTagCreateNestedManyWithoutPortfolioTemplateInput
  }

  export type PortfolioTemplateUncheckedCreateWithoutPortfoliosInput = {
    id?: string
    name: string
    slug: string
    previewUrl: string
    description?: string | null
    isPremium?: boolean
    createdAt?: Date | string
    tags?: PortfolioTemplateTagUncheckedCreateNestedManyWithoutPortfolioTemplateInput
  }

  export type PortfolioTemplateCreateOrConnectWithoutPortfoliosInput = {
    where: PortfolioTemplateWhereUniqueInput
    create: XOR<PortfolioTemplateCreateWithoutPortfoliosInput, PortfolioTemplateUncheckedCreateWithoutPortfoliosInput>
  }

  export type PortfolioSectionConfigCreateWithoutPortfolioInput = {
    id?: string
    sectionKey: string
    orderIndex: number
    isVisible?: boolean
  }

  export type PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput = {
    id?: string
    sectionKey: string
    orderIndex: number
    isVisible?: boolean
  }

  export type PortfolioSectionConfigCreateOrConnectWithoutPortfolioInput = {
    where: PortfolioSectionConfigWhereUniqueInput
    create: XOR<PortfolioSectionConfigCreateWithoutPortfolioInput, PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput>
  }

  export type PortfolioSectionConfigCreateManyPortfolioInputEnvelope = {
    data: PortfolioSectionConfigCreateManyPortfolioInput | PortfolioSectionConfigCreateManyPortfolioInput[]
    skipDuplicates?: boolean
  }

  export type PortfolioThemeConfigCreateWithoutPortfolioInput = {
    id?: string
    themeName: string
    colors: JsonNullValueInput | InputJsonValue
    fonts: JsonNullValueInput | InputJsonValue
    layout: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput = {
    id?: string
    themeName: string
    colors: JsonNullValueInput | InputJsonValue
    fonts: JsonNullValueInput | InputJsonValue
    layout: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigCreateOrConnectWithoutPortfolioInput = {
    where: PortfolioThemeConfigWhereUniqueInput
    create: XOR<PortfolioThemeConfigCreateWithoutPortfolioInput, PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput>
  }

  export type PortfolioPublicCreateWithoutPortfolioInput = {
    id?: string
    slug: string
    views?: number
    publishedAt?: Date | string
  }

  export type PortfolioPublicUncheckedCreateWithoutPortfolioInput = {
    id?: string
    slug: string
    views?: number
    publishedAt?: Date | string
  }

  export type PortfolioPublicCreateOrConnectWithoutPortfolioInput = {
    where: PortfolioPublicWhereUniqueInput
    create: XOR<PortfolioPublicCreateWithoutPortfolioInput, PortfolioPublicUncheckedCreateWithoutPortfolioInput>
  }

  export type UserUpsertWithoutPortfoliosInput = {
    update: XOR<UserUpdateWithoutPortfoliosInput, UserUncheckedUpdateWithoutPortfoliosInput>
    create: XOR<UserCreateWithoutPortfoliosInput, UserUncheckedCreateWithoutPortfoliosInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPortfoliosInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPortfoliosInput, UserUncheckedUpdateWithoutPortfoliosInput>
  }

  export type UserUpdateWithoutPortfoliosInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPortfoliosInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUncheckedUpdateManyWithoutUserNestedInput
  }

  export type PortfolioTemplateUpsertWithoutPortfoliosInput = {
    update: XOR<PortfolioTemplateUpdateWithoutPortfoliosInput, PortfolioTemplateUncheckedUpdateWithoutPortfoliosInput>
    create: XOR<PortfolioTemplateCreateWithoutPortfoliosInput, PortfolioTemplateUncheckedCreateWithoutPortfoliosInput>
    where?: PortfolioTemplateWhereInput
  }

  export type PortfolioTemplateUpdateToOneWithWhereWithoutPortfoliosInput = {
    where?: PortfolioTemplateWhereInput
    data: XOR<PortfolioTemplateUpdateWithoutPortfoliosInput, PortfolioTemplateUncheckedUpdateWithoutPortfoliosInput>
  }

  export type PortfolioTemplateUpdateWithoutPortfoliosInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tags?: PortfolioTemplateTagUpdateManyWithoutPortfolioTemplateNestedInput
  }

  export type PortfolioTemplateUncheckedUpdateWithoutPortfoliosInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    previewUrl?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isPremium?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tags?: PortfolioTemplateTagUncheckedUpdateManyWithoutPortfolioTemplateNestedInput
  }

  export type PortfolioSectionConfigUpsertWithWhereUniqueWithoutPortfolioInput = {
    where: PortfolioSectionConfigWhereUniqueInput
    update: XOR<PortfolioSectionConfigUpdateWithoutPortfolioInput, PortfolioSectionConfigUncheckedUpdateWithoutPortfolioInput>
    create: XOR<PortfolioSectionConfigCreateWithoutPortfolioInput, PortfolioSectionConfigUncheckedCreateWithoutPortfolioInput>
  }

  export type PortfolioSectionConfigUpdateWithWhereUniqueWithoutPortfolioInput = {
    where: PortfolioSectionConfigWhereUniqueInput
    data: XOR<PortfolioSectionConfigUpdateWithoutPortfolioInput, PortfolioSectionConfigUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioSectionConfigUpdateManyWithWhereWithoutPortfolioInput = {
    where: PortfolioSectionConfigScalarWhereInput
    data: XOR<PortfolioSectionConfigUpdateManyMutationInput, PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioInput>
  }

  export type PortfolioSectionConfigScalarWhereInput = {
    AND?: PortfolioSectionConfigScalarWhereInput | PortfolioSectionConfigScalarWhereInput[]
    OR?: PortfolioSectionConfigScalarWhereInput[]
    NOT?: PortfolioSectionConfigScalarWhereInput | PortfolioSectionConfigScalarWhereInput[]
    id?: StringFilter<"PortfolioSectionConfig"> | string
    portfolioId?: StringFilter<"PortfolioSectionConfig"> | string
    sectionKey?: StringFilter<"PortfolioSectionConfig"> | string
    orderIndex?: IntFilter<"PortfolioSectionConfig"> | number
    isVisible?: BoolFilter<"PortfolioSectionConfig"> | boolean
  }

  export type PortfolioThemeConfigUpsertWithoutPortfolioInput = {
    update: XOR<PortfolioThemeConfigUpdateWithoutPortfolioInput, PortfolioThemeConfigUncheckedUpdateWithoutPortfolioInput>
    create: XOR<PortfolioThemeConfigCreateWithoutPortfolioInput, PortfolioThemeConfigUncheckedCreateWithoutPortfolioInput>
    where?: PortfolioThemeConfigWhereInput
  }

  export type PortfolioThemeConfigUpdateToOneWithWhereWithoutPortfolioInput = {
    where?: PortfolioThemeConfigWhereInput
    data: XOR<PortfolioThemeConfigUpdateWithoutPortfolioInput, PortfolioThemeConfigUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioThemeConfigUpdateWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    themeName?: StringFieldUpdateOperationsInput | string
    colors?: JsonNullValueInput | InputJsonValue
    fonts?: JsonNullValueInput | InputJsonValue
    layout?: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioThemeConfigUncheckedUpdateWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    themeName?: StringFieldUpdateOperationsInput | string
    colors?: JsonNullValueInput | InputJsonValue
    fonts?: JsonNullValueInput | InputJsonValue
    layout?: JsonNullValueInput | InputJsonValue
  }

  export type PortfolioPublicUpsertWithoutPortfolioInput = {
    update: XOR<PortfolioPublicUpdateWithoutPortfolioInput, PortfolioPublicUncheckedUpdateWithoutPortfolioInput>
    create: XOR<PortfolioPublicCreateWithoutPortfolioInput, PortfolioPublicUncheckedCreateWithoutPortfolioInput>
    where?: PortfolioPublicWhereInput
  }

  export type PortfolioPublicUpdateToOneWithWhereWithoutPortfolioInput = {
    where?: PortfolioPublicWhereInput
    data: XOR<PortfolioPublicUpdateWithoutPortfolioInput, PortfolioPublicUncheckedUpdateWithoutPortfolioInput>
  }

  export type PortfolioPublicUpdateWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioPublicUncheckedUpdateWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioCreateWithoutSectionsInput = {
    id?: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutPortfoliosInput
    template: PortfolioTemplateCreateNestedOneWithoutPortfoliosInput
    theme?: PortfolioThemeConfigCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUncheckedCreateWithoutSectionsInput = {
    id?: string
    userId: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    theme?: PortfolioThemeConfigUncheckedCreateNestedOneWithoutPortfolioInput
    public?: PortfolioPublicUncheckedCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioCreateOrConnectWithoutSectionsInput = {
    where: PortfolioWhereUniqueInput
    create: XOR<PortfolioCreateWithoutSectionsInput, PortfolioUncheckedCreateWithoutSectionsInput>
  }

  export type PortfolioUpsertWithoutSectionsInput = {
    update: XOR<PortfolioUpdateWithoutSectionsInput, PortfolioUncheckedUpdateWithoutSectionsInput>
    create: XOR<PortfolioCreateWithoutSectionsInput, PortfolioUncheckedCreateWithoutSectionsInput>
    where?: PortfolioWhereInput
  }

  export type PortfolioUpdateToOneWithWhereWithoutSectionsInput = {
    where?: PortfolioWhereInput
    data: XOR<PortfolioUpdateWithoutSectionsInput, PortfolioUncheckedUpdateWithoutSectionsInput>
  }

  export type PortfolioUpdateWithoutSectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPortfoliosNestedInput
    template?: PortfolioTemplateUpdateOneRequiredWithoutPortfoliosNestedInput
    theme?: PortfolioThemeConfigUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateWithoutSectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    theme?: PortfolioThemeConfigUncheckedUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUncheckedUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioCreateWithoutThemeInput = {
    id?: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutPortfoliosInput
    template: PortfolioTemplateCreateNestedOneWithoutPortfoliosInput
    sections?: PortfolioSectionConfigCreateNestedManyWithoutPortfolioInput
    public?: PortfolioPublicCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUncheckedCreateWithoutThemeInput = {
    id?: string
    userId: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: PortfolioSectionConfigUncheckedCreateNestedManyWithoutPortfolioInput
    public?: PortfolioPublicUncheckedCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioCreateOrConnectWithoutThemeInput = {
    where: PortfolioWhereUniqueInput
    create: XOR<PortfolioCreateWithoutThemeInput, PortfolioUncheckedCreateWithoutThemeInput>
  }

  export type PortfolioUpsertWithoutThemeInput = {
    update: XOR<PortfolioUpdateWithoutThemeInput, PortfolioUncheckedUpdateWithoutThemeInput>
    create: XOR<PortfolioCreateWithoutThemeInput, PortfolioUncheckedCreateWithoutThemeInput>
    where?: PortfolioWhereInput
  }

  export type PortfolioUpdateToOneWithWhereWithoutThemeInput = {
    where?: PortfolioWhereInput
    data: XOR<PortfolioUpdateWithoutThemeInput, PortfolioUncheckedUpdateWithoutThemeInput>
  }

  export type PortfolioUpdateWithoutThemeInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPortfoliosNestedInput
    template?: PortfolioTemplateUpdateOneRequiredWithoutPortfoliosNestedInput
    sections?: PortfolioSectionConfigUpdateManyWithoutPortfolioNestedInput
    public?: PortfolioPublicUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateWithoutThemeInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioNestedInput
    public?: PortfolioPublicUncheckedUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioCreateWithoutPublicInput = {
    id?: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutPortfoliosInput
    template: PortfolioTemplateCreateNestedOneWithoutPortfoliosInput
    sections?: PortfolioSectionConfigCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioUncheckedCreateWithoutPublicInput = {
    id?: string
    userId: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    sections?: PortfolioSectionConfigUncheckedCreateNestedManyWithoutPortfolioInput
    theme?: PortfolioThemeConfigUncheckedCreateNestedOneWithoutPortfolioInput
  }

  export type PortfolioCreateOrConnectWithoutPublicInput = {
    where: PortfolioWhereUniqueInput
    create: XOR<PortfolioCreateWithoutPublicInput, PortfolioUncheckedCreateWithoutPublicInput>
  }

  export type PortfolioUpsertWithoutPublicInput = {
    update: XOR<PortfolioUpdateWithoutPublicInput, PortfolioUncheckedUpdateWithoutPublicInput>
    create: XOR<PortfolioCreateWithoutPublicInput, PortfolioUncheckedCreateWithoutPublicInput>
    where?: PortfolioWhereInput
  }

  export type PortfolioUpdateToOneWithWhereWithoutPublicInput = {
    where?: PortfolioWhereInput
    data: XOR<PortfolioUpdateWithoutPublicInput, PortfolioUncheckedUpdateWithoutPublicInput>
  }

  export type PortfolioUpdateWithoutPublicInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPortfoliosNestedInput
    template?: PortfolioTemplateUpdateOneRequiredWithoutPortfoliosNestedInput
    sections?: PortfolioSectionConfigUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateWithoutPublicInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUncheckedUpdateOneWithoutPortfolioNestedInput
  }

  export type ResumeCreateManyUserInput = {
    id?: string
    originalFilename: string
    fileUrl: string
    fileType: string
    fileHash: string
    status: $Enums.ResumeStatus
    uploadedAt?: Date | string
  }

  export type PortfolioCreateManyUserInput = {
    id?: string
    templateId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResumeUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parsedData?: ResumeParsedDataUpdateOneWithoutResumeNestedInput
  }

  export type ResumeUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parsedData?: ResumeParsedDataUncheckedUpdateOneWithoutResumeNestedInput
  }

  export type ResumeUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    originalFilename?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    fileHash?: StringFieldUpdateOperationsInput | string
    status?: EnumResumeStatusFieldUpdateOperationsInput | $Enums.ResumeStatus
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    template?: PortfolioTemplateUpdateOneRequiredWithoutPortfoliosNestedInput
    sections?: PortfolioSectionConfigUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUncheckedUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUncheckedUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioCreateManyTemplateInput = {
    id?: string
    userId: string
    title: string
    dataSnapshot: JsonNullValueInput | InputJsonValue
    status: $Enums.PortfolioStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PortfolioTemplateTagCreateManyPortfolioTemplateInput = {
    id?: string
    tagId: string
  }

  export type PortfolioUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPortfoliosNestedInput
    sections?: PortfolioSectionConfigUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sections?: PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioNestedInput
    theme?: PortfolioThemeConfigUncheckedUpdateOneWithoutPortfolioNestedInput
    public?: PortfolioPublicUncheckedUpdateOneWithoutPortfolioNestedInput
  }

  export type PortfolioUncheckedUpdateManyWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    dataSnapshot?: JsonNullValueInput | InputJsonValue
    status?: EnumPortfolioStatusFieldUpdateOperationsInput | $Enums.PortfolioStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PortfolioTemplateTagUpdateWithoutPortfolioTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tag?: TagUpdateOneRequiredWithoutTemplatesNestedInput
  }

  export type PortfolioTemplateTagUncheckedUpdateWithoutPortfolioTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagId?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioTemplateTagUncheckedUpdateManyWithoutPortfolioTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tagId?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioTemplateTagCreateManyTagInput = {
    id?: string
    portfolioTemplateId: string
  }

  export type PortfolioTemplateTagUpdateWithoutTagInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioTemplate?: PortfolioTemplateUpdateOneRequiredWithoutTagsNestedInput
  }

  export type PortfolioTemplateTagUncheckedUpdateWithoutTagInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioTemplateId?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioTemplateTagUncheckedUpdateManyWithoutTagInput = {
    id?: StringFieldUpdateOperationsInput | string
    portfolioTemplateId?: StringFieldUpdateOperationsInput | string
  }

  export type PortfolioSectionConfigCreateManyPortfolioInput = {
    id?: string
    sectionKey: string
    orderIndex: number
    isVisible?: boolean
  }

  export type PortfolioSectionConfigUpdateWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PortfolioSectionConfigUncheckedUpdateWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PortfolioSectionConfigUncheckedUpdateManyWithoutPortfolioInput = {
    id?: StringFieldUpdateOperationsInput | string
    sectionKey?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}