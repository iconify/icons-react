import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wg8mefbnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wg8mefbnf"/>`,
		"fallback": "qingicon:inner-shadow-up-left",
	});
}

export default Component;
