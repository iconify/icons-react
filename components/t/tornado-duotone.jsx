import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vz6oj5sdz.css';
import '../../css/d/d73mw5lod.css';
import '../../css/g/g3qwaobnk.css';
import '../../css/q/qf_xdmoav.css';
import '../../css/h/h-uadubwm.css';
import '../../css/j/jn-9qogvd.css';
import '../../css/y/yz2nipsjs.css';
import '../../css/d/dol4w41hc.css';
import '../../css/n/nntu2bchs.css';
import '../../css/o/oe_gmlbzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vz6oj5sdz"/><path class="d73mw5lod"/><path class="g3qwaobnk"/><path class="qf_xdmoav"/><path class="h-uadubwm"/><path class="jn-9qogvd"/><path class="yz2nipsjs"/><path class="dol4w41hc"/><path class="nntu2bchs"/><path class="oe_gmlbzj"/></g>`,
		"fallback": "kineticons:tornado-duotone",
	});
}

export default Component;
