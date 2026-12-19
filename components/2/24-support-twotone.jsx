import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x65y9-vcm.css';
import '../../css/q/qntddeb0n.css';
import '../../css/k/kpn8yjtyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x65y9-vcm"/><path class="qntddeb0n"/><path class="kpn8yjtyn"/></g>`,
		"fallback": "fmicon:24-support-twotone",
	});
}

export default Component;
