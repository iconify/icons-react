import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x8u5zi16y.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x8u5zi16y"/>`,
		"fallback": "pullo:xylophone-fill",
	});
}

export default Component;
