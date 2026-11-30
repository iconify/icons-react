import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xo4bpwbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xo4bpwbkh"/>`,
		"fallback": "kineticons:reflex-logo-filled",
	});
}

export default Component;
