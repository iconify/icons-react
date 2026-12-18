import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gj3d46n_s.css';
import '../../css/f/frgmhjb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gj3d46n_s"/><line x1="4" x2="10.5" y1="12.5" y2="6"/><path class="frgmhjb5f"/></g>`,
		"fallback": "nodo:career-path",
	});
}

export default Component;
