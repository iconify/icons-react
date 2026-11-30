import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jzf401b-d.css';
import '../../css/n/n_ejvfd8u.css';
import '../../css/q/q2c254bbl.css';
import '../../css/q/q9ki59w1e.css';
import '../../css/q/q308mebsd.css';
import '../../css/f/f8bx1glqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jzf401b-d"/><path class="n_ejvfd8u"/><path class="q2c254bbl"/><path class="q9ki59w1e"/><path class="jzf401b-d"/><path class="q308mebsd"/><path class="f8bx1glqg"/></g>`,
		"fallback": "kineticons:train-front-duotone",
	});
}

export default Component;
