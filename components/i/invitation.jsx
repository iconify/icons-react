import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgkb7vbqt.css';
import '../../css/v/vsot_xb7t.css';
import '../../css/y/y_t2snj_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vgkb7vbqt"/><rect class="vsot_xb7t"/><path class="y_t2snj_t"/></g>`,
		"fallback": "nodo:invitation",
	});
}

export default Component;
