import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wtgiyibhq.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/r/rbavx2ble.css';
import '../../css/j/jptjn7b-m.css';
import '../../css/k/kxzrh9bro.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><clipPath id="SVGlzcB9Ikf"><path class="wtgiyibhq"/></clipPath></defs><g clip-path="url(#SVGlzcB9Ikf)" transform="translate(79.5 -32)" class="nv9qcacyl"><path class="rbavx2ble"/><path class="jptjn7b-m"/><path class="kxzrh9bro"/></g>`,
		"fallback": "flag:cg-4x3",
	});
}

export default Component;
