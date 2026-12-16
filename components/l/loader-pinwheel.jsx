import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r0kh_ebqo.css';
import '../../css/b/bi66mbbfz.css';
import '../../css/u/uu33brb9k.css';
import '../../css/z/z8l8n2b3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="r0kh_ebqo"/><path class="bi66mbbfz wm-shine"/><path class="uu33brb9k wm-k"/><path class="wm-a z8l8n2b3n"/></g>`,
		"fallback": "withicons-kawaii:loader-pinwheel",
	});
}

export default Component;
