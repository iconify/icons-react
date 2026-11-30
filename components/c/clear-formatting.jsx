import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ipzr_ub5a.css';
import '../../css/b/b10rfubuk.css';
import '../../css/f/fdujfyq_u.css';
import '../../css/f/fmv013bbw.css';
import '../../css/b/b62y8tozp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ipzr_ub5a"/><path class="b10rfubuk"/><path class="fdujfyq_u"/><path class="fmv013bbw"/><path class="b62y8tozp"/></g>`,
		"fallback": "kineticons:clear-formatting",
	});
}

export default Component;
