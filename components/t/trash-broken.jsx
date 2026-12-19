import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1vuzvvzl.css';
import '../../css/e/e-v0pzb3q.css';
import '../../css/b/bx2mhacaf.css';
import '../../css/e/eqns_hb-g.css';
import '../../css/q/qav0zfb7l.css';
import '../../css/m/mpzl9kbec.css';
import '../../css/z/zq36-kbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t1vuzvvzl"/><path class="e-v0pzb3q"/><path class="bx2mhacaf"/><path class="eqns_hb-g"/><path class="qav0zfb7l"/><path class="mpzl9kbec"/><path class="zq36-kbdy"/></g>`,
		"fallback": "fmicon:trash-broken",
	});
}

export default Component;
