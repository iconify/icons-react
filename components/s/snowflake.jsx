import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j0nu1rwvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j0nu1rwvz"/>`,
		"fallback": "nodo:snowflake",
	});
}

export default Component;
