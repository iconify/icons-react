import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/za66341lp.css';
import '../../css/o/ons53cb4g.css';
import '../../css/f/f2217fbwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="za66341lp"/><line x1="12" x2="12" y1="4.5" y2="19.5"/><circle class="ons53cb4g"/><path class="f2217fbwh"/></g>`,
		"fallback": "nodo:soccer-field",
	});
}

export default Component;
