import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xp_v-2bgp.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/y/yuqpqzbxa.css';
import '../../css/q/qjg60tbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xp_v-2bgp"/><g class="n52mgrb1s"><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/></g><path class="yuqpqzbxa"/><path class="qjg60tbmc"/></g>`,
		"fallback": "fmicon:video-time-twotone",
	});
}

export default Component;
