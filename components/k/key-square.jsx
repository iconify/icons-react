import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jh-d33clr.css';
import '../../css/g/guhh3f6pt.css';
import '../../css/k/kcsmchbfa.css';
import '../../css/j/j1e7hfbig.css';
import '../../css/s/ssgsj4_yp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jh-d33clr wm-shadow"/><path class="guhh3f6pt"/><path class="kcsmchbfa"/><path class="j1e7hfbig"/><path class="ssgsj4_yp"/></g>`,
		"fallback": "withicons-retro:key-square",
	});
}

export default Component;
