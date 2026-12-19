import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k7--pf28c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k7--pf28c"/>`,
		"fallback": "qingicon:flip-vert",
	});
}

export default Component;
