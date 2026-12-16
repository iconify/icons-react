import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m663c_bcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m663c_bcp wm-k"/>`,
		"fallback": "withicons:signal-zero",
	});
}

export default Component;
