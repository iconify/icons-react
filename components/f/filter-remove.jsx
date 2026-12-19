import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k3hupybgq.css';
import '../../css/v/vn2v1qwvq.css';
import '../../css/c/ckxr2jugk.css';
import '../../css/c/cu8p8wp_r.css';
import '../../css/c/cztj6xb1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="k3hupybgq"/><path class="vn2v1qwvq"/><path class="ckxr2jugk"/><path class="cu8p8wp_r"/><path class="cztj6xb1f"/></g>`,
		"fallback": "fmicon:filter-remove",
	});
}

export default Component;
