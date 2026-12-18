import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gy--j1kyh.css';
import '../../css/o/om8ew6g_s.css';
import '../../css/m/mfl_l-l0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gy--j1kyh"/><path class="om8ew6g_s"/><path class="mfl_l-l0x"/>`,
		"fallback": "pikaicons:sparkle-ai-01-solid",
	});
}

export default Component;
