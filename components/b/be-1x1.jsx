import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/m/ma8j-bczz.css';
import '../../css/w/wnn6s-b7e.css';
import '../../css/y/yun868b6i.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="ma8j-bczz"/><path class="wnn6s-b7e"/><path class="yun868b6i"/></g>`,
		"fallback": "flag:be-1x1",
	});
}

export default Component;
