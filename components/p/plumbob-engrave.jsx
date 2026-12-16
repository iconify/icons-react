import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hr4a_acvp.css';
import '../../css/s/szsy1ybad.css';
import '../../css/a/ackyoobjh.css';
import '../../css/k/kl5ekmbrn.css';
import '../../css/j/j9oy1vl9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hr4a_acvp"/><path class="szsy1ybad wm-shadow"/><path class="ackyoobjh"/><path class="kl5ekmbrn"/><path class="j9oy1vl9w"/></g>`,
		"fallback": "withicons:plumbob-engrave",
	});
}

export default Component;
