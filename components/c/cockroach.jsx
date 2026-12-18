import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pgivucb3h.css';
import '../../css/w/w62xxrb6j.css';
import '../../css/r/r23w5abfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pgivucb3h"/><circle class="w62xxrb6j"/><path class="r23w5abfp"/></g>`,
		"fallback": "nodo:cockroach",
	});
}

export default Component;
