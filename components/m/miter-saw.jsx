import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwo35--mh.css';
import '../../css/l/l4ftdub-c.css';
import '../../css/p/pmou_cbko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rwo35--mh"/><circle class="l4ftdub-c"/><path class="pmou_cbko"/><line x1="14.5" x2="17.5" y1="4.75" y2="2.75"/></g>`,
		"fallback": "nodo:miter-saw",
	});
}

export default Component;
