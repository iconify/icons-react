import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ad-yqacvu.css';
import '../../css/c/c656j9k_n.css';
import '../../css/h/h3o2izl7c.css';
import '../../css/x/xequ-7bik.css';
import '../../css/a/akzf_abwg.css';
import '../../css/a/acmj1d_sg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ad-yqacvu wm-shadow"/><path class="c656j9k_n"/><path class="h3o2izl7c"/><path class="xequ-7bik"/><path class="akzf_abwg"/><path class="acmj1d_sg"/></g>`,
		"fallback": "withicons-retro:cow",
	});
}

export default Component;
