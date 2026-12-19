import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/q/q9be_p_mu.css';
import '../../css/b/blx8gzbib.css';
import '../../css/f/fd0-3wb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f9j156bja"/><path class="fedpg_vtg"/><path class="q9be_p_mu"/><path class="blx8gzbib"/><path class="fd0-3wb9g"/></g>`,
		"fallback": "fmicon:textalign-justifycenter-broken",
	});
}

export default Component;
