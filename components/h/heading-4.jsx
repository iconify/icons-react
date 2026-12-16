import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eqi1n3btm.css';
import '../../css/w/wkab_zovm.css';
import '../../css/w/wey202bpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="eqi1n3btm"/><path class="wkab_zovm"/><path class="wey202bpt wm-s"/></g>`,
		"fallback": "withicons-retro:heading-4",
	});
}

export default Component;
