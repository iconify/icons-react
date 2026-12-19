import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s8kp4hb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s8kp4hb9f"/>`,
		"fallback": "qingicon:brackets-angle-plus",
	});
}

export default Component;
