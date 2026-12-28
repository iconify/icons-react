import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gy85065lx.css';
import '../../css/p/ph2k5lblk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gy85065lx"/><path class="ph2k5lblk"/>`,
		"fallback": "flag:cn-1x1",
	});
}

export default Component;
