import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i1n2bgdya.css';
import '../../css/b/bagdgnb2l.css';
import '../../css/k/kk51i4_oo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i1n2bgdya"/><path class="bagdgnb2l"/><path class="kk51i4_oo"/></g>`,
		"fallback": "kineticons:user-star",
	});
}

export default Component;
