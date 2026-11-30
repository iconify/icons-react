import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rc20j6byk.css';
import '../../css/y/yd2n5cbwi.css';
import '../../css/e/e0fatccfd.css';
import '../../css/i/ilwm2tbrh.css';
import '../../css/o/oiu-3i4pj.css';
import '../../css/t/tj5ktyshq.css';
import '../../css/h/h4br4z40f.css';
import '../../css/p/pg06bjq7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rc20j6byk"/><path class="yd2n5cbwi"/><path class="e0fatccfd"/><path class="ilwm2tbrh"/><path class="oiu-3i4pj"/><path class="tj5ktyshq"/><path class="h4br4z40f"/><path class="pg06bjq7g"/></g>`,
		"fallback": "kineticons:spinner",
	});
}

export default Component;
