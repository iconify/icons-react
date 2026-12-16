import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/l/lj7lw2qwp.css';
import '../../css/z/zeqzhkbrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="lj7lw2qwp"/><path class="wm-a zeqzhkbrk"/></g>`,
		"fallback": "withicons:castle-solid",
	});
}

export default Component;
