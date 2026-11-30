import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b4_0w5bnk.css';
import '../../css/y/yoi8iwb3k.css';
import '../../css/k/ks7s1k18o.css';
import '../../css/j/j_h23vs0a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGCtYbrcre" clipPathUnits="userSpaceOnUse"><path class="b4_0w5bnk"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="yoi8iwb3k"/><g clip-path="url(#SVGCtYbrcre)" transform="translate(-.664 -.664)scale(1.083)"><path class="ks7s1k18o"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="j_h23vs0a"/></g>`,
		"fallback": "kubai-duotone:beaker",
	});
}

export default Component;
