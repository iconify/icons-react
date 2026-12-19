import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d-49qyztz.css';
import '../../css/l/l6xcs-bkv.css';
import '../../css/r/r6tnkbbcr.css';
import '../../css/k/k62cl7b7d.css';
import '../../css/h/hqmzcgbpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d-49qyztz"/><path class="l6xcs-bkv"/><path class="r6tnkbbcr"/><path class="k62cl7b7d"/><path class="hqmzcgbpr"/></g>`,
		"fallback": "fmicon:cards-bulk",
	});
}

export default Component;
