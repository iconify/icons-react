import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j5bvlnkkc.css';
import '../../css/s/syooriojl.css';
import '../../css/s/sj763fa4j.css';
import '../../css/m/mln6_4b4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j5bvlnkkc"/><path class="syooriojl"/><path class="sj763fa4j"/><path class="mln6_4b4f"/></g>`,
		"fallback": "kineticons:globe-check-duotone",
	});
}

export default Component;
