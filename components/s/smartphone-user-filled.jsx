import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x__7g6eja.css';
import '../../css/c/c2tfz8q7n.css';
import '../../css/k/kw9vwzbec.css';
import '../../css/l/l4oz8yd2d.css';
import '../../css/g/gvkb_9spu.css';
import '../../css/o/ogv6r7b2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x__7g6eja"/><path class="c2tfz8q7n"/><path class="kw9vwzbec"/><path class="l4oz8yd2d"/><path class="gvkb_9spu"/><path class="ogv6r7b2c"/></g>`,
		"fallback": "kineticons:smartphone-user-filled",
	});
}

export default Component;
