import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l1ynn1beb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l1ynn1beb"/>`,
		"fallback": "qingicon:char-circle-number-7",
	});
}

export default Component;
