import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf2iq2_-s.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/x/x9pg_ycce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rf2iq2_-s"/><circle class="k5cuun4bu"/><circle class="x9pg_ycce"/></g>`,
		"fallback": "nodo:more-vertical",
	});
}

export default Component;
