import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yq30cdbdz.css';
import '../../css/n/nrzdpybei.css';
import '../../css/v/vp7qfcbub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yq30cdbdz"/><circle class="nrzdpybei"/><path class="vp7qfcbub"/></g>`,
		"fallback": "nodo:conference-call",
	});
}

export default Component;
