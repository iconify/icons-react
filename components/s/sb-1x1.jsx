import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p3eth0btq.css';
import '../../css/y/y4ffetbop.css';
import '../../css/q/qlpl22l7w.css';
import '../../css/q/qjp81zb8c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p3eth0btq"/><path class="y4ffetbop"/><path class="qlpl22l7w"/><path class="qjp81zb8c"/>`,
		"fallback": "flag:sb-1x1",
	});
}

export default Component;
