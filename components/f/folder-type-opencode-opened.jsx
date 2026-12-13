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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.immzv5bzw {
  fill: var(--svg-color--8f8f8f, #8f8f8f);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.j81bmwodf {
  fill: var(--svg-color--f1ecec, #f1ecec);
  d: path("M180 60H60v180h120zm60 240H0V0h240z");
}

.kh3fznufa {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h240v300H0z");
}

.mhs4l3bab {
  fill: var(--svg-color--8f8f8f, #8f8f8f);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.n8t9ivbfj {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("M240 0H0v300h240z");
}

.zyupppbkl {
  fill: var(--svg-color--4b4646, #4b4646);
  d: path("M180 240H60V120h120z");
}
</style><path class="mhs4l3bab"/><path class="immzv5bzw"/><g class="ft5dv1b6b"><g clip-path="url(#SVGeP5Myl1x)" transform="translate(14.009 10)scale(.06666)"><mask id="SVG5HOavdEo" width="240" height="300" x="0" y="0" maskUnits="userSpaceOnUse"><path class="n8t9ivbfj"/></mask><g mask="url(#SVG5HOavdEo)"><path class="zyupppbkl"/><path class="j81bmwodf"/></g></g><defs><clipPath id="SVGeP5Myl1x"><path class="kh3fznufa"/></clipPath></defs></g>`,
		"fallback": "vscode-icons:folder-type-opencode-opened",
	});
}

export default Component;
