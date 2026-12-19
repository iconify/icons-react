import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ni2x4kdqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ni2x4kdqh"/>`,
		"fallback": "qingicon:arrow-split-right",
	});
}

export default Component;
