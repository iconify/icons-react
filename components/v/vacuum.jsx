import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/gmcsg8bic.css';
import '../../css/v/vdpoa9bxz.css';
import '../../css/b/bw9a_ac0d.css';
import '../../css/q/qa4vcrb4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="gmcsg8bic wm-shadow"/><path class="vdpoa9bxz"/><path class="bw9a_ac0d"/><path class="qa4vcrb4i"/></g>`,
		"fallback": "withicons-retro:vacuum",
	});
}

export default Component;
