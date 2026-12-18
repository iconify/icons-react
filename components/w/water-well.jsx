import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lf5umobcy.css';
import '../../css/j/jlv-igb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lf5umobcy"/><line x1="6.5" x2="17.5" y1="9.5" y2="9.5"/><line x1="12" x2="12" y1="9.5" y2="11.5"/><rect class="jlv-igb6l"/><line x1="5" x2="19" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:water-well",
	});
}

export default Component;
