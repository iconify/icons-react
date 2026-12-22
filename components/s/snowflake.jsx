import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sq-2nfb9s.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sq-2nfb9s"/>`,
		"fallback": "devicon:snowflake",
	});
}

export default Component;
