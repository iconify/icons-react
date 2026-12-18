import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eahyoprdt.css';
import '../../css/n/n9b8c2b_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eahyoprdt"/><rect class="n9b8c2b_x"/><line x1="12" x2="12" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:nurse-cap",
	});
}

export default Component;
