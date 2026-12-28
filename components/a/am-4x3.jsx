import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/puxqgacyo.css';
import '../../css/n/nt6lb4a0w.css';
import '../../css/v/vuq4s9bmc.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="puxqgacyo"/><path class="nt6lb4a0w"/><path class="vuq4s9bmc"/>`,
		"fallback": "flag:am-4x3",
	});
}

export default Component;
