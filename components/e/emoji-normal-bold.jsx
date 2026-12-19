import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mvtf47m1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mvtf47m1y"/>`,
		"fallback": "fmicon:emoji-normal-bold",
	});
}

export default Component;
