import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f3jyvvboa.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/g/gsl5knvuq.css';
import '../../css/x/x0wsovi5e.css';
import '../../css/l/le07nd5eu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f3jyvvboa"/><path class="cya2h9bxi"/><path class="gsl5knvuq"/><path class="x0wsovi5e"/><path class="le07nd5eu"/></g>`,
		"fallback": "kineticons:bell-plus-duotone",
	});
}

export default Component;
