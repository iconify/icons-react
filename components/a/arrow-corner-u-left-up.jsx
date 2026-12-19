import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tzvhk1bsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tzvhk1bsx"/>`,
		"fallback": "qingicon:arrow-corner-u-left-up",
	});
}

export default Component;
