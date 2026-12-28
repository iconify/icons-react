import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dedvhrbhm.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/e/evjc85jif.css';
import '../../css/z/zjkcmzbhk.css';
import '../../css/v/vvpbv0bvr.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><clipPath id="SVGDGr6y1QO"><path class="dedvhrbhm"/></clipPath></defs><g clip-path="url(#SVGDGr6y1QO)" transform="matrix(.961 0 0 .7207 -65 111)"><g class="nv9qcacyl"><path class="evjc85jif"/><path class="zjkcmzbhk"/><path class="vvpbv0bvr"/></g></g>`,
		"fallback": "flag:bj-4x3",
	});
}

export default Component;
