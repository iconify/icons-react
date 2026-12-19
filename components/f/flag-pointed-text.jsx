import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mpx80okrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mpx80okrx"/>`,
		"fallback": "qingicon:flag-pointed-text",
	});
}

export default Component;
