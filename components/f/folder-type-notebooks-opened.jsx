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
		"content": `<style>.lp8-x-bnd {
  fill: var(--svg-color--616262, #616262);
  d: path("M13.13 11.15a1 1 0 1 1 .97-1.04a1 1 0 0 1-.97 1.04");
}

.m3vlqhomv {
  fill: var(--svg-color--767677, #767677);
  d: path("M29.35 8.27a1.38 1.38 0 1 1-1.44-1.3a1.37 1.37 0 0 1 1.44 1.3");
}

.nf0zr3bsi {
  fill: var(--svg-color--f37726, #f37726);
  d: path("M21.28 24.25c-3.67 0-6.9-1.32-8.57-3.26a9.14 9.14 0 0 0 17.14 0c-1.66 1.94-4.88 3.26-8.57 3.26m0-12.65c3.67 0 6.9 1.31 8.57 3.26a9.14 9.14 0 0 0-17.14 0c1.67-1.95 4.88-3.27 8.57-3.27");
}

.nq1l63o9f {
  fill: var(--svg-color--969696, #969696);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.r3gy8ebho {
  fill: var(--svg-color--969696, #969696);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ypd37jbys {
  fill: var(--svg-color--9e9e9e, #9e9e9e);
  d: path("M16.23 28.04a1.73 1.73 0 1 1-.17-.65a2 2 0 0 1 .17.65");
}
</style><path class="nq1l63o9f"/><path class="r3gy8ebho"/><path class="m3vlqhomv"/><path class="nf0zr3bsi"/><path class="ypd37jbys"/><path class="lp8-x-bnd"/>`,
		"fallback": "vscode-icons:folder-type-notebooks-opened",
	});
}

export default Component;
