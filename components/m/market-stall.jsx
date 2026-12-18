import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukek_p95e.css';
import '../../css/w/w2xam5c8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ukek_p95e"/><line x1="10" x2="9.25" y1="4" y2="9"/><line x1="14" x2="14.75" y1="4" y2="9"/><line x1="5" x2="5" y1="9" y2="14"/><line x1="19" x2="19" y1="9" y2="14"/><rect class="w2xam5c8i"/></g>`,
		"fallback": "nodo:market-stall",
	});
}

export default Component;
