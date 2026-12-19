import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fnp1-pydu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fnp1-pydu"/>`,
		"fallback": "qingicon:char-number-7",
	});
}

export default Component;
