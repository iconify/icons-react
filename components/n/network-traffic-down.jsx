import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ifpt6wnrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ifpt6wnrx"/>`,
		"fallback": "qingicon:network-traffic-down",
	});
}

export default Component;
