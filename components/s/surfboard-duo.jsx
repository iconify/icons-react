import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q7teuhvtv.css';
import '../../css/v/vdhlfy10h.css';
import '../../css/m/mz3quqh3j.css';
import '../../css/z/zc7fw4brn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q7teuhvtv wm-k"/><path class="vdhlfy10h wm-k"/><path class="mz3quqh3j wm-a"/><path class="wm-k zc7fw4brn"/></g>`,
		"fallback": "withicons:surfboard-duo",
	});
}

export default Component;
