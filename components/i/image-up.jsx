import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y0bn6cb7u.css';
import '../../css/l/l0pz_stvy.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/n/nz36efb2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y0bn6cb7u"/><path class="l0pz_stvy"/><path class="tgic7sbbo"/><path class="nz36efb2i"/></g>`,
		"fallback": "kubai-line:image-up",
	});
}

export default Component;
