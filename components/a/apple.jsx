import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/to86d7e3m.css';
import '../../css/n/nwvs1cboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="to86d7e3m"/><path class="nwvs1cboq"/></g>`,
		"fallback": "nodo:apple",
	});
}

export default Component;
