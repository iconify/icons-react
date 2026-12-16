import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/s8k3g9ifc.css';
import '../../css/c/cyuq641mx.css';
import '../../css/z/zmmknn5oz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="s8k3g9ifc"/><path class="cyuq641mx"/><path class="zmmknn5oz"/></g>`,
		"fallback": "withicons-bauhaus:file-badge",
	});
}

export default Component;
