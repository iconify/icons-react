import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvqiplq_b.css';
import '../../css/o/oiho6exsn.css';
import '../../css/d/dnkw7pb5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvqiplq_b"/><path class="oiho6exsn"/><path class="dnkw7pb5a"/></g>`,
		"fallback": "nodo:centrifuge",
	});
}

export default Component;
