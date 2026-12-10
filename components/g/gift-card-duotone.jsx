import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iooxlhb5a.css';
import '../../css/i/iygr703ko.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iooxlhb5a"/><path class="iygr703ko"/></g>`,
		"fallback": "pullo:gift-card-duotone",
	});
}

export default Component;
