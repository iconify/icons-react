import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f7mc3ddll.css';
import '../../css/d/dycxdqobe.css';
import '../../css/l/lf2r26fwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f7mc3ddll"/><circle class="dycxdqobe"/><path class="lf2r26fwc"/><line x1="15.25" x2="18.75" y1="9.5" y2="20.75"/></g>`,
		"fallback": "nodo:rowing",
	});
}

export default Component;
