import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2doikbky.css';
import '../../css/g/gl_vod26d.css';
import '../../css/l/lmpu0ek_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="d2doikbky"/><rect class="gl_vod26d"/><path class="lmpu0ek_m"/></g>`,
		"fallback": "nodo:cable",
	});
}

export default Component;
