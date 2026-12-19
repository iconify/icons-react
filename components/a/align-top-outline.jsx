import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/adgl2gbfe.css';
import '../../css/o/osuevgbrb.css';
import '../../css/k/k01ryfbek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="adgl2gbfe"/><path class="osuevgbrb"/><path class="k01ryfbek"/></g>`,
		"fallback": "fmicon:align-top-outline",
	});
}

export default Component;
