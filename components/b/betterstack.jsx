import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tz8-ymbcj.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tz8-ymbcj"/>`,
		"fallback": "devicon:betterstack",
	});
}

export default Component;
