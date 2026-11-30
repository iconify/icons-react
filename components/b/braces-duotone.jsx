import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wj7fc-bap.css';
import '../../css/z/zxjtai3qa.css';
import '../../css/b/bapextbar.css';
import '../../css/l/l-52ecb-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wj7fc-bap"/><path class="zxjtai3qa"/><path class="bapextbar"/><path class="l-52ecb-k"/></g>`,
		"fallback": "kineticons:braces-duotone",
	});
}

export default Component;
