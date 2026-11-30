import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gxfut8bpr.css';
import '../../css/r/rwmabpb2v.css';
import '../../css/m/milvkg3cv.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/k/k1oyc_1rf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gxfut8bpr"/><path class="rwmabpb2v"/><path class="milvkg3cv"/><path class="boz1ay-3b"/><path class="k1oyc_1rf"/><path class="rwmabpb2v"/></g>`,
		"fallback": "kineticons:file-volume-duotone",
	});
}

export default Component;
