import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5w5_wh3n.css';
import '../../css/x/x0tmhr--o.css';
import '../../css/f/flawfmv8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="i5w5_wh3n"/><path class="x0tmhr--o"/><path class="flawfmv8e"/></g>`,
		"fallback": "nodo:person-sitting",
	});
}

export default Component;
