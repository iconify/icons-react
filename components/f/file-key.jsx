import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/t/t20xnac_q.css';
import '../../css/e/e-9k82boy.css';
import '../../css/e/emwktkanw.css';
import '../../css/l/l634itbmm.css';
import '../../css/s/sp0m9917x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="t20xnac_q"/><path class="e-9k82boy"/><path class="emwktkanw"/><path class="l634itbmm"/><path class="sp0m9917x"/></g>`,
		"fallback": "withicons-retro:file-key",
	});
}

export default Component;
