import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f6538nrfb.css';
import '../../css/u/u_rh2f42d.css';
import '../../css/q/qb_qv7bel.css';
import '../../css/h/ho9i94b5w.css';
import '../../css/k/k-_9a1i6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="f6538nrfb"/><path class="u_rh2f42d"/><path class="qb_qv7bel"/><path class="ho9i94b5w"/><path class="k-_9a1i6p"/></g>`,
		"fallback": "biskit:unlock-2",
	});
}

export default Component;
