import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a2bssgbwd.css';
import '../../css/k/k40tnni8q.css';
import '../../css/r/rt_35vdwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="a2bssgbwd"/><path class="k40tnni8q"/><path class="rt_35vdwk"/></g>`,
		"fallback": "kubai-line:live",
	});
}

export default Component;
