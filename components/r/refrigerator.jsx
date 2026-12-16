import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q_xl4cv9o.css';
import '../../css/s/s000cieiu.css';
import '../../css/q/qxemtpr6f.css';
import '../../css/w/w6brq4-ss.css';
import '../../css/y/ywgot6btj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="q_xl4cv9o wm-shadow"/><path class="s000cieiu wm-shadow"/><path class="qxemtpr6f"/><path class="w6brq4-ss"/><path class="ywgot6btj"/></g>`,
		"fallback": "withicons-brutal:refrigerator",
	});
}

export default Component;
