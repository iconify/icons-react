import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_yk7pb1d.css';
import '../../css/v/v79p8cc4g.css';
import '../../css/u/uear7z4bj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c_yk7pb1d"/><path class="v79p8cc4g"/><circle class="uear7z4bj"/><line x1="6.5" x2="15.5" y1="14" y2="14"/></g>`,
		"fallback": "nodo:oxygen-tank",
	});
}

export default Component;
