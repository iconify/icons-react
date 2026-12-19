import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sbck08blh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sbck08blh"/>`,
		"fallback": "qingicon:battery-none-l",
	});
}

export default Component;
