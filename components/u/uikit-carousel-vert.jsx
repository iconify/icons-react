import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zh-45bb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zh-45bb0r"/>`,
		"fallback": "qingicon:uikit-carousel-vert",
	});
}

export default Component;
