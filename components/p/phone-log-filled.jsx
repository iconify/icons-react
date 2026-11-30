import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wxcjqubsy.css';
import '../../css/q/qqcdp76nz.css';
import '../../css/z/z4m8o347y.css';
import '../../css/i/iekj5_bcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wxcjqubsy"/><path class="qqcdp76nz"/><path class="z4m8o347y"/><path class="iekj5_bcj"/></g>`,
		"fallback": "kineticons:phone-log-filled",
	});
}

export default Component;
