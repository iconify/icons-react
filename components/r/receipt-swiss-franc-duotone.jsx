import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/o/oio7uh0en.css';
import '../../css/k/koz7755_u.css';
import '../../css/l/lnqk7fb0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="oio7uh0en"/><path class="koz7755_u"/><path class="kgj-2cc9w"/><path class="lnqk7fb0y"/></g>`,
		"fallback": "kineticons:receipt-swiss-franc-duotone",
	});
}

export default Component;
