import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iki7o-jhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iki7o-jhc"/>`,
		"fallback": "cbi:homey",
	});
}

export default Component;
