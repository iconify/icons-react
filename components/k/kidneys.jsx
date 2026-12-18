import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e01gl2u-c.css';
import '../../css/k/k8hwc2bwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e01gl2u-c"/><path class="k8hwc2bwq"/></g>`,
		"fallback": "nodo:kidneys",
	});
}

export default Component;
