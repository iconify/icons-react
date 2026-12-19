import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xffb0pbvs.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/w/wziylnqee.css';
import '../../css/k/klk3n5z9x.css';
import '../../css/q/qujjr3bjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xffb0pbvs"/><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/><path class="wziylnqee"/><path class="klk3n5z9x"/><path class="qujjr3bjl"/></g>`,
		"fallback": "fmicon:video-remove",
	});
}

export default Component;
