import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z5fu53b2j.css';
import '../../css/b/buon2iihn.css';
import '../../css/u/ua2i3cbpb.css';
import '../../css/n/nqnw98byf.css';
import '../../css/j/jah7fub5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z5fu53b2j"/><path class="buon2iihn"/><path class="ua2i3cbpb"/><path class="z5fu53b2j"/><path class="nqnw98byf"/><path class="jah7fub5d"/></g>`,
		"fallback": "kineticons:toolbox-duotone",
	});
}

export default Component;
