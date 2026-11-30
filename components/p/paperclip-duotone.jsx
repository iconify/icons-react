import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bkn1rqbgw.css';
import '../../css/b/bc1vb1asu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bkn1rqbgw"/><path class="bc1vb1asu"/></g>`,
		"fallback": "kineticons:paperclip-duotone",
	});
}

export default Component;
