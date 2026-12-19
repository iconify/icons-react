import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfrwx1bqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfrwx1bqo"/>`,
		"fallback": "qingicon:char-square-letter-p",
	});
}

export default Component;
