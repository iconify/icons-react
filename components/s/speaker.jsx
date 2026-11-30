import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/t/txdpjacky.css';
import '../../css/m/mrgtcmbbt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="txdpjacky"/><path class="mrgtcmbbt"/></g>`,
		"fallback": "kubai-duotone:speaker",
	});
}

export default Component;
