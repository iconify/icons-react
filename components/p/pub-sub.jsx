import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m6i4rybfb.css';
import '../../css/h/hqf_krs_n.css';
import '../../css/q/q7oluabpb.css';
import '../../css/k/kbl00_b2e.css';
import '../../css/l/lfoep55tg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="m6i4rybfb"/><circle class="hqf_krs_n"/><circle class="q7oluabpb"/><circle class="kbl00_b2e"/><line x1="7.75" x2="17.25" y1="12" y2="12"/><path class="lfoep55tg"/></g>`,
		"fallback": "nodo:pub-sub",
	});
}

export default Component;
