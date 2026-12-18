import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ln2rl4q1h.css';
import '../../css/i/ianaz7b0e.css';
import '../../css/w/wm9kcqk6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ln2rl4q1h"/><path class="ianaz7b0e"/><path class="wm9kcqk6p"/></g>`,
		"fallback": "biskit:folder-upload",
	});
}

export default Component;
