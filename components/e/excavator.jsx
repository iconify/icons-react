import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fboqiqbwn.css';
import '../../css/e/e9tz1-bma.css';
import '../../css/l/lfyw26e0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fboqiqbwn"/><path class="e9tz1-bma"/><path class="lfyw26e0j"/></g>`,
		"fallback": "nodo:excavator",
	});
}

export default Component;
