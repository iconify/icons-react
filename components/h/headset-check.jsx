import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3cij7m2u.css';
import '../../css/a/acgd7tj4s.css';
import '../../css/h/hrpl_eblx.css';
import '../../css/y/yr5t53bsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r3cij7m2u"/><rect class="acgd7tj4s"/><path class="hrpl_eblx"/><path class="yr5t53bsf"/></g>`,
		"fallback": "nodo:headset-check",
	});
}

export default Component;
