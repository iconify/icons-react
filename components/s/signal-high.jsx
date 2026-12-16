import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/v0a6yemds.css';
import '../../css/v/vee7cbc1j.css';
import '../../css/s/s1ol7rbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="v0a6yemds wm-shadow"/><path class="vee7cbc1j wm-shadow"/><path class="s1ol7rbix"/></g>`,
		"fallback": "withicons-brutal:signal-high",
	});
}

export default Component;
