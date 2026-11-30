import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p4jt1wg-d.css';
import '../../css/c/c7x0_ybjo.css';
import '../../css/t/tox2dm_cq.css';
import '../../css/g/g3ylfibfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p4jt1wg-d"/><path class="c7x0_ybjo"/><path class="tox2dm_cq"/><path class="g3ylfibfe"/></g>`,
		"fallback": "kineticons:shrink",
	});
}

export default Component;
