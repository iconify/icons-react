import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i_6ow2k1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i_6ow2k1n"/>`,
		"fallback": "qingicon:char-degree-fahrenheit",
	});
}

export default Component;
