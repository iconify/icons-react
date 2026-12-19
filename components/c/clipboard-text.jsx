import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2h-68v7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2h-68v7j"/>`,
		"fallback": "qingicon:clipboard-text",
	});
}

export default Component;
