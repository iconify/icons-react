import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mps8v10wo.css';
import '../../css/q/qok2qh3pi.css';
import '../../css/v/vav068b8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mps8v10wo"/><path class="qok2qh3pi"/><line x1="6" x2="18" y1="16.5" y2="16.5"/><circle class="vav068b8b"/></g>`,
		"fallback": "nodo:video-player",
	});
}

export default Component;
