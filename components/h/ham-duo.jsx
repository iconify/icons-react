import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nbbszx4tk.css';
import '../../css/v/v2p5_64xd.css';
import '../../css/d/dtxcuvzri.css';
import '../../css/i/i3rpwm_tr.css';
import '../../css/d/dfw4rxbww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nbbszx4tk wm-a"/><path class="v2p5_64xd wm-a"/><path class="dtxcuvzri wm-k"/><path class="i3rpwm_tr wm-k"/><path class="dfw4rxbww wm-shine"/></g>`,
		"fallback": "withicons:ham-duo",
	});
}

export default Component;
