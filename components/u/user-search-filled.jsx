import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vn_n7meco.css';
import '../../css/x/xxwi-grwi.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/q/qy0rfqv2p.css';
import '../../css/s/srjde3olc.css';
import '../../css/r/rg-bdgbti.css';
import '../../css/b/bd4o-q5fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vn_n7meco"/><path class="xxwi-grwi"/><path class="kk51i4_oo"/><path class="qy0rfqv2p"/><path class="srjde3olc"/><path class="rg-bdgbti"/><path class="bd4o-q5fz"/></g>`,
		"fallback": "kineticons:user-search-filled",
	});
}

export default Component;
