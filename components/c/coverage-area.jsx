import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-hi97bwd.css';
import '../../css/g/g815fxa4m.css';
import '../../css/l/lsa2fbbpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o-hi97bwd"/><circle class="g815fxa4m"/><path class="lsa2fbbpv"/></g>`,
		"fallback": "nodo:coverage-area",
	});
}

export default Component;
