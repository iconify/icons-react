import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x593s2b1w.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x593s2b1w"/><path class="jkpt-f00q"/></g>`,
		"fallback": "fmicon:rotate-right-grid-twotone",
	});
}

export default Component;
