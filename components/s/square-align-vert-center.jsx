import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yr2tglfee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yr2tglfee"/>`,
		"fallback": "qingicon:square-align-vert-center",
	});
}

export default Component;
