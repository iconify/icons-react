import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/v/vp2_v8fxq.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/k/k7_4obb8l.css';
import '../../css/b/bdqo2bb4s.css';
import '../../css/o/ovnbbu1_j.css';
import '../../css/o/op_wprl7t.css';
import '../../css/n/njj_4bcir.css';
import '../../css/w/wtnr1t2-w.css';
import '../../css/r/rzc1dqbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="vp2_v8fxq"/><path class="ffs26fbkv"/><path class="k7_4obb8l"/><path class="bdqo2bb4s"/><path class="ovnbbu1_j"/><path class="op_wprl7t"/><path class="njj_4bcir"/><path class="wtnr1t2-w"/><path class="rzc1dqbwc"/></g>`,
		"fallback": "kineticons:mic-audio-lines-duotone",
	});
}

export default Component;
