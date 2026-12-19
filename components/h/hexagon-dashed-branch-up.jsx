import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mw8vkk3lr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mw8vkk3lr"/>`,
		"fallback": "qingicon:hexagon-dashed-branch-up",
	});
}

export default Component;
