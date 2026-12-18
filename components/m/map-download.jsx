import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ti369_cwe.css';
import '../../css/a/ad8y5tblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ti369_cwe"/><line x1="9" x2="9" y1="4" y2="17.5"/><path class="ad8y5tblq"/></g>`,
		"fallback": "nodo:map-download",
	});
}

export default Component;
