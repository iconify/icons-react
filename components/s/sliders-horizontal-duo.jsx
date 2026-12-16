import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/opmvx_dum.css';
import '../../css/q/qgavf1b6d.css';
import '../../css/k/krarszb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="opmvx_dum wm-a"/><path class="qgavf1b6d"/><path class="krarszb5f wm-a"/></g>`,
		"fallback": "withicons:sliders-horizontal-duo",
	});
}

export default Component;
