import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u--yz8qgh.css';
import '../../css/a/azubyubup.css';
import '../../css/r/r1ammibmp.css';
import '../../css/g/grg5-0b8c.css';
import '../../css/h/hh0qbabys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u--yz8qgh wm-shadow"/><path class="azubyubup"/><path class="r1ammibmp"/><path class="grg5-0b8c"/><path class="hh0qbabys"/></g>`,
		"fallback": "withicons-retro:arrow-big-left",
	});
}

export default Component;
