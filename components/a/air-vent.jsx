import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/x/xf2v9ff_m.css';
import '../../css/n/nov72uoua.css';
import '../../css/r/roipyve_e.css';
import '../../css/q/qw-x1bb1r.css';
import '../../css/d/d82c-d8ab.css';
import '../../css/q/qhk4i-gun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="wm-shadow xf2v9ff_m"/><path class="nov72uoua wm-shadow"/><path class="roipyve_e wm-shadow"/><path class="qw-x1bb1r wm-k"/><path class="d82c-d8ab wm-k"/><path class="qhk4i-gun wm-a"/></g>`,
		"fallback": "withicons-brutal:air-vent",
	});
}

export default Component;
