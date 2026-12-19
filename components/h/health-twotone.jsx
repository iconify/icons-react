import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ub7m2lbtf.css';
import '../../css/p/pg9il9dfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ub7m2lbtf"/><path class="pg9il9dfj"/></g>`,
		"fallback": "fmicon:health-twotone",
	});
}

export default Component;
