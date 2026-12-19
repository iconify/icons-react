import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/icz10ikhc.css';
import '../../css/z/z6s9vkqnw.css';
import '../../css/b/beene2b4z.css';
import '../../css/r/r9puswbwm.css';
import '../../css/q/q7k8f7bec.css';
import '../../css/e/em_iurbyc.css';
import '../../css/h/hn5e15bdf.css';
import '../../css/g/g4evf-bra.css';
import '../../css/m/mgx5eh3rm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="icz10ikhc"/><path class="z6s9vkqnw"/><path class="beene2b4z"/><path class="r9puswbwm"/></g><path class="q7k8f7bec"/><path class="em_iurbyc"/><path class="hn5e15bdf"/><path class="g4evf-bra"/><path class="mgx5eh3rm"/></g>`,
		"fallback": "fmicon:gallery-edit-duotone",
	});
}

export default Component;
