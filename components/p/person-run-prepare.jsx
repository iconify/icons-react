import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7g_n9oob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7g_n9oob"/>`,
		"fallback": "qingicon:person-run-prepare",
	});
}

export default Component;
