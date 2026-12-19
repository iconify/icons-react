import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vn2v1qwvq.css';
import '../../css/c/ckxr2jugk.css';
import '../../css/c/cu8p8wp_r.css';
import '../../css/h/hkgdy5znz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vn2v1qwvq"/><path class="ckxr2jugk"/><path class="cu8p8wp_r"/><path class="hkgdy5znz"/></g>`,
		"fallback": "fmicon:filter-remove-twotone",
	});
}

export default Component;
