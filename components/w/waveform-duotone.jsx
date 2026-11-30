import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/ptqrnej_h.css';
import '../../css/n/nnimlbc8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ptqrnej_h"/><path class="nnimlbc8z"/></g>`,
		"fallback": "kineticons:waveform-duotone",
	});
}

export default Component;
