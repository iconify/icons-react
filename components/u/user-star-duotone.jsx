import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jgxligbti.css';
import '../../css/i/i1n2bgdya.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/b/bagdgnb2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jgxligbti"/><path class="i1n2bgdya"/><path class="kk51i4_oo"/><path class="i1n2bgdya"/><path class="bagdgnb2l"/><path class="kk51i4_oo"/></g>`,
		"fallback": "kineticons:user-star-duotone",
	});
}

export default Component;
