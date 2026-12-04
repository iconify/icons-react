import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wmvowybyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wmvowybyr"/>`,
		"fallback": "cbi:3d-printer-corexy-multimaterial",
	});
}

export default Component;
