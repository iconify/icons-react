import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y2f024bxl.css';
import '../../css/z/z2xyrabdp.css';
import '../../css/a/aqke_mb3w.css';
import '../../css/a/a8sn8nn5a.css';
import '../../css/s/salhj3yon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-k y2f024bxl"/><path class="wm-k z2xyrabdp"/><path class="aqke_mb3w wm-k"/><path class="a8sn8nn5a wm-k"/><path class="salhj3yon wm-shine"/></g>`,
		"fallback": "withicons-anime:arrow-big-left",
	});
}

export default Component;
