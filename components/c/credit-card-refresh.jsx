import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hn1wb4bdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hn1wb4bdh"/>`,
		"fallback": "qingicon:credit-card-refresh",
	});
}

export default Component;
