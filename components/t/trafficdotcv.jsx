import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n727zb8lw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n727zb8lw"/>`,
		"fallback": "thesvg-color:trafficdotcv",
	});
}

export default Component;
