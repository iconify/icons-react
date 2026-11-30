import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yoi02q38r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yoi02q38r"/>`,
		"fallback": "kineticons:openrouter-logo-filled",
	});
}

export default Component;
