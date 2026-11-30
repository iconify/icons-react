import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yodzdln9n.css';
import '../../css/x/xxdcfb-7j.css';
import '../../css/u/umuzxfbpz.css';
import '../../css/y/yttmglb9o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yodzdln9n"/><path class="xxdcfb-7j"/><path class="umuzxfbpz"/><path class="yttmglb9o"/></g>`,
		"fallback": "kubai-duotone:podcast",
	});
}

export default Component;
