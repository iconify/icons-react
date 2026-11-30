import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zixlbgf4v.css';
import '../../css/c/c9fb0jbnx.css';
import '../../css/q/qphz4zb9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zixlbgf4v"/><path class="c9fb0jbnx"/><path class="qphz4zb9j"/></g>`,
		"fallback": "kubai-line:wind",
	});
}

export default Component;
