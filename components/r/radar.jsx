import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/o/obx5k_byp.css';
import '../../css/o/od2rfnbhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path class="oe-v6jb4s"/><path class="obx5k_byp"/><path class="od2rfnbhy"/></g>`,
		"fallback": "kubai-line:radar",
	});
}

export default Component;
