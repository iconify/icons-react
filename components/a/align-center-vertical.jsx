import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x1f4lc3zb.css';
import '../../css/y/y9v_cgb1f.css';
import '../../css/c/cv2b3sbzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x1f4lc3zb"/><path class="y9v_cgb1f"/><path class="cv2b3sbzc"/></g>`,
		"fallback": "kubai-line:align-center-vertical",
	});
}

export default Component;
