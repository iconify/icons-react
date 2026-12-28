import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt2vxge_h.css';
import '../../css/l/lfy-8ry3b.css';
import '../../css/x/xh5d6ybmz.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt2vxge_h"/><path class="lfy-8ry3b"/><path class="xh5d6ybmz"/>`,
		"fallback": "flag:cm-4x3",
	});
}

export default Component;
