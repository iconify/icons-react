import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7t8nrvzj.css';
import '../../css/m/m6h0wpwrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z7t8nrvzj"/><line x1="5" x2="8" y1="15.5" y2="18.5"/><line x1="14.75" x2="17.75" y1="5.75" y2="8.75"/><path class="m6h0wpwrk"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:edit-off",
	});
}

export default Component;
