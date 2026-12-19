import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ac8gjjejl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ac8gjjejl"/>`,
		"fallback": "qingicon:traffic-sign-straight-left-right",
	});
}

export default Component;
