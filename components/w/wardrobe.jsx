import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mqku0mbvp.css';
import '../../css/e/e_h404h6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mqku0mbvp"/><line x1="12" x2="12" y1="6" y2="15.5"/><line x1="4.5" x2="19.5" y1="15.5" y2="15.5"/><line x1="9.75" x2="9.75" y1="9.5" y2="12"/><line x1="14.25" x2="14.25" y1="9.5" y2="12"/><path class="e_h404h6l"/><line x1="4.5" x2="19.5" y1="6" y2="6"/></g>`,
		"fallback": "nodo:wardrobe",
	});
}

export default Component;
