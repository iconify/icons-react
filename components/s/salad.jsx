import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru6r6b_w.css';
import '../../css/o/o3dj2db-m.css';
import '../../css/w/wk_udey_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zru6r6b_w"/><path class="o3dj2db-m"/><path class="wk_udey_r"/></g>`,
		"fallback": "kubai-line:salad",
	});
}

export default Component;
