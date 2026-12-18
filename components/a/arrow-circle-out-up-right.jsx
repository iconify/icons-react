import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/axy_l0bnd.css';
import '../../css/s/s3ky5ibnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="axy_l0bnd"/><line x1="10.5" x2="20" y1="13.5" y2="4"/><path class="s3ky5ibnb"/></g>`,
		"fallback": "nodo:arrow-circle-out-up-right",
	});
}

export default Component;
