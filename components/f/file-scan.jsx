import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ovx448bsi.css';
import '../../css/i/iv783-tye.css';
import '../../css/e/ege23sb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ovx448bsi wm-k"/><path class="iv783-tye wm-a"/><path class="ege23sb7r"/></g>`,
		"fallback": "withicons-bauhaus:file-scan",
	});
}

export default Component;
