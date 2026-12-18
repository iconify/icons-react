import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/shvec_xgt.css';
import '../../css/o/ons53cb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="shvec_xgt"/><circle class="ons53cb4g"/><line x1="12" x2="12" y1="2.75" y2="5.5"/><line x1="12" x2="12" y1="18.5" y2="21.25"/><line x1="2.75" x2="5.5" y1="12" y2="12"/><line x1="18.5" x2="21.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:locate",
	});
}

export default Component;
