import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iyb0o3t9c.css';
import '../../css/k/kqwrqn37g.css';
import '../../css/k/k_a2y7jsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="iyb0o3t9c wm-k"/><path class="kqwrqn37g wm-a"/><path class="k_a2y7jsz wm-deco"/></g>`,
		"fallback": "withicons:alpana-sketch",
	});
}

export default Component;
