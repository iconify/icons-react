import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gv4qxh_wy.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/b/b1u4-qboz.css';
import '../../css/h/hrg0q9p9p.css';
import '../../css/v/vikmkw4bx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gv4qxh_wy"/><path class="x26a8iq1c"/><path class="b1u4-qboz"/><path class="hrg0q9p9p"/><path class="vikmkw4bx"/></g>`,
		"fallback": "kineticons:cooking-pot-filled",
	});
}

export default Component;
