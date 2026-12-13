import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bvsb-i3do.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bvsb-i3do primary"/>`,
		"fallback": "iconaut:java-duotone",
	});
}

export default Component;
