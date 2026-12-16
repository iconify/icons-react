import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/t/t20xnac_q.css';
import '../../css/t/t1g-wkbhj.css';
import '../../css/f/fbv_ugvcf.css';
import '../../css/z/z7dyy0bbp.css';
import '../../css/k/k7fqe-b1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="t20xnac_q"/><path class="t1g-wkbhj"/><path class="fbv_ugvcf"/><path class="z7dyy0bbp"/><path class="k7fqe-b1y"/></g>`,
		"fallback": "withicons-retro:file-badge",
	});
}

export default Component;
