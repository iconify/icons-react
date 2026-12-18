import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x76g5xb3a.css';
import '../../css/d/diidsp0xr.css';
import '../../css/g/gso7v-jci.css';
import '../../css/j/jslzt8cna.css';
import '../../css/d/dh4ssrb7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="x76g5xb3a"/><path class="diidsp0xr"/><rect class="gso7v-jci"/><circle class="jslzt8cna"/><circle class="dh4ssrb7s"/></g>`,
		"fallback": "nodo:board-game",
	});
}

export default Component;
