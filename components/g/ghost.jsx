import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgib97-et.css';
import '../../css/v/vu_1a4bdy.css';
import '../../css/o/opumabb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zgib97-et"/><path class="vu_1a4bdy"/><path class="opumabb1g"/></g>`,
		"fallback": "fmicon:ghost",
	});
}

export default Component;
