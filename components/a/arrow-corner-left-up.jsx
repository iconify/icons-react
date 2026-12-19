import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ps6-fvb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ps6-fvb4o"/>`,
		"fallback": "qingicon:arrow-corner-left-up",
	});
}

export default Component;
