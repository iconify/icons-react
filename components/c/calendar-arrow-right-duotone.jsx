import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lmza1_bcl.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/k/kwae5ibdc.css';
import '../../css/o/o_38gdcug.css';
import '../../css/l/lb4i11bnq.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lmza1_bcl"/><path class="a8cyhwbdj"/><path class="kwae5ibdc"/><path class="o_38gdcug"/><path class="lb4i11bnq"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-arrow-right-duotone",
	});
}

export default Component;
