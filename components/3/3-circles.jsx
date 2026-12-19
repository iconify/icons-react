import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cryjf6buu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cryjf6buu"/>`,
		"fallback": "qingicon:3-circles",
	});
}

export default Component;
