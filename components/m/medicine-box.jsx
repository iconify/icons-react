import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4ed-geid.css';
import '../../css/o/o2f5p6b2k.css';
import '../../css/a/an2kk0bxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i4ed-geid"/><path class="o2f5p6b2k"/><line x1="15.41" x2="19.41" y1="8.09" y2="4.09"/><path class="an2kk0bxw"/></g>`,
		"fallback": "nodo:medicine-box",
	});
}

export default Component;
