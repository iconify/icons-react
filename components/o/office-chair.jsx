import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_rz3acxf.css';
import '../../css/d/d8hwxtbrr.css';
import '../../css/e/epswyijkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i_rz3acxf"/><line x1="12" x2="12" y1="10.5" y2="12.5"/><rect class="d8hwxtbrr"/><line x1="12" x2="12" y1="15.5" y2="18.5"/><path class="epswyijkh"/></g>`,
		"fallback": "nodo:office-chair",
	});
}

export default Component;
