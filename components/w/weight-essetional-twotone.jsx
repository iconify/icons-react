import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wced9ebpw.css';
import '../../css/r/r4x7l3bro.css';
import '../../css/k/k8624jmkn.css';
import '../../css/s/s8u53vbkg.css';
import '../../css/m/mrrg-1bdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wced9ebpw"/><path class="r4x7l3bro"/><path class="k8624jmkn"/><path class="s8u53vbkg"/><path class="mrrg-1bdl"/></g>`,
		"fallback": "fmicon:weight-essetional-twotone",
	});
}

export default Component;
