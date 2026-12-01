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
		"content": `<style>.b_oe7po5j {
  fill: var(--svg-color--ffdd57, #ffdd57);
  fill-rule: nonzero;
  d: path("M18.69 25.38c.02 1.56.82 4.24 2.56 4.47h1.98c1.25-.96 1.84-3.14 2.2-4.61l-.73.36c.34-.67.58-1.47.8-2.2c-.27.24-.42.52-.73.7c-2.48 1.5-1.95-3.12-1.83-4.43a4.7 4.7 0 0 0-2.85 3.59c-.08.55.12 1.55-.17 2.03c-.28.47-.84.23-1.23.1");
}

.eaghjwb9q {
  fill: var(--svg-color--ff9d46, #ff9d46);
  fill-rule: nonzero;
  d: path("M22.5 13.29c-.02 1.44-.86 2.47-1.52 3.67a17 17 0 0 0-1.45 3.66c-.25.9-.32 2.13-1.28 2.6c-.72.35-1.45-.47-1.98-.84c-.64 1.91.4 3.99 1.46 5.42a6 6 0 0 0 1.84 1.46c.25.15 1.68.59 1.68.59h1.98c1.88-1.14 3.94-2.77 4.62-4.98c-2.16.68-.1-1.63-.6-2.78c-.33-.7-1.66.57-2.1-.52c-.25-.57.06-1.37.06-1.98a9 9 0 0 0-1.27-4.98c-.36-.53-.79-1.17-1.44-1.32m3.07 0l.08.08z");
}

.ev3hauq0l {
  fill: var(--svg-color--ffe057, #ffe057);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.gpmkxtgde {
  fill: var(--svg-color--ffe057, #ffe057);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.kbqj4tb1p {
  fill: var(--svg-color--fbfacc, #fbfacc);
  d: path("M21.25 29.85h1.98c.32-1.05.83-2.17 1.17-3.22c-1.5 1.07-1.95-1.4-2.34-2.35c-.25.88-.76 3.32-1.98 2.5a5.7 5.7 0 0 0 1.17 3.07");
}

.kuf42lb8e {
  fill-rule: evenodd;
  stroke-linejoin: round;
  stroke-miterlimit: 2;
}

.nd3167btl {
  fill: var(--svg-color--ff4d1f, #ff4d1f);
  fill-rule: nonzero;
  d: path("M16.56 14.25c-.1.67-.61.97-.93 1.53a4 4 0 0 0-.39 2.05c1.28-.52 2.1-2.35 1.32-3.58");
}

.wubln9b_g {
  fill: var(--svg-color--ff4d1f, #ff4d1f);
  fill-rule: nonzero;
  d: path("M21.62 9.85c0 1.25.37 3.35-.49 4.38c-.44.54-.84.14-1.33.34s-.81 1.18-.97 1.65c-.3.87-.48 1.87-.5 2.79c-.02.43.14 1.14-.18 1.48c-1.38 1.4-2.01-1-2.1-2c-1.89 1.52-2.05 4.6-1 6.6c.4.77 1.25 1.39 1.51 2.2c-.51 0-.9-.15-1.39-.3c.66 1.64 4.46 2.7 6.08 2.86h1.98c.73-.06 1.03-.23 1.46-.36c1.28-.36 2.88-.94 3.6-2.13c-.23.02-1.02.18-.84-.3c.25-.66 1.32-1.15 1.72-1.82c1.23-2.1.63-4.9-.52-6.9c-.18.4-.47 1.69-1.16 1.26c-.38-.23-.45-.78-.5-1.18c-.13-1.07.1-2.1-.26-3.15c-.73-2.18-3.08-4.43-5.11-5.42");
}
</style><path class="ev3hauq0l"/><path class="gpmkxtgde"/><g clip-rule="evenodd" class="kuf42lb8e"><path class="wubln9b_g"/><path class="eaghjwb9q"/><path class="nd3167btl"/><path class="b_oe7po5j"/><path class="kbqj4tb1p"/></g>`,
		"fallback": "vscode-icons:folder-type-mojo-opened",
	});
}

export default Component;
