import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v3cy_rbgs.css';
import '../../css/d/dxebddcvd.css';
import '../../css/j/jdeagc59s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v3cy_rbgs"/><rect class="dxebddcvd"/><rect class="jdeagc59s"/><line x1="10.75" x2="13.25" y1="11.5" y2="11.5"/><line x1="4.32" x2="6.75" y1="11.5" y2="11.5"/><line x1="17.25" x2="19.68" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:swim-cap",
	});
}

export default Component;
