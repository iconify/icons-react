import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xh0mn8bbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xh0mn8bbm"/>`,
		"fallback": "fmicon:mirroring-screen-bold",
	});
}

export default Component;
