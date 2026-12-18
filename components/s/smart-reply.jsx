import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d44x_bc9y.css';
import '../../css/w/wljp1obdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d44x_bc9y"/><path class="wljp1obdf"/></g>`,
		"fallback": "nodo:smart-reply",
	});
}

export default Component;
