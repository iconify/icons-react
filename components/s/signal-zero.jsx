import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zy--wf9mg.css';
import '../../css/n/n7pougzzo.css';
import '../../css/r/r7qe17-6r.css';
import '../../css/u/uyvfptb2s.css';
import '../../css/f/fzu3pjsiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="zy--wf9mg"/><path class="n7pougzzo wm-k"/><path class="r7qe17-6r wm-s"/><path class="uyvfptb2s wm-s"/><path class="fzu3pjsiq wm-s"/></g>`,
		"fallback": "withicons-kawaii:signal-zero",
	});
}

export default Component;
