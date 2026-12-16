import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mmvd3yd-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mmvd3yd-z"/>`,
		"fallback": "meteor-icons:check-double",
	});
}

export default Component;
