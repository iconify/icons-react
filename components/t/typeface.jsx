import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3cxzab-c.css';
import '../../css/p/puyg49bex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u3cxzab-c"/><line x1="4.2" x2="10.8" y1="15" y2="15"/><circle class="puyg49bex"/><line x1="20.25" x2="20.25" y1="14" y2="19.5"/></g>`,
		"fallback": "nodo:typeface",
	});
}

export default Component;
