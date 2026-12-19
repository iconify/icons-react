import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jr-to6hyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jr-to6hyf"/>`,
		"fallback": "qingicon:lock-round-dot",
	});
}

export default Component;
