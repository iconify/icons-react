import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-on7lbjz.css';
import '../../css/v/vo-0z0bst.css';
import '../../css/z/zv5bxcclk.css';
import '../../css/w/wy1l_q9bf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m-on7lbjz"/><path class="vo-0z0bst"/><path class="zv5bxcclk"/><path class="wy1l_q9bf"/></g>`,
		"fallback": "kubai-line:plant",
	});
}

export default Component;
