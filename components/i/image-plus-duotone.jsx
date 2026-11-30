import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/komfg6gwf.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/g/gyofefb7f.css';
import '../../css/q/qta1z3weh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="komfg6gwf"/><path class="sqfdws_dg"/><path class="lb-aoir-c"/><path class="p8wmj2bct"/><path class="gyofefb7f"/><path class="qta1z3weh"/><path class="sqfdws_dg"/></g>`,
		"fallback": "kineticons:image-plus-duotone",
	});
}

export default Component;
