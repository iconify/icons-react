import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w9w5qpdus.css';
import '../../css/f/fox_uetsx.css';
import '../../css/r/rbsgtzbkt.css';
import '../../css/n/nx5xk0beq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="w9w5qpdus wm-shadow"/><path class="fox_uetsx wm-shadow"/><path class="rbsgtzbkt"/><path class="nx5xk0beq"/></g>`,
		"fallback": "withicons-brutal:basketball",
	});
}

export default Component;
