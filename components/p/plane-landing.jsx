import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jmg48bweq.css';
import '../../css/d/dpcodgx8l.css';
import '../../css/e/ey45igotl.css';
import '../../css/r/rijp4jb6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jmg48bweq"/><path class="dpcodgx8l wm-shine"/><path class="ey45igotl wm-k"/><path class="rijp4jb6p wm-a"/></g>`,
		"fallback": "withicons-kawaii:plane-landing",
	});
}

export default Component;
