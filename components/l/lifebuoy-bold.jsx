import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x2wskpb1w.css';
import '../../css/q/qszi1na1p.css';
import '../../css/k/k0vh27twi.css';
import '../../css/h/hdo4hbski.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x2wskpb1w"/><path class="qszi1na1p"/><path class="k0vh27twi"/><path class="hdo4hbski"/></g>`,
		"fallback": "fmicon:lifebuoy-bold",
	});
}

export default Component;
