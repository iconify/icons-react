import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pokuuybvz.css';
import '../../css/o/os5x-obsi.css';
import '../../css/j/jh2nrr3ap.css';
import '../../css/k/ked-t5bpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pokuuybvz"/><circle class="os5x-obsi"/><rect class="jh2nrr3ap"/><path class="ked-t5bpy"/><line x1="6" x2="18" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:baby-changing",
	});
}

export default Component;
