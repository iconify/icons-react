import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/srkoc0b0o.css';
import '../../css/v/vvveltu3d.css';
import '../../css/k/kpg7o_brl.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/z/z94e_fcly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="srkoc0b0o"/><path class="vvveltu3d"/><path class="kpg7o_brl"/><path class="boz1ay-3b"/><path class="z94e_fcly"/><path class="vvveltu3d"/></g>`,
		"fallback": "kineticons:file-lock-duotone",
	});
}

export default Component;
