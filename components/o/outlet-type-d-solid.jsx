import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mvu8jfbgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mvu8jfbgy"/>`,
		"fallback": "iconaut:outlet-type-d-solid",
	});
}

export default Component;
