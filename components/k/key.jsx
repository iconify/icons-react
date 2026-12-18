import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jahx_ed0a.css';
import '../../css/q/qv15d87om.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jahx_ed0a"/><path class="qv15d87om"/></g>`,
		"fallback": "nodo:key",
	});
}

export default Component;
