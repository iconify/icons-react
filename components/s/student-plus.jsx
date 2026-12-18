import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xbq8yeb1n.css';
import '../../css/o/o2z58rb2r.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xbq8yeb1n"/><path class="o2z58rb2r"/><line x1="19" x2="19" y1="5.25" y2="8.75"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:student-plus",
	});
}

export default Component;
