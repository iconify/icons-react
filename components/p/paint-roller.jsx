import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tt19l1bbw.css';
import '../../css/o/ob790gbsh.css';
import '../../css/u/u4c6psz-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tt19l1bbw"/><path class="ob790gbsh"/><path class="u4c6psz-v"/></g>`,
		"fallback": "kineticons:paint-roller",
	});
}

export default Component;
