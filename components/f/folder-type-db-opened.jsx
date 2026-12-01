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
		"content": `<style>.bfc80xlrp {
  cx: 23.4px;
  cy: 12.92px;
  rx: 7.47px;
  ry: 2.92px;
}

.cibj5pwcl {
  fill: var(--svg-color--ffda44, #ffda44);
}

.k2hm1kbgh {
  d: path("M17.82 19.94a16 16 0 0 0 5.58.9a16 16 0 0 0 5.58-.9c1.4-.55 1.9-1.15 1.9-1.5v-2.66a8 8 0 0 1-1.57.8a17 17 0 0 1-5.91.98a17 17 0 0 1-5.9-.98a8 8 0 0 1-1.57-.8v2.66c0 .35.5.96 1.9 1.5m0 5.03a12 12 0 0 0 1.94.56a20 20 0 0 0 7.26 0a12 12 0 0 0 1.95-.56c1.4-.54 1.9-1.15 1.9-1.5v-2.54a8 8 0 0 1-1.28.62a18 18 0 0 1-6.2 1a18 18 0 0 1-6.2-1a8 8 0 0 1-1.27-.62v2.54c0 .35.5.95 1.9 1.5");
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.w310omb8c {
  d: path("M23.4 31c4.13 0 7.47-1.3 7.47-2.92v-2.13a8 8 0 0 1-1.15.57l-.12.05a18 18 0 0 1-6.2 1.01a18 18 0 0 1-6.2-1.01l-.11-.05a8 8 0 0 1-1.16-.57v2.13c0 1.61 3.34 2.92 7.47 2.92");
}
</style><path class="tpo-93bpo"/><path class="of_frvb8m"/><g transform="translate(-.97 -1.1)" class="cibj5pwcl"><path class="k2hm1kbgh"/><path class="w310omb8c"/><ellipse class="bfc80xlrp"/></g>`,
		"fallback": "vscode-icons:folder-type-db-opened",
	});
}

export default Component;
