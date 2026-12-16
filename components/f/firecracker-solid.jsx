import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/szkypvv7m.css';
import '../../css/k/k2_995bpv.css';
import '../../css/f/fprhhkdxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="szkypvv7m wm-k"/><path class="k2_995bpv wm-k"/><path class="fprhhkdxm wm-a"/></g>`,
		"fallback": "withicons:firecracker-solid",
	});
}

export default Component;
