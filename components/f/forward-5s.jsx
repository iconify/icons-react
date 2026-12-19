import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wrf4bdcka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wrf4bdcka"/>`,
		"fallback": "qingicon:forward-5s",
	});
}

export default Component;
