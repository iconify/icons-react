import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsccjlmeh.css';
import '../../css/m/mw0y2ebsj.css';
import '../../css/h/hj3gyvb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zsccjlmeh"/><path class="mw0y2ebsj"/><line x1="12" x2="12" y1="12.75" y2="3.5"/><path class="hj3gyvb8c"/></g>`,
		"fallback": "nodo:extrude",
	});
}

export default Component;
