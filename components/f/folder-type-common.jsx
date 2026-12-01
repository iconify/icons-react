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
		"content": `<style>.c1ghb6b6f {
  fill: var(--svg-color--7c99ac, #7c99ac);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.m3e1j2b_c {
  d: path("M16 22.5a7.5 7.5 0 0 1 4.5-6.87a7.5 7.5 0 1 0 0 13.74A7.5 7.5 0 0 1 16 22.5");
}

.tx50h1b2h {
  d: path("M23.5 15a7.5 7.5 0 0 0-3 .63a8 8 0 0 1 1.7 1.02a6 6 0 1 1 0 11.7a8 8 0 0 1-1.7 1.02a7.5 7.5 0 1 0 3-14.37");
}

.u8pjmubgg {
  fill: var(--svg-color--d1d1d1, #d1d1d1);
}

.x66ft0b0r {
  d: path("M17.5 22.5a6 6 0 0 0 4.7 5.85a7.5 7.5 0 0 0 0-11.7a6 6 0 0 0-4.7 5.85");
}

.x8r3bo3uc {
  fill: none;
  d: path("M0 0h32v32H0z");
}
</style><defs><clipPath id="SVG3r0EoLIG"><path class="x8r3bo3uc"/></clipPath></defs><path class="c1ghb6b6f"/><g clip-path="url(#SVG3r0EoLIG)" transform="translate(-1.16 -.1)" class="u8pjmubgg"><path class="tx50h1b2h"/><path class="x66ft0b0r"/><path class="m3e1j2b_c"/></g>`,
		"fallback": "vscode-icons:folder-type-common",
	});
}

export default Component;
