import { describe, expect, it } from "vitest";
import { returnPath } from "../src/lib/return-path";

describe("Coming back to an account page after signing in", () => {
  const id = "a1b2c3d4e5f6a1b2c3d4e5f6";
  it("returns to the account pages a shortcut or a notification opens, and nowhere else", () => {
    expect(returnPath("/account/orders")).toBe("/account/orders");
    expect(returnPath("/account")).toBe("/account");
    expect(returnPath(`/account/orders/${id}`)).toBe(`/account/orders/${id}`);
    expect(returnPath(`/account/support/${id}`)).toBe(`/account/support/${id}`);
    expect(returnPath(`/account/lists/${id}`)).toBe(`/account/lists/${id}`);
    expect(returnPath(`/account/orders/${id}/../../../admin`)).toBeNull();
    expect(returnPath("/account/orders/not-an-id")).toBeNull();
    expect(returnPath("//example.com/account")).toBeNull();
  });
});
