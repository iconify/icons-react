import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cc2wu4b-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cc2wu4b-l"/>`,
		"fallback": "qingicon:mask-happy",
	});
}

export default Component;
