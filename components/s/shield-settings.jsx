import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fz8h_tbrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fz8h_tbrr"/>`,
		"fallback": "qingicon:shield-settings",
	});
}

export default Component;
