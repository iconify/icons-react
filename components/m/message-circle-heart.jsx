import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gs4wk14wu.css';
import '../../css/v/vxdmzrs3n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gs4wk14wu"/><path class="vxdmzrs3n"/></g>`,
		"fallback": "kubai-duotone:message-circle-heart",
	});
}

export default Component;
