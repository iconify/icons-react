import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ubb07-rws.css';
import '../../css/h/hq83ch-ge.css';
import '../../css/n/n57sutfqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ubb07-rws wm-k"/><path class="hq83ch-ge wm-k"/><path class="n57sutfqg wm-a"/></g>`,
		"fallback": "withicons:peacock-feather-solid",
	});
}

export default Component;
