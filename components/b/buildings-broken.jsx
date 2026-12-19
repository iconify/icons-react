import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cd8oycbeq.css';
import '../../css/j/jw4yb-ozg.css';
import '../../css/d/d6859lsho.css';
import '../../css/x/xl3rbkmty.css';
import '../../css/u/uanwmlbzq.css';
import '../../css/p/pf2qedc-m.css';
import '../../css/i/iwtk2nijo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="cd8oycbeq"/><path class="jw4yb-ozg"/><path class="d6859lsho"/><path class="xl3rbkmty"/><path class="uanwmlbzq"/><path class="pf2qedc-m"/><path class="iwtk2nijo"/></g>`,
		"fallback": "fmicon:buildings-broken",
	});
}

export default Component;
