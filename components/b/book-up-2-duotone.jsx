import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/skbc4acfl.css';
import '../../css/c/cnjh1eb5e.css';
import '../../css/a/ael5gubah.css';
import '../../css/t/t2ap_tbwa.css';
import '../../css/z/zksvb9baj.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="skbc4acfl"/><path class="cnjh1eb5e"/><path class="ael5gubah"/><path class="t2ap_tbwa"/><path class="zksvb9baj"/><path class="l88jzu0nn"/></g>`,
		"fallback": "kineticons:book-up-2-duotone",
	});
}

export default Component;
