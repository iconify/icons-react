import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/by8_7-bxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="by8_7-bxp"/>`,
		"fallback": "qingicon:flag-pointed-line-up",
	});
}

export default Component;
