import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kd9k7xbuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kd9k7xbuy"/>`,
		"fallback": "qingicon:traffic-sign-keep-up-right",
	});
}

export default Component;
