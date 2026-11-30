import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yl78c4b_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yl78c4b_u"/>`,
		"fallback": "kineticons:waveform",
	});
}

export default Component;
