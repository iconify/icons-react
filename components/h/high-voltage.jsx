import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/txyaxgkpf.css';
import '../../css/x/xz64_fq4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="txyaxgkpf"/><path class="xz64_fq4n"/></g>`,
		"fallback": "nodo:high-voltage",
	});
}

export default Component;
