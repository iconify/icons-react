import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d5x2-fbbs.css';
import '../../css/a/a523h9bda.css';
import '../../css/s/s_lt116qf.css';
import '../../css/f/f-nj-ysjf.css';
import '../../css/k/kyegy4w7z.css';
import '../../css/o/oulgzh9pe.css';
import '../../css/o/og5l9bbij.css';
import '../../css/m/mxhsgbbas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d5x2-fbbs"/><path class="a523h9bda"/><path class="s_lt116qf"/><path class="f-nj-ysjf"/><path class="kyegy4w7z"/><path class="oulgzh9pe"/><path class="og5l9bbij"/><path class="mxhsgbbas"/></g>`,
		"fallback": "kineticons:snow-duotone",
	});
}

export default Component;
