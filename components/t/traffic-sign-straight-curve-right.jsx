import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nwf8-ab6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nwf8-ab6d"/>`,
		"fallback": "qingicon:traffic-sign-straight-curve-right",
	});
}

export default Component;
