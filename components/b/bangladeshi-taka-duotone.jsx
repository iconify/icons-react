import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/be00obcqd.css';
import '../../css/p/peyzaqfxx.css';
import '../../css/a/amrw_1_2m.css';
import '../../css/h/hpmnlabtt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="be00obcqd"/><path class="peyzaqfxx"/><path class="amrw_1_2m"/><path class="hpmnlabtt"/></g>`,
		"fallback": "kineticons:bangladeshi-taka-duotone",
	});
}

export default Component;
