import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wmaps2b5f.css';
import '../../css/y/yl3luzbjm.css';
import '../../css/q/qhvcb5b4e.css';
import '../../css/k/khwqwhb8n.css';
import '../../css/m/mx8tqrnku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco wmaps2b5f"/><path class="wm-deco yl3luzbjm"/><path class="qhvcb5b4e wm-deco"/><path class="khwqwhb8n wm-k"/><path class="mx8tqrnku wm-k"/></g>`,
		"fallback": "withicons:cursor-blueprint",
	});
}

export default Component;
