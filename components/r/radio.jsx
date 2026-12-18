import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtu1syx7m.css';
import '../../css/f/fgtowt2od.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qtu1syx7m"/><line x1="6.5" x2="16.5" y1="8" y2="3.5"/><circle class="fgtowt2od"/><line x1="14" x2="17.5" y1="12.5" y2="12.5"/><line x1="14" x2="17.5" y1="16" y2="16"/></g>`,
		"fallback": "nodo:radio",
	});
}

export default Component;
