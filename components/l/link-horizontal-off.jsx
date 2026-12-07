import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w7m0rrp2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w7m0rrp2y"/>`,
		"fallback": "vadivam:link-horizontal-off",
	});
}

export default Component;
