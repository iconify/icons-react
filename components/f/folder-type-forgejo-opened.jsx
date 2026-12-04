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
		"content": `<style>.e0fb7oufm {
  stroke: var(--svg-color--d40000, #d40000);
  d: path("M25.9 18.88a1.69 1.69 0 1 0 3.37 0a1.69 1.69 0 1 0-3.37 0zm-7.85 8.6a1.68 1.68 0 1 0 3.36 0a1.68 1.68 0 1 0-3.36 0z");
}

.f0z2hpzum {
  fill: var(--svg-color--e8aeae, #e8aeae);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ft5dv1b6b {
  fill: none;
}

.g91vbnn-x {
  stroke: var(--svg-color--f60, #f60);
  d: path("M25.9 12.51a1.69 1.69 0 1 0 3.37 0a1.69 1.69 0 1 0-3.37 0z");
}

.gmg9mjbzm {
  stroke: var(--svg-color--d40000, #d40000);
  stroke-width: var(--svg-stroke-width--2-34px, 2.34px);
  d: path("M19.73 26.36v-2.81a4.7 4.7 0 0 1 4.67-4.67h1.88");
}

.r7j9bcbay {
  stroke-width: var(--svg-stroke-width--1-4px, 1.4px);
}

.rf8fvwb6v {
  fill: var(--svg-color--e8aeae, #e8aeae);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.s_d6d3b2i {
  stroke: var(--svg-color--f60, #f60);
  stroke-width: var(--svg-stroke-width--2-34px, 2.34px);
  d: path("M19.73 26.36V17.2a4.7 4.7 0 0 1 4.67-4.69h1.88");
}
</style><path class="rf8fvwb6v"/><path class="f0z2hpzum"/><g class="ft5dv1b6b"><path class="s_d6d3b2i"/><path class="gmg9mjbzm"/><g class="r7j9bcbay"><path class="g91vbnn-x"/><path class="e0fb7oufm"/></g></g>`,
		"fallback": "vscode-icons:folder-type-forgejo-opened",
	});
}

export default Component;
