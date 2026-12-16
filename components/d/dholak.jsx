import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i5jkyfbio.css';
import '../../css/m/m6dlot_ns.css';
import '../../css/i/ilxck3qgy.css';
import '../../css/h/h1tsn_3wq.css';
import '../../css/b/bsjuihblq.css';
import '../../css/f/f0p7mosim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="i5jkyfbio"/><path class="m6dlot_ns"/><path class="ilxck3qgy wm-shine"/><path class="h1tsn_3wq wm-k"/><path class="bsjuihblq wm-a"/><path class="f0p7mosim wm-deco"/></g>`,
		"fallback": "withicons-kawaii:dholak",
	});
}

export default Component;
