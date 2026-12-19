import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vokr6-csm.css';
import '../../css/b/bpvozvmxw.css';
import '../../css/q/qx4oeoiik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vokr6-csm"/><path class="bpvozvmxw"/><path class="qx4oeoiik"/></g>`,
		"fallback": "fmicon:brush-2-bulk",
	});
}

export default Component;
