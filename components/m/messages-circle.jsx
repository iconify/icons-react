import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yu05onb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yu05onb1g"/>`,
		"fallback": "qingicon:messages-circle",
	});
}

export default Component;
