import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/m/m8n_3d3oq.css';
import '../../css/o/oz62puhki.css';
import '../../css/q/qd5xc5bzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="asi6h5wiw"/><path class="yvwbi-etd"/><path class="m8n_3d3oq"/><path class="asi6h5wiw"/><path class="oz62puhki"/><path class="qd5xc5bzb"/></g>`,
		"fallback": "kineticons:drive-download-duotone",
	});
}

export default Component;
