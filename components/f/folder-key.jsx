import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uvsc6-g8s.css';
import '../../css/y/yff3iub_j.css';
import '../../css/g/gzux1f8_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="uvsc6-g8s"/><path class="yff3iub_j"/><path class="gzux1f8_e"/></g>`,
		"fallback": "withicons-bauhaus:folder-key",
	});
}

export default Component;
