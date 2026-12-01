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
		"content": `<style>.ardn-pbyo {
  fill: var(--svg-color--b3b3b3, #b3b3b3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.h8embtbgp {
  d: path("M20.26 13.6h1.69v16.3h-1.7z");
}

.j61jyynhu {
  fill: var(--svg-color--b3b3b3, #b3b3b3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.ypvjif9in {
  d: path("M23.16 14.96a6.74 6.77 0 0 0-6.74 6.77a6.74 6.77 0 0 0 6.74 6.78a6.74 6.77 0 0 0 6.74-6.78a6.74 6.77 0 0 0-6.74-6.77m.02 1.62a5.14 5.17 0 0 1 5.14 5.17a5.14 5.17 0 0 1-5.14 5.17a5.14 5.17 0 0 1-5.14-5.17a5.14 5.17 0 0 1 5.14-5.17");
}
</style><path class="j61jyynhu"/><path class="ardn-pbyo"/><path class="h8embtbgp"/><path class="ypvjif9in"/>`,
		"fallback": "vscode-icons:folder-type-spin-opened",
	});
}

export default Component;
