import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w50pz7zxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w50pz7zxh"/>`,
		"fallback": "fmicon:level-bold",
	});
}

export default Component;
