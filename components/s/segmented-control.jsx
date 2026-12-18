import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i9ylepbex.css';
import '../../css/y/yn4nj6f3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i9ylepbex"/><rect class="yn4nj6f3r"/><line x1="15" x2="18" y1="12" y2="12"/></g>`,
		"fallback": "nodo:segmented-control",
	});
}

export default Component;
