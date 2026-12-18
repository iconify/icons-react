import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d7a-c2bem.css';
import '../../css/e/ej1jpccvk.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bjjj0lbmb.css';
import '../../css/e/e2_ylyq3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d7a-c2bem"/><path class="ej1jpccvk"/><path class="evd_udn_h"/><path class="bjjj0lbmb"/><path class="e2_ylyq3o"/></g>`,
		"fallback": "biskit:timer-pause",
	});
}

export default Component;
