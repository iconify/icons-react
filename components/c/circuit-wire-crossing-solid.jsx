import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sb5-2lk4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sb5-2lk4t"/>`,
		"fallback": "iconaut:circuit-wire-crossing-solid",
	});
}

export default Component;
