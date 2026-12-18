import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xnq1wsb6g.css';
import '../../css/g/gf6u3gxcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xnq1wsb6g"/><rect class="gf6u3gxcw"/><line x1="12" x2="12" y1="3" y2="5.5"/><line x1="12" x2="12" y1="9" y2="15"/><line x1="12" x2="12" y1="18.5" y2="21"/></g>`,
		"fallback": "nodo:split-clip",
	});
}

export default Component;
