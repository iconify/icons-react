import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k8i0flbch.css';
import '../../css/d/d9x0r-sgn.css';
import '../../css/j/jf55bgb_a.css';
import '../../css/z/z_6d01b_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k8i0flbch"/><path class="d9x0r-sgn"/><path class="jf55bgb_a"/><path class="z_6d01b_f"/></g>`,
		"fallback": "fmicon:document-cloud-outline",
	});
}

export default Component;
