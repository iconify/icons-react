import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/f/fj2x3m87u.css';
import '../../css/e/egl_7g80n.css';
import '../../css/q/qg-dqbbcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vdsuo_7cs"/><path class="fj2x3m87u"/><path class="egl_7g80n"/><path class="qg-dqbbcr"/></g>`,
		"fallback": "fmicon:import-3-broken",
	});
}

export default Component;
