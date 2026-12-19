import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/e9-xtebki.css';
import '../../css/v/v1nq53b9i.css';
import '../../css/x/xy0qebcnc.css';
import '../../css/m/mvz2bh-zv.css';
import '../../css/r/ra19fibvn.css';
import '../../css/f/ftrp82bgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="e9-xtebki"/><path class="v1nq53b9i"/><path class="xy0qebcnc"/><path class="mvz2bh-zv"/><path class="ra19fibvn"/><path class="ftrp82bgh"/></g>`,
		"fallback": "fmicon:cup-broken",
	});
}

export default Component;
