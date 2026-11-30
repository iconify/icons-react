import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qv-y_yb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qv-y_yb8a"/>`,
		"fallback": "kineticons:icons8-logo-filled",
	});
}

export default Component;
