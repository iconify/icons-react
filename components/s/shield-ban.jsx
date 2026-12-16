import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/juwbpsbzm.css';
import '../../css/j/j67p3xn-f.css';
import '../../css/k/k-moqubxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="juwbpsbzm"/><path class="j67p3xn-f"/><path class="k-moqubxp"/></g>`,
		"fallback": "withicons-bauhaus:shield-ban",
	});
}

export default Component;
