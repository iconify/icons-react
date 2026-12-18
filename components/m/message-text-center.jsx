import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rj2-2v3gg.css';
import '../../css/c/cy59dib3q.css';
import '../../css/r/rdkmgmm6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rj2-2v3gg"/><path class="cy59dib3q"/><path class="rdkmgmm6o"/></g>`,
		"fallback": "biskit:message-text-center",
	});
}

export default Component;
