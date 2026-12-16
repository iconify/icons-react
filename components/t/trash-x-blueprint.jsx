import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/a-n3ew6zo.css';
import '../../css/g/gf0gkeb2j.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/f/fnqqe5b5e.css';
import '../../css/o/oavb46-pc.css';
import '../../css/v/vo6utbmks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="a-n3ew6zo wm-deco"/><path class="gf0gkeb2j wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="fnqqe5b5e wm-k"/><path class="oavb46-pc wm-a"/><path class="vo6utbmks wm-s"/></g>`,
		"fallback": "withicons:trash-x-blueprint",
	});
}

export default Component;
