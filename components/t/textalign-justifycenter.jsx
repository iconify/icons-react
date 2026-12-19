import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/v/v3dl4wbol.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/q/q9be_p_mu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f9j156bja"/><path class="v3dl4wbol"/><path class="fedpg_vtg"/><path class="q9be_p_mu"/></g>`,
		"fallback": "fmicon:textalign-justifycenter",
	});
}

export default Component;
