import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rofn3zznc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rofn3zznc"/>`,
		"fallback": "fmicon:wanchain-wan-bold",
	});
}

export default Component;
