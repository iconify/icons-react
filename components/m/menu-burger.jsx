import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/zpfjf0vyp.css';
import '../../css/d/d79a7rn_w.css';
import '../../css/c/cr-sgnwzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="zpfjf0vyp"/><path class="d79a7rn_w"/><path class="cr-sgnwzx"/></g>`,
		"fallback": "biskit:menu-burger",
	});
}

export default Component;
