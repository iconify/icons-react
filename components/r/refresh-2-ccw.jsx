import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqf8wubjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqf8wubjt"/>`,
		"fallback": "qingicon:refresh-2-ccw",
	});
}

export default Component;
