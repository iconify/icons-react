import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eec1qb1pw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eec1qb1pw"/>`,
		"fallback": "nodo:less-than",
	});
}

export default Component;
