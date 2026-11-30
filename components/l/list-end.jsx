import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/g/gyhn2rx9u.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/d/djpoe8q0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zpqeanbke"/><path class="mhc0t8j4j"/><path class="gyhn2rx9u"/><path class="t0r_9sbeh"/><path class="djpoe8q0c"/></g>`,
		"fallback": "kineticons:list-end",
	});
}

export default Component;
