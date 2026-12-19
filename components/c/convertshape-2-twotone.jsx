import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';
import '../../css/p/p28uvoboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n4kvwgnll"/><path class="dmnwtybho"/><path class="jkpt-f00q"/><path class="p28uvoboj"/></g>`,
		"fallback": "fmicon:convertshape-2-twotone",
	});
}

export default Component;
