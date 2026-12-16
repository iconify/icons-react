import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eat9a-bmv.css';
import '../../css/a/aryg9kbyv.css';
import '../../css/m/mhpdqyxhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eat9a-bmv"/><path class="aryg9kbyv"/><path class="mhpdqyxhf wm-a"/></g>`,
		"fallback": "withicons:bring-to-front-duo",
	});
}

export default Component;
