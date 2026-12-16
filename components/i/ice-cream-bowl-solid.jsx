import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/e/ep8f49lzy.css';
import '../../css/r/rvgm1rb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ep8f49lzy"/><path class="rvgm1rb4k wm-a"/></g>`,
		"fallback": "withicons:ice-cream-bowl-solid",
	});
}

export default Component;
