import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iebqh-wrw.css';
import '../../css/y/y0oq6pwrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iebqh-wrw"/><path class="y0oq6pwrx"/></g>`,
		"fallback": "fmicon:grammerly-bulk",
	});
}

export default Component;
