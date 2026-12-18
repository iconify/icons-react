import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jxsvevb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jxsvevb-t"/><line x1="12" x2="12" y1="3" y2="6"/><line x1="6" x2="8" y1="9.75" y2="9.75"/><line x1="10.5" x2="18" y1="9.75" y2="9.75"/><line x1="6" x2="8" y1="13.25" y2="13.25"/><line x1="10.5" x2="16" y1="13.25" y2="13.25"/><line x1="6" x2="8" y1="16.75" y2="16.75"/><line x1="10.5" x2="17" y1="16.75" y2="16.75"/></g>`,
		"fallback": "nodo:departure-board",
	});
}

export default Component;
