import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lyormur1v.css';
import '../../css/u/u5u04w3ms.css';
import '../../css/v/v8ux2nukm.css';
import '../../css/j/jshrkob6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="lyormur1v wm-deco"/><path class="u5u04w3ms wm-deco"/><path class="v8ux2nukm wm-deco"/><path class="jshrkob6u"/></g>`,
		"fallback": "withicons:pretzel-blueprint",
	});
}

export default Component;
