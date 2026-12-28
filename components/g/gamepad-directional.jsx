import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o2-_53b7n.css';
import '../../css/q/qf4342beb.css';
import '../../css/z/zb-u6ciho.css';
import '../../css/k/kl7-8-kgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o2-_53b7n"/><path class="qf4342beb"/><path class="zb-u6ciho"/><path class="kl7-8-kgm"/></g>`,
		"fallback": "kubai-line:gamepad-directional",
	});
}

export default Component;
