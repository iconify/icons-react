import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t9e2ugbvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t9e2ugbvo"/>`,
		"fallback": "qingicon:square-bookmark",
	});
}

export default Component;
