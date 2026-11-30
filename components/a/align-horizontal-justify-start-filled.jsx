import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gss4jmb-l.css';
import '../../css/h/h01re3bap.css';
import '../../css/b/b3ltdsnmg.css';
import '../../css/d/dxymttntu.css';
import '../../css/f/fwgmdib4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gss4jmb-l"/><path class="h01re3bap"/><path class="b3ltdsnmg"/><path class="dxymttntu"/><path class="fwgmdib4c"/></g>`,
		"fallback": "kineticons:align-horizontal-justify-start-filled",
	});
}

export default Component;
