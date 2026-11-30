import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/m/mf24v3b9v.css';
import '../../css/w/w-3q-hzgc.css';
import '../../css/r/r9ftplb1u.css';
import '../../css/v/vwdu73b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="mf24v3b9v"/><path class="w-3q-hzgc"/><path class="r9ftplb1u"/><path class="vwdu73b8x"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:contact-round-duotone",
	});
}

export default Component;
