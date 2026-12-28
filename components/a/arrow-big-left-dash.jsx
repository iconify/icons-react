import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rn2g_yb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rn2g_yb0l"/>`,
		"fallback": "vadivam:arrow-big-left-dash",
	});
}

export default Component;
