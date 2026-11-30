import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/djthj0bgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="djthj0bgl"/>`,
		"fallback": "kineticons:deepgram-logo-filled",
	});
}

export default Component;
