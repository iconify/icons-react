import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q6ajfabxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q6ajfabxr"/>`,
		"fallback": "qingicon:data-switch-shield",
	});
}

export default Component;
