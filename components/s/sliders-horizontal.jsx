import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k6v9l_olc.css';
import '../../css/i/ij4uxsvdj.css';
import '../../css/r/rp8nspn7l.css';
import '../../css/q/qju73ybld.css';
import '../../css/q/qckbedcva.css';
import '../../css/x/xsk9ovbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k6v9l_olc wm-shadow"/><path class="ij4uxsvdj"/><path class="rp8nspn7l"/><path class="qju73ybld"/><path class="qckbedcva"/><path class="xsk9ovbgv"/></g>`,
		"fallback": "withicons-retro:sliders-horizontal",
	});
}

export default Component;
