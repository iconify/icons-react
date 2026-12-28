import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lonbgnbxs {
  fill: var(--svg-color--00d1c1, #00d1c1);
  fill-rule: evenodd;
  d: path("M14.29 13.9a.9.9 0 0 1 1.29-.15a12 12 0 0 1 .88.8l.38.39l.02.02l.01.01l-.64.61l.64-.6a.9.9 0 0 1-1.32 1.24l-.01-.01l-.02-.02l-.07-.07l-.26-.27a10 10 0 0 0-.75-.68a.9.9 0 0 1-.15-1.27m2.94 2.97a.9.9 0 0 1 1.23.39a9 9 0 0 1 1.01 4.5c0 3.6-1.03 5.79-2.46 7.02a5 5 0 0 1-4.07 1.15a.9.9 0 0 1 .34-1.78c.56.1 1.62.03 2.54-.75c.91-.77 1.83-2.37 1.83-5.63c0-1.5-.26-2.62-.81-3.67a.9.9 0 0 1 .39-1.23");
}

.mv5jkca4k {
  fill: var(--svg-color--007986, #007986);
  fill-rule: evenodd;
  d: path("M15.36 22.72c-1.86.46-3.15 1.36-3.52 3.1a2 2 0 0 0 .31 1.39c.29.52.7.85 1.14.93l-.35 1.79a3.6 3.6 0 0 1-2.38-1.82a4 4 0 0 1-.5-2.67c.58-2.71 2.67-3.94 4.86-4.49c2-.5 4.29-.47 6.03-.46h.39l-.01 1.81h-.36a24 24 0 0 0-5.61.42m6.88-2.22l3.19.02l-.02 1.81l-3.17-.01zm4.17.05H30v1.83h-3.6z");
}

.nb9em48gx {
  fill: var(--svg-color--b8efe9, #b8efe9);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.qkww5q0kb {
  fill: var(--svg-color--00d1c1, #00d1c1);
  d: path("M12.66 13.78a.9.9 0 1 0 0-1.82a.9.9 0 0 0 0 1.82");
}

.s1xu0x_7n {
  fill: var(--svg-color--b8efe9, #b8efe9);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="nb9em48gx"/><path class="s1xu0x_7n"/><path clip-rule="evenodd" class="lonbgnbxs"/><path clip-rule="evenodd" class="mv5jkca4k"/><path class="qkww5q0kb"/>`,
		"fallback": "vscode-icons:folder-type-lottie-opened",
	});
}

export default Component;
