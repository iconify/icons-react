import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7yocegkf.css';
import '../../css/x/xw_chtfgf.css';
import '../../css/n/n0wf4py0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="k7yocegkf"/><path class="xw_chtfgf"/><circle class="n0wf4py0y"/></g>`,
		"fallback": "nodo:ultrasound",
	});
}

export default Component;
