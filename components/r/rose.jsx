import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gre-szfdv.css';
import '../../css/d/dnfic3euz.css';
import '../../css/q/qfnkuhbyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gre-szfdv"/><path class="dnfic3euz"/><line x1="12" x2="12" y1="14.5" y2="21"/><path class="qfnkuhbyx"/></g>`,
		"fallback": "nodo:rose",
	});
}

export default Component;
