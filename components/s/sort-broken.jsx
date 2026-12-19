import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/ng73ajb4n.css';
import '../../css/z/zv_6y0b7x.css';
import '../../css/p/pxm31nsma.css';
import '../../css/n/n6kdhccvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ng73ajb4n"/><path class="zv_6y0b7x"/><path class="pxm31nsma"/><path class="n6kdhccvk"/></g>`,
		"fallback": "fmicon:sort-broken",
	});
}

export default Component;
