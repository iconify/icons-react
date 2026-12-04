import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iihnxubhb.css';

const viewBox = {"width":186,"height":174};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iihnxubhb"/>`,
		"fallback": "thesvg-color:retain-dark",
	});
}

export default Component;
