import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mu03whkex.css';
import '../../css/q/q05ygfcrq.css';
import '../../css/p/psy6bjy8h.css';
import '../../css/h/hw4a_v2yp.css';
import '../../css/o/onm0ezbvf.css';
import '../../css/a/as6o8ouch.css';
import '../../css/l/l0suweb0k.css';
import '../../css/k/k8tpjebcv.css';
import '../../css/b/bfyn_qx3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mu03whkex"/><path class="q05ygfcrq"/><path class="psy6bjy8h"/><path class="hw4a_v2yp"/><path class="onm0ezbvf"/><path class="as6o8ouch"/><path class="l0suweb0k"/><path class="k8tpjebcv"/><path class="bfyn_qx3j"/></g>`,
		"fallback": "biskit:equalizer-horizontal",
	});
}

export default Component;
