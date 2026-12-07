import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rmkw_ighx.css';
import '../../css/c/cqxhgpblw.css';
import '../../css/g/grga3g8ri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rmkw_ighx"/><path class="cqxhgpblw"/><path class="grga3g8ri"/></g>`,
		"fallback": "lucide-extended:football-helmet-duotone",
	});
}

export default Component;
