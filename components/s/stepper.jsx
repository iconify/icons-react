import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wjdxlc6cl"/><line x1="5.5" x2="9" y1="12" y2="12"/><line x1="15" x2="18.5" y1="12" y2="12"/><line x1="16.75" x2="16.75" y1="10.25" y2="13.75"/><line x1="12" x2="12" y1="6.5" y2="17.5"/></g>`,
		"fallback": "nodo:stepper",
	});
}

export default Component;
