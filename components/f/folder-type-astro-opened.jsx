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
		"content": `<style>.d9ny7cykm {
  stroke: var(--svg-color--d2d2d2, #d2d2d2);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--0-5px, 0.5px);
}

.efmzacbqv {
  fill: var(--svg-color--17191e, #17191e);
  d: path("M15.77 23.1s2.3-1.13 4.61-1.13l1.75-5.39c.06-.25.25-.43.46-.43s.4.18.47.44l1.74 5.38a10 10 0 0 1 4.6 1.12l-3.91-10.67q-.16-.5-.55-.52h-4.69q-.37.02-.55.52z");
}

.iuujt_bsk {
  fill: var(--svg-color--dc7abb, #dc7abb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.jamr1mblv {
  fill: var(--svg-color--dc7abb, #dc7abb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.l_jzxwbbt {
  d: path("M19.53 23.28c-.33 1.08-.1 2.58.68 3.28v-.02l.02-.07a.9.9 0 0 1 .94-.73q.67 0 .75.75q.04.29.04.58v.06q0 .65.36 1.2q.32.53.92.8l-.02-.04l-.01-.07c-.3-.9-.1-1.53.7-2.06l.24-.16l.54-.36a2.6 2.6 0 0 0 1.1-1.87q.05-.48-.1-.95l-.13.08a6 6 0 0 1-3.89.6a3.3 3.3 0 0 1-2.15-1z");
}
</style><path class="jamr1mblv"/><path class="iuujt_bsk"/><g class="d9ny7cykm"><path class="l_jzxwbbt"/><path class="efmzacbqv"/></g>`,
		"fallback": "vscode-icons:folder-type-astro-opened",
	});
}

export default Component;
