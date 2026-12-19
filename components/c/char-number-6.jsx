import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g6y96z1lc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g6y96z1lc"/>`,
		"fallback": "qingicon:char-number-6",
	});
}

export default Component;
