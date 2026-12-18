import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/utt3jy46c.css';
import '../../css/g/gsq8_vy5g.css';
import '../../css/z/zgau9oblh.css';
import '../../css/z/z3x8o5bik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="utt3jy46c"/><line x1="2.75" x2="16.75" y1="14.25" y2="14.25"/><path class="gsq8_vy5g"/><circle class="zgau9oblh"/><path class="z3x8o5bik"/></g>`,
		"fallback": "nodo:time-zone",
	});
}

export default Component;
