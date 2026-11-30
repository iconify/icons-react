import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/blm5cxb4w.css';
import '../../css/r/rzadl7b4n.css';
import '../../css/f/fyjkd1bmq.css';
import '../../css/y/yzm5hmbme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="blm5cxb4w"/><path class="rzadl7b4n"/><path class="fyjkd1bmq"/><path class="yzm5hmbme"/></g>`,
		"fallback": "kineticons:repeat-loop",
	});
}

export default Component;
