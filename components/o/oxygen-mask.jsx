import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq5uv5uag.css';
import '../../css/z/z9ug8fbix.css';
import '../../css/f/faf22nbyn.css';
import '../../css/n/nw_q64bpb.css';
import '../../css/f/fxd058byy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qq5uv5uag"/><path class="z9ug8fbix"/><line x1="9.4" x2="4.5" y1="12" y2="9.75"/><line x1="14.6" x2="19.5" y1="12" y2="9.75"/><circle class="faf22nbyn"/><circle class="nw_q64bpb"/><path class="fxd058byy"/></g>`,
		"fallback": "nodo:oxygen-mask",
	});
}

export default Component;
