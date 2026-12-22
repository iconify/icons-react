import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e1cx24cew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e1cx24cew"/>`,
		"fallback": "kubai-line:chevron-left",
	});
}

export default Component;
