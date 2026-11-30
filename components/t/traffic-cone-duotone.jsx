import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sy8it_bih.css';
import '../../css/e/e-dxxo2dk.css';
import '../../css/z/zwkom_bpq.css';
import '../../css/s/sw3gs951t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sy8it_bih"/><path class="e-dxxo2dk"/><path class="zwkom_bpq"/><path class="sy8it_bih"/><path class="sw3gs951t"/></g>`,
		"fallback": "kineticons:traffic-cone-duotone",
	});
}

export default Component;
