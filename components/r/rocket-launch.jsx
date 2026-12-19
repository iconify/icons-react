import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tc0y0112a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tc0y0112a"/>`,
		"fallback": "qingicon:rocket-launch",
	});
}

export default Component;
