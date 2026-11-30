import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ki8a-9boc.css';
import '../../css/i/izui2actp.css';
import '../../css/n/nf4disq_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ki8a-9boc"/><path class="izui2actp"/><path class="nf4disq_m"/></g>`,
		"fallback": "kineticons:cloudy-night-filled",
	});
}

export default Component;
