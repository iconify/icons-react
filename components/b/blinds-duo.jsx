import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/snfqdnbfu.css';
import '../../css/e/eev2wypdx.css';
import '../../css/n/n3c7gubll.css';
import '../../css/l/l72ohcbsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="snfqdnbfu wm-a"/><path class="eev2wypdx"/><path class="n3c7gubll wm-a"/><path class="l72ohcbsb wm-a"/></g>`,
		"fallback": "withicons:blinds-duo",
	});
}

export default Component;
