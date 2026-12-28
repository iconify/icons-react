import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vokvb2bpw.css';
import '../../css/t/tc--yybkq.css';
import '../../css/d/d6k8l_egf.css';
import '../../css/l/lf-b0bb9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vokvb2bpw"/><path class="tc--yybkq"/><path class="d6k8l_egf"/><path class="lf-b0bb9k"/></g>`,
		"fallback": "kubai-line:tractor",
	});
}

export default Component;
