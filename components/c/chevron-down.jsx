import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l1y9wvb_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l1y9wvb_m"/>`,
		"fallback": "qingicon:chevron-down",
	});
}

export default Component;
