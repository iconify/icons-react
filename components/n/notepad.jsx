import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jnvucpbsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jnvucpbsx"/><line x1="8" x2="8" y1="2.75" y2="5.75"/><line x1="12" x2="12" y1="2.75" y2="5.75"/><line x1="16" x2="16" y1="2.75" y2="5.75"/><line x1="8" x2="16" y1="10" y2="10"/><line x1="8" x2="16" y1="13.5" y2="13.5"/><line x1="8" x2="13" y1="17" y2="17"/></g>`,
		"fallback": "nodo:notepad",
	});
}

export default Component;
