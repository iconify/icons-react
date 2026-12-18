import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/phmn2lefk.css';
import '../../css/p/p8yodsbht.css';
import '../../css/u/uv6qcy5qc.css';
import '../../css/o/ok862hsap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="phmn2lefk"/><path class="p8yodsbht"/><path class="uv6qcy5qc"/><path class="ok862hsap"/></g>`,
		"fallback": "biskit:message-square",
	});
}

export default Component;
