import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzni0_b3v.css';
import '../../css/o/o85snv03z.css';
import '../../css/t/tuyos5bni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wzni0_b3v"/><path class="o85snv03z"/><path class="tuyos5bni"/></g>`,
		"fallback": "tabler:e-passport-filled",
	});
}

export default Component;
