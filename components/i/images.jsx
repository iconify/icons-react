import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uw5oopbyc.css';
import '../../css/t/tthwrtzkx.css';
import '../../css/o/o54lkeb5t.css';
import '../../css/j/jmjk_-bis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uw5oopbyc"/><path class="tthwrtzkx"/><path class="o54lkeb5t"/><path class="jmjk_-bis"/></g>`,
		"fallback": "kineticons:images",
	});
}

export default Component;
