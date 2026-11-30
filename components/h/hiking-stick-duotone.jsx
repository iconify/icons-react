import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vsnngpb0b.css';
import '../../css/t/t2g2prbgc.css';
import '../../css/n/n5ma2l-so.css';
import '../../css/s/silqhpb5v.css';
import '../../css/t/t5n7a8b0j.css';
import '../../css/j/jg_mlt0xm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vsnngpb0b"/><path class="t2g2prbgc"/><path class="n5ma2l-so"/><path class="silqhpb5v"/><path class="t5n7a8b0j"/><path class="jg_mlt0xm"/></g>`,
		"fallback": "kineticons:hiking-stick-duotone",
	});
}

export default Component;
