import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nnv2grm4r.css';
import '../../css/p/pb81u0kgl.css';
import '../../css/m/mftpfxuvs.css';
import '../../css/j/jm-26ebop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nnv2grm4r"/><path class="pb81u0kgl"/><path class="mftpfxuvs"/><path class="jm-26ebop"/></g>`,
		"fallback": "kineticons:circle-arrow-out-up-right-duotone",
	});
}

export default Component;
