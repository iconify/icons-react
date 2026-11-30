import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zistk-b0s.css';
import '../../css/o/owfn5sxxm.css';
import '../../css/p/pt-3kkb2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zistk-b0s"/><path class="zistk-b0s"/><path class="owfn5sxxm"/><path class="pt-3kkb2k"/></g>`,
		"fallback": "kineticons:message-square-plus-duotone",
	});
}

export default Component;
