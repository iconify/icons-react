import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vy6cpbcbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vy6cpbcbr"/>`,
		"fallback": "kubai-line:corner-right-down",
	});
}

export default Component;
