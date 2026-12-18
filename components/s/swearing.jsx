import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/r/rqnq57ujo.css';
import '../../css/p/p3kld6r4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="7.5" x2="10.5" y1="7.5" y2="9"/><line x1="16.5" x2="13.5" y1="7.5" y2="9"/><circle class="kji2bhbmy"/><circle class="rqnq57ujo"/><path class="p3kld6r4u"/></g>`,
		"fallback": "nodo:swearing",
	});
}

export default Component;
