import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/urjscyb9s.css';
import '../../css/e/e1m3h0b3s.css';
import '../../css/d/dy2sgccya.css';
import '../../css/g/gat_zob2w.css';
import '../../css/i/ik8melbls.css';
import '../../css/u/uj_igkqjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="urjscyb9s"/><path class="e1m3h0b3s"/><path class="dy2sgccya"/><path class="gat_zob2w"/><path class="ik8melbls"/><path class="uj_igkqjo"/></g>`,
		"fallback": "fmicon:building-bulk",
	});
}

export default Component;
