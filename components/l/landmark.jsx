import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/m2on8brku.css';
import '../../css/l/l9rwmk6ir.css';
import '../../css/a/aiqvwgw3d.css';
import '../../css/w/wx9goibwm.css';
import '../../css/o/o0k1bhb-h.css';
import '../../css/e/ekpf0zfob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="m2on8brku"/><path class="l9rwmk6ir"/><path class="aiqvwgw3d"/><path class="wx9goibwm"/><path class="o0k1bhb-h"/><path class="ekpf0zfob"/></g>`,
		"fallback": "matita:landmark",
	});
}

export default Component;
