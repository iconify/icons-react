import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y9d6n1bko.css';
import '../../css/i/ie9b6qz7s.css';
import '../../css/j/jud_pkbyg.css';
import '../../css/h/hralekbei.css';
import '../../css/q/qf4liux6c.css';
import '../../css/s/s320lmbvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y9d6n1bko"/><path class="ie9b6qz7s"/><path class="jud_pkbyg"/></g><path class="hralekbei"/><path class="qf4liux6c"/><path class="s320lmbvi"/></g>`,
		"fallback": "fmicon:search-favorite-duotone",
	});
}

export default Component;
