import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tluxxvblp.css';
import '../../css/f/f5ww6bc9g.css';
import '../../css/d/dg8dz509e.css';
import '../../css/d/d_a20fmqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tluxxvblp"/><path class="f5ww6bc9g wm-shine"/><path class="dg8dz509e wm-k"/><path class="d_a20fmqn wm-a"/></g>`,
		"fallback": "withicons-kawaii:tennis",
	});
}

export default Component;
