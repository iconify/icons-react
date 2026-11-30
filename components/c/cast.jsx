import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vl6aeac9a.css';
import '../../css/c/c8kpoij-n.css';
import '../../css/u/u1uuatr8j.css';
import '../../css/t/tzp1vjbbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vl6aeac9a"/><path class="c8kpoij-n"/><path class="u1uuatr8j"/><path class="tzp1vjbbo"/></g>`,
		"fallback": "kubai-line:cast",
	});
}

export default Component;
