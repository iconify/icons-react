import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j_gnxebyc.css';
import '../../css/y/y4iexbrvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j_gnxebyc"/><path class="y4iexbrvr"/>`,
		"fallback": "pikaicons:medical-thermometer-contrast",
	});
}

export default Component;
