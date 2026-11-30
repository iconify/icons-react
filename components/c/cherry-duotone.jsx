import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b01cajcnv.css';
import '../../css/f/f-vj9j0rp.css';
import '../../css/r/rqtyv2bar.css';
import '../../css/q/q22zsxedi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b01cajcnv"/><path class="f-vj9j0rp"/><path class="rqtyv2bar"/><path class="b01cajcnv"/><path class="f-vj9j0rp"/><path class="q22zsxedi"/><path class="rqtyv2bar"/></g>`,
		"fallback": "kineticons:cherry-duotone",
	});
}

export default Component;
