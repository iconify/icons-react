import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yv6_vpwbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yv6_vpwbx"/>`,
		"fallback": "qingicon:layout-2-rows-top",
	});
}

export default Component;
