import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/q/qenjvsb-i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="qenjvsb-i"/></g>`,
		"fallback": "kubai-duotone:file-video",
	});
}

export default Component;
