import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zdyjv-pbv.css';
import '../../css/h/h1lj28vmi.css';
import '../../css/e/em9cvctqt.css';
import '../../css/c/cbl12z_mo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zdyjv-pbv"/><line x1="5.5" x2="18.5" y1="9.5" y2="9.5"/><path class="h1lj28vmi"/><line x1="4.5" x2="19.5" y1="21" y2="21"/><circle class="em9cvctqt"/><path class="cbl12z_mo"/></g>`,
		"fallback": "nodo:clock-tower",
	});
}

export default Component;
