import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/goq25_vzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="goq25_vzm"/>`,
		"fallback": "lucide:big-wave",
	});
}

export default Component;
