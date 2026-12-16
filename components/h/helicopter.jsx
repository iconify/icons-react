import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/orl89c6fb.css';
import '../../css/x/xwpkmrldv.css';
import '../../css/c/cm0d5wbfj.css';
import '../../css/j/jyduepbii.css';
import '../../css/t/t0pyyfz_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="orl89c6fb wm-shadow"/><path class="wm-k xwpkmrldv"/><path class="cm0d5wbfj wm-k"/><path class="jyduepbii wm-k"/><path class="t0pyyfz_q wm-k"/></g>`,
		"fallback": "withicons-retro:helicopter",
	});
}

export default Component;
