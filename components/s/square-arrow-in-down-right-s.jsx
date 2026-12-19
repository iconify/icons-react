import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/thgh9kqqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="thgh9kqqi"/>`,
		"fallback": "qingicon:square-arrow-in-down-right-s",
	});
}

export default Component;
