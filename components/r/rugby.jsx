import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u2bynou8c.css';
import '../../css/z/zpdqtlb_e.css';
import '../../css/h/h5v51qbpe.css';
import '../../css/t/t_7kcfbgy.css';
import '../../css/e/elb8n652h.css';
import '../../css/t/tlgqc3lkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u2bynou8c wm-shadow"/><path class="zpdqtlb_e"/><path class="h5v51qbpe"/><path class="t_7kcfbgy"/><path class="elb8n652h"/><path class="tlgqc3lkk"/></g>`,
		"fallback": "withicons-retro:rugby",
	});
}

export default Component;
