import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d9oc9xtxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d9oc9xtxt"/>`,
		"fallback": "qingicon:flip-vert-3",
	});
}

export default Component;
