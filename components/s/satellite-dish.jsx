import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bt7187b8m.css';
import '../../css/m/mn8dwnb6q.css';
import '../../css/q/q7p8iqxnx.css';
import '../../css/b/b3unkwnbk.css';
import '../../css/v/vjc0jibin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="bt7187b8m"/><path class="mn8dwnb6q wm-k"/><path class="q7p8iqxnx wm-a"/><path class="b3unkwnbk wm-s"/><path class="vjc0jibin wm-deco"/></g>`,
		"fallback": "withicons-kawaii:satellite-dish",
	});
}

export default Component;
