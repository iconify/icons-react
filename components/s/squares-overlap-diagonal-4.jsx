import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-rhdx_ej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-rhdx_ej"/>`,
		"fallback": "qingicon:squares-overlap-diagonal-4",
	});
}

export default Component;
