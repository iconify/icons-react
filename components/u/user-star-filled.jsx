import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xfg6qzben.css';
import '../../css/z/zjrsos1-k.css';
import '../../css/i/i1n2bgdya.css';
import '../../css/x/xxwi-grwi.css';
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
		"content": `<g class="dt0cm9dhy"><path class="xfg6qzben"/><path class="zjrsos1-k"/><path class="i1n2bgdya"/><path class="xxwi-grwi"/><path class="kk51i4_oo"/><path class="bagdgnb2l"/></g>`,
		"fallback": "kineticons:user-star-filled",
	});
}

export default Component;
