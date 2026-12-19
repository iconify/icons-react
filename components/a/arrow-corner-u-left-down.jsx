import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iosf374iq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iosf374iq"/>`,
		"fallback": "qingicon:arrow-corner-u-left-down",
	});
}

export default Component;
