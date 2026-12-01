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
		"content": `<style>.i60jh1bgs {
  fill: var(--svg-color--9772fb, #9772fb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.jbeomjbic {
  d: path("M17 26.5v.5h2v-.5Z");
}

.sb-3cbbdj {
  fill: var(--svg-color--b094ff, #b094ff);
}

.ugo8ycb3a {
  d: path("M15 11a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h6.17a3 3 0 1 0 0-2H15a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2h2a4 4 0 0 0-4-4Zm12 20a4 4 0 0 0 4-4v-6a4 4 0 0 0-4-4h-6.17a3 3 0 1 0 0 2H27a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2h-2a4 4 0 0 0 4 4Z");
}

.x8r3bo3uc {
  fill: none;
  d: path("M0 0h32v32H0z");
}

.zd8caeb1o {
  fill: var(--svg-color--9772fb, #9772fb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><defs><clipPath id="SVG3r0EoLIG"><path class="x8r3bo3uc"/></clipPath></defs><path class="zd8caeb1o"/><path class="i60jh1bgs"/><g clip-path="url(#SVG3r0EoLIG)" transform="translate(-1.1 -1.1)" class="sb-3cbbdj"><path class="ugo8ycb3a"/><path class="jbeomjbic"/></g>`,
		"fallback": "vscode-icons:folder-type-shared-opened",
	});
}

export default Component;
