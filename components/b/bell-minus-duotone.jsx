import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z5cwmjbfa.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/g/gsl5knvuq.css';
import '../../css/x/xq_c1iq7m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z5cwmjbfa"/><path class="cya2h9bxi"/><path class="gsl5knvuq"/><path class="xq_c1iq7m"/></g>`,
		"fallback": "kineticons:bell-minus-duotone",
	});
}

export default Component;
