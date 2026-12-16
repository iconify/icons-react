import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h47-n7bte.css';
import '../../css/r/reejfybdk.css';
import '../../css/f/fnne_ncvn.css';
import '../../css/c/c-w0gemde.css';
import '../../css/n/nwhk9_boy.css';
import '../../css/o/ox7w1mb8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="h47-n7bte wm-k"/><circle class="reejfybdk wm-k"/><circle class="fnne_ncvn wm-k"/><path class="c-w0gemde wm-a"/><path class="nwhk9_boy wm-k"/><rect class="ox7w1mb8b wm-k"/></g>`,
		"fallback": "withicons:vacuum",
	});
}

export default Component;
