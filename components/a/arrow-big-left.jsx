import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e92cbm0ll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e92cbm0ll"/>`,
		"fallback": "kubai-line:arrow-big-left",
	});
}

export default Component;
