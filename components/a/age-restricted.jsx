import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umvwo5bhw.css';
import '../../css/p/p0tbk3brl.css';
import '../../css/z/znuwjccbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umvwo5bhw"/><circle class="p0tbk3brl"/><circle class="znuwjccbs"/><line x1="15.75" x2="20.25" y1="12" y2="12"/><line x1="18" x2="18" y1="9.75" y2="14.25"/></g>`,
		"fallback": "nodo:age-restricted",
	});
}

export default Component;
