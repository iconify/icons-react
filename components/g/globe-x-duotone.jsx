import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bx2al-ael.css';
import '../../css/s/syooriojl.css';
import '../../css/o/oa1awxblp.css';
import '../../css/p/pxckhl6mu.css';
import '../../css/m/mln6_4b4f.css';
import '../../css/b/b1y7ktbrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bx2al-ael"/><path class="syooriojl"/><path class="oa1awxblp"/><path class="pxckhl6mu"/><path class="mln6_4b4f"/><path class="b1y7ktbrk"/></g>`,
		"fallback": "kineticons:globe-x-duotone",
	});
}

export default Component;
