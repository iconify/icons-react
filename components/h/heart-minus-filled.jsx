import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/za6ihvmwc.css';
import '../../css/h/hdfbvmbdo.css';
import '../../css/t/t1h_jqbgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="za6ihvmwc"/><path class="hdfbvmbdo"/><path class="t1h_jqbgm"/></g>`,
		"fallback": "kineticons:heart-minus-filled",
	});
}

export default Component;
