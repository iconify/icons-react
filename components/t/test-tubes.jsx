import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n67dehbco.css';
import '../../css/h/hfx0e4a5h.css';
import '../../css/p/phupauker.css';
import '../../css/o/og2lqx-2y.css';
import '../../css/k/k-oo49v0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n67dehbco"/><path class="hfx0e4a5h"/><path class="phupauker"/><path class="og2lqx-2y"/><path class="k-oo49v0o"/></g>`,
		"fallback": "kubai-line:test-tubes",
	});
}

export default Component;
