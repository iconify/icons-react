import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wfx9s8j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wfx9s8j-w"/>`,
		"fallback": "qingicon:catalog",
	});
}

export default Component;
