import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/r/rh1m5y-uk.css';
import '../../css/k/kq1qcjg9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="rh1m5y-uk"/><line x1="10.25" x2="10.25" y1="9.75" y2="14"/><path class="kq1qcjg9b"/></g>`,
		"fallback": "nodo:recipe-book",
	});
}

export default Component;
