import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-3w4pbqz.css';
import '../../css/f/fv-25ib_r.css';
import '../../css/o/oxm3z_brc.css';
import '../../css/o/ojdt6tbhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-3w4pbqz"/><path class="fv-25ib_r"/><rect class="oxm3z_brc"/><path class="ojdt6tbhx"/></g>`,
		"fallback": "nodo:zipper",
	});
}

export default Component;
