import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ohio4f_xg.css';
import '../../css/m/m7uyiob6o.css';
import '../../css/g/gbew6og0x.css';
import '../../css/w/woq_ttb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ohio4f_xg"/><path class="m7uyiob6o"/><rect class="gbew6og0x"/><rect class="woq_ttb9t"/><line x1="5.75" x2="5.75" y1="14.75" y2="18"/><line x1="18.25" x2="18.25" y1="14.75" y2="18"/></g>`,
		"fallback": "nodo:ear-protection",
	});
}

export default Component;
