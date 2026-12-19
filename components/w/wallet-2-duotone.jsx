import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/x/xnw7m8b2i.css';
import '../../css/l/lk6c1cc5t.css';
import '../../css/p/p_yv8rbhv.css';
import '../../css/j/j0rlzg7me.css';
import '../../css/o/o6nhadc2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dc5vknbtb"/><path class="xnw7m8b2i"/><path class="lk6c1cc5t"/></g><path class="p_yv8rbhv"/><path class="j0rlzg7me"/><path class="o6nhadc2h"/></g>`,
		"fallback": "fmicon:wallet-2-duotone",
	});
}

export default Component;
