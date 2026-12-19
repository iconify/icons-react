import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ikma22j0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ikma22j0n"/>`,
		"fallback": "qingicon:apps-square-search",
	});
}

export default Component;
