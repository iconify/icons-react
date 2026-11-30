import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/k/kpp5tzg9h.css';
import '../../css/i/i10dcobhk.css';
import '../../css/d/dq4_0mb0q.css';
import '../../css/q/q05o4mblh.css';
import '../../css/c/c-is5pb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="kpp5tzg9h"/><path class="i10dcobhk"/><path class="dq4_0mb0q"/><path class="q05o4mblh"/><path class="c-is5pb0b"/></g>`,
		"fallback": "kineticons:life-buoy-duotone",
	});
}

export default Component;
