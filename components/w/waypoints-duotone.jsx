import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/d-9u4gbii.css';
import '../../css/g/g37-bwacl.css';
import '../../css/v/vslz5yb3q.css';
import '../../css/b/b9pkdpbwk.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/u/uom619j2j.css';
import '../../css/c/crq_ckc6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="d-9u4gbii"/><path class="g37-bwacl"/><path class="vslz5yb3q"/><path class="b9pkdpbwk"/><path class="lyh8c17jd"/><path class="uom619j2j"/><path class="crq_ckc6d"/></g>`,
		"fallback": "kineticons:waypoints-duotone",
	});
}

export default Component;
