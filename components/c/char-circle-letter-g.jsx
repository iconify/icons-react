import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iuqgk31wh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iuqgk31wh"/>`,
		"fallback": "qingicon:char-circle-letter-g",
	});
}

export default Component;
