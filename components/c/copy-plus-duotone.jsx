import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pv101sj0d.css';
import '../../css/s/suxifcbrc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pv101sj0d"/><path class="suxifcbrc"/></g>`,
		"fallback": "pullo:copy-plus-duotone",
	});
}

export default Component;
