import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/s/s-5cm5t4w.css';
import '../../css/j/ja7qjspfz.css';
import '../../css/s/s2l8cdaxn.css';
import '../../css/g/gyrh34b9h.css';
import '../../css/w/w47-mzbio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="lb-aoir-c"/><path class="s-5cm5t4w"/><path class="ja7qjspfz"/><path class="s2l8cdaxn"/><path class="gyrh34b9h"/><path class="w47-mzbio"/></g>`,
		"fallback": "kineticons:cart-minus-duotone",
	});
}

export default Component;
