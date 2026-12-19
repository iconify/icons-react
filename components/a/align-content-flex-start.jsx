import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jql7x0czr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jql7x0czr"/>`,
		"fallback": "qingicon:align-content-flex-start",
	});
}

export default Component;
