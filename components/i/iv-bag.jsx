import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wftw7f3jo.css';
import '../../css/d/dg_cm1bdh.css';
import '../../css/z/zctupnr8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wftw7f3jo"/><line x1="10.5" x2="13.5" y1="5.5" y2="5.5"/><path class="dg_cm1bdh"/><rect class="zctupnr8w"/><line x1="12" x2="12" y1="18.25" y2="21.25"/></g>`,
		"fallback": "nodo:iv-bag",
	});
}

export default Component;
