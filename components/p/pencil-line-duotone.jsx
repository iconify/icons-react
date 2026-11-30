import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f-c1j0pgo.css';
import '../../css/l/lsa8nwb0b.css';
import '../../css/o/ou7yjlb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f-c1j0pgo"/><path class="lsa8nwb0b"/><path class="ou7yjlb1b"/><path class="f-c1j0pgo"/></g>`,
		"fallback": "kineticons:pencil-line-duotone",
	});
}

export default Component;
