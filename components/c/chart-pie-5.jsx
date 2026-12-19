import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fb5yjhbou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fb5yjhbou"/>`,
		"fallback": "qingicon:chart-pie-5",
	});
}

export default Component;
