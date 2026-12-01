import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kp11e3edt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kp11e3edt"/>`,
		"fallback": "tabler:playstation-triangle-filled",
	});
}

export default Component;
