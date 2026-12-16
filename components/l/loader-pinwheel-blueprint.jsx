import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/a9_674gow.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/w/wpev5khgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="a9_674gow wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="wpev5khgp"/></g>`,
		"fallback": "withicons:loader-pinwheel-blueprint",
	});
}

export default Component;
