import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/f/fxkf5gb0u.css';
import '../../css/u/uub0udbff.css';
import '../../css/d/d4n_e1b6u.css';
import '../../css/z/z1tzwcciw.css';
import '../../css/r/ry8e_o1ro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="fxkf5gb0u"/><path class="uub0udbff"/><path class="d4n_e1b6u"/><path class="z1tzwcciw"/><path class="ry8e_o1ro"/></g>`,
		"fallback": "withicons-retro:file-heart",
	});
}

export default Component;
