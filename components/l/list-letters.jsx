import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tt3o0gwlw.css';
import '../../css/u/u3im0033e.css';
import '../../css/h/hvmeleakg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="tt3o0gwlw"/><line x1="7" x2="7" y1="4.5" y2="8"/><line x1="3.5" x2="3.5" y1="9.5" y2="14"/><circle class="u3im0033e"/><path class="hvmeleakg"/><line x1="10.5" x2="20.5" y1="6" y2="6"/><line x1="10.5" x2="20.5" y1="12" y2="12"/><line x1="10.5" x2="20.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:list-letters",
	});
}

export default Component;
