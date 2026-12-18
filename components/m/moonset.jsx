import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skd4orbvd.css';
import '../../css/v/v2affebqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skd4orbvd"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/><line x1="18.5" x2="18.5" y1="4" y2="15.5"/><path class="v2affebqc"/></g>`,
		"fallback": "nodo:moonset",
	});
}

export default Component;
