import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/z3l4fkrdy.css';
import '../../css/a/at4-951so.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="z3l4fkrdy"/><path class="at4-951so wm-s"/></g>`,
		"fallback": "withicons:folder-cog-solid",
	});
}

export default Component;
