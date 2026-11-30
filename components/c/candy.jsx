import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k0ftbfbgw.css';
import '../../css/q/qpkf638yy.css';
import '../../css/e/enz4w8b2j.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k0ftbfbgw"/><path class="qpkf638yy"/><path class="enz4w8b2j"/></g>`,
		"fallback": "kubai-duotone:candy",
	});
}

export default Component;
