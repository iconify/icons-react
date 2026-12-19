import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/paj0eub1i.css';
import '../../css/n/n0weq_bue.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/g/g_6a5-w8o.css';
import '../../css/t/t-jby4bwk.css';
import '../../css/d/drymodbnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="paj0eub1i"/><path class="n0weq_bue"/><path class="dxon-mtqm"/><path class="g_6a5-w8o"/><path class="t-jby4bwk"/><path class="drymodbnj"/></g>`,
		"fallback": "fmicon:blur-broken",
	});
}

export default Component;
