import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/um_0dgwlg.css';
import '../../css/p/pug8hsa2n.css';
import '../../css/f/fxgvf7lgq.css';
import '../../css/y/y38m9wobp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="um_0dgwlg"/><line x1="9" x2="15.5" y1="17.5" y2="17.5"/><circle class="pug8hsa2n"/><circle class="fxgvf7lgq"/><path class="y38m9wobp"/><line x1="8.5" x2="8.5" y1="6.5" y2="9.5"/></g>`,
		"fallback": "nodo:delivery-truck",
	});
}

export default Component;
