import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eqfv16q9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eqfv16q9o"/>`,
		"fallback": "fmicon:money-4-bold",
	});
}

export default Component;
