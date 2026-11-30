import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/khta1cbcy.css';
import '../../css/t/tt19l1bbw.css';
import '../../css/w/w65o0-bei.css';
import '../../css/u/u4c6psz-v.css';
import '../../css/o/ob790gbsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="khta1cbcy"/><path class="tt19l1bbw"/><path class="w65o0-bei"/><path class="u4c6psz-v"/><path class="ob790gbsh"/></g>`,
		"fallback": "kineticons:paint-roller-filled",
	});
}

export default Component;
