import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ny7p50b8p.css';
import '../../css/f/fs5pnw42y.css';
import '../../css/s/s7vckab4f.css';
import '../../css/r/rmccdy1jv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ny7p50b8p"/><path class="fs5pnw42y"/><path class="s7vckab4f"/><path class="rmccdy1jv"/></g>`,
		"fallback": "fmicon:judge-bold",
	});
}

export default Component;
