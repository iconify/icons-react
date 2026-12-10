import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k_uf1ob9x.css';
import '../../css/d/dbage8b7q.css';
import '../../css/h/hy7ikx9rc.css';
import '../../css/v/vxcr2--rx.css';
import '../../css/r/rcnvvsb1d.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k_uf1ob9x"/><path class="dbage8b7q"/><path class="hy7ikx9rc"/><path class="vxcr2--rx"/><path class="rcnvvsb1d"/></g>`,
		"fallback": "flag:gy-4x3",
	});
}

export default Component;
