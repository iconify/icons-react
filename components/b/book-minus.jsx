import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/ke8rfr9ik.css';
import '../../css/s/sn2u_y__o.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ke8rfr9ik"/><path class="sn2u_y__o"/><path class="xo2t0-a6w"/></g>`,
		"fallback": "kubai-line:book-minus",
	});
}

export default Component;
