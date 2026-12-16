import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qlinxuhty.css';
import '../../css/x/xekt-kb2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qlinxuhty wm-k"/><path class="wm-k xekt-kb2t"/></g>`,
		"fallback": "withicons-chrome:signal-zero",
	});
}

export default Component;
