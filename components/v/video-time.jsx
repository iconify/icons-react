import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xp_v-2bgp.css';
import '../../css/q/qsh5k8bnk.css';
import '../../css/x/xt1j18b1p.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/y/yuqpqzbxa.css';
import '../../css/o/oqgnjqbaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xp_v-2bgp"/><path class="qsh5k8bnk"/><path class="xt1j18b1p"/><path class="i8m5rhb5x"/><path class="yuqpqzbxa"/><path class="oqgnjqbaq"/></g>`,
		"fallback": "fmicon:video-time",
	});
}

export default Component;
