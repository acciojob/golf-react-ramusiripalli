import React from "react";
import { mount, configure } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import App from "./App";

configure({ adapter: new Adapter() });

describe("Golf Game App", () => {
    let wrapper;

    beforeEach(() => {
        wrapper = mount(<App />);
    });

    afterEach(() => {
        if (wrapper) {
            wrapper.unmount();
        }
    });

    test("renders start button initially with class 'start'", () => {
        const button = wrapper.find("button.start");
        expect(button.length).toBe(1);
        expect(button.text()).toBe("Start");
        expect(wrapper.find(".ball").length).toBe(0);
    });

    test("clicking start button renders ball with class 'ball' and hides start button", () => {
        wrapper.find("button.start").simulate("click");
        expect(wrapper.find("button.start").length).toBe(0);
        const ball = wrapper.find(".ball");
        expect(ball.length).toBe(1);
        expect(ball.prop("style")).toEqual({ left: "0px" });
    });

    test("pressing ArrowRight key moves ball right by 5px", () => {
        wrapper.find("button.start").simulate("click");
        
        // Dispatch keydown event for ArrowRight (keyCode 39)
        const event = new KeyboardEvent("keydown", { keyCode: 39, key: "ArrowRight", code: "ArrowRight" });
        document.dispatchEvent(event);
        wrapper.update();

        let ball = wrapper.find(".ball");
        expect(ball.prop("style")).toEqual({ left: "5px" });

        // Dispatch again
        document.dispatchEvent(event);
        wrapper.update();

        ball = wrapper.find(".ball");
        expect(ball.prop("style")).toEqual({ left: "10px" });
    });
});
