import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9btis9xi.css';
import '../../css/z/z6httfbqu.css';
import '../../css/r/rnq9voiwq.css';
import '../../css/q/qi0vjqb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9btis9xi"/><circle class="z6httfbqu"/><path class="rnq9voiwq"/><path class="qi0vjqb4p"/></g>`,
		"fallback": "nodo:angel",
	});
}

export default Component;
