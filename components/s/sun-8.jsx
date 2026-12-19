import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/du3du98tk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="du3du98tk"/>`,
		"fallback": "qingicon:sun-8",
	});
}

export default Component;
