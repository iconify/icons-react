import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zd8-y_bah.css';
import '../../css/p/ppg4fibre.css';
import '../../css/p/pr28dzb8i.css';
import '../../css/g/gy80r8b7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k zd8-y_bah"/><path class="ppg4fibre wm-a"/><path class="pr28dzb8i"/><path class="gy80r8b7a"/></g>`,
		"fallback": "withicons-bauhaus:flower-2",
	});
}

export default Component;
