import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zc2auqb8k.css';
import '../../css/u/u-sh2v68h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zc2auqb8k"/><path class="u-sh2v68h"/>`,
		"fallback": "pikaicons:cloud-sun-duo-stroke",
	});
}

export default Component;
