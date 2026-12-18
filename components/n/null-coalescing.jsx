import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ttuihb_6j.css';
import '../../css/x/xt_zt6o-w.css';
import '../../css/r/rvyah-wxp.css';
import '../../css/s/s00-91b9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ttuihb_6j"/><circle class="xt_zt6o-w"/><path class="rvyah-wxp"/><circle class="s00-91b9z"/></g>`,
		"fallback": "nodo:null-coalescing",
	});
}

export default Component;
