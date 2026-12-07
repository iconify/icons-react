import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2y5ulbap.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2y5ulbap"/>`,
		"fallback": "pinhead:pencil-with-line",
	});
}

export default Component;
