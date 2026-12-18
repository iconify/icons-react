import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6r-h-bwy.css';
import '../../css/l/lcbe7mbwg.css';
import '../../css/x/x5yb74b6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="v6r-h-bwy"/><circle class="lcbe7mbwg"/><circle class="x5yb74b6j"/><line x1="3.5" x2="12.75" y1="6" y2="6"/><line x1="17.25" x2="20.5" y1="6" y2="6"/><line x1="3.5" x2="5.75" y1="12" y2="12"/><line x1="10.25" x2="20.5" y1="12" y2="12"/><line x1="3.5" x2="11.25" y1="18" y2="18"/><line x1="15.75" x2="20.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:sliders-horizontal",
	});
}

export default Component;
