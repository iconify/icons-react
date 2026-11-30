import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-peracsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-peracsg"/>`,
		"fallback": "kineticons:keras-logo-filled",
	});
}

export default Component;
