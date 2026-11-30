import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/y0aizs6rx.css';
import '../../css/f/fyu7ggbzm.css';
import '../../css/q/qt28lgb3f.css';
import '../../css/h/hoxifobkz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGDOzczbsd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y0aizs6rx"/></mask></defs><g mask="url(#SVGDOzczbsd)"><path class="fyu7ggbzm"/></g><g mask="url(#SVGDOzczbsd)"><path class="qt28lgb3f"/></g><path class="hoxifobkz"/></g>`,
		"fallback": "kubai-duotone:eye-off",
	});
}

export default Component;
