import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tnohnl6vp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tnohnl6vp"/>`,
		"fallback": "kubai-line:move-diagonal",
	});
}

export default Component;
