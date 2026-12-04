import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iff7qybys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iff7qybys"/>`,
		"fallback": "cbi:prusa-core-plus-indx",
	});
}

export default Component;
