import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b0n5lub9e.css';
import '../../css/l/lqhl6n1mt.css';
import '../../css/w/w0vprf-5h.css';
import '../../css/r/rzcw-ac7k.css';
import '../../css/w/w568sbcoq.css';
import '../../css/b/blm5cxb4w.css';
import '../../css/r/rzadl7b4n.css';
import '../../css/f/fyjkd1bmq.css';
import '../../css/y/yzm5hmbme.css';
import '../../css/t/tvln3hb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b0n5lub9e"/><path class="lqhl6n1mt"/><path class="w0vprf-5h"/><path class="rzcw-ac7k"/><path class="w568sbcoq"/><path class="blm5cxb4w"/><path class="rzadl7b4n"/><path class="fyjkd1bmq"/><path class="yzm5hmbme"/><path class="tvln3hb_x"/></g>`,
		"fallback": "kineticons:repeat-one-duotone",
	});
}

export default Component;
