import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zftm0hsfx.css';
import '../../css/h/hvzqtdkty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zftm0hsfx"/><path class="hvzqtdkty"/>`,
		"fallback": "pikaicons:laptop-duo-stroke",
	});
}

export default Component;
