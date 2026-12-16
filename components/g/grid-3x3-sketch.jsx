import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ik6t75xvk.css';
import '../../css/t/t0x0dqbkj.css';
import '../../css/n/n3dmfm6mi.css';
import '../../css/e/eq87rqidi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ik6t75xvk"/><path class="t0x0dqbkj wm-a"/><path class="n3dmfm6mi wm-k"/><path class="eq87rqidi wm-a"/></g>`,
		"fallback": "withicons:grid-3x3-sketch",
	});
}

export default Component;
