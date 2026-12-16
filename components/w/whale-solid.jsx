import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hzucflbhb.css';
import '../../css/w/wzr2unk3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hzucflbhb wm-k"/><path class="wm-s wzr2unk3c"/></g>`,
		"fallback": "withicons:whale-solid",
	});
}

export default Component;
