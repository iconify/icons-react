import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifkhe6b0t.css';
import '../../css/i/ib7ghzbxd.css';
import '../../css/e/eud3q1a8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifkhe6b0t"/><path class="ib7ghzbxd"/><line x1="4.9" x2="2.75" y1="10.6" y2="11.25"/><circle class="eud3q1a8k"/></g>`,
		"fallback": "nodo:seagull",
	});
}

export default Component;
