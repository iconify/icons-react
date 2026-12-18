import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcyh1mbvw.css';
import '../../css/w/w5pf9ro-j.css';
import '../../css/l/ldzs-osnf.css';
import '../../css/u/ur-nmlb2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="qcyh1mbvw"/><line x1="12" x2="12" y1="5.5" y2="21.25"/><path class="w5pf9ro-j"/><circle class="ldzs-osnf"/><circle class="ur-nmlb2z"/></g>`,
		"fallback": "nodo:caduceus",
	});
}

export default Component;
