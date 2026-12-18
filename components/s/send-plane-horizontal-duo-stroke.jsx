import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/drfy9kbbg.css';
import '../../css/r/ry_uy78kc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="drfy9kbbg"/><path class="ry_uy78kc"/>`,
		"fallback": "pikaicons:send-plane-horizontal-duo-stroke",
	});
}

export default Component;
