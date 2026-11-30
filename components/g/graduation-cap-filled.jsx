import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ribav2bel.css';
import '../../css/n/naitytb1m.css';
import '../../css/v/vtt_9-b1s.css';
import '../../css/n/nark22gnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ribav2bel"/><path class="naitytb1m"/><path class="vtt_9-b1s"/><path class="nark22gnf"/></g>`,
		"fallback": "kineticons:graduation-cap-filled",
	});
}

export default Component;
