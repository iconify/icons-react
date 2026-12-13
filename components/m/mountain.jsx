import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/risq3tbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="risq3tbqj"/>`,
		"fallback": "meteor-icons:mountain",
	});
}

export default Component;
