import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hwi-7m8_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hwi-7m8_l"/>`,
		"fallback": "kineticons:date-fns-logo",
	});
}

export default Component;
