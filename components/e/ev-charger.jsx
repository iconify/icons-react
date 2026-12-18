import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/og--f10zv.css';
import '../../css/p/poijpac9f.css';
import '../../css/n/n6lnu-b-s.css';
import '../../css/j/j1_v2vc_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="og--f10zv"/><path class="poijpac9f"/><path class="n6lnu-b-s"/><path class="j1_v2vc_s"/></g>`,
		"fallback": "kubai-line:ev-charger",
	});
}

export default Component;
