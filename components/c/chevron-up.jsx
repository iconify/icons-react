import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rp-zw1bdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rp-zw1bdq"/>`,
		"fallback": "qingicon:chevron-up",
	});
}

export default Component;
