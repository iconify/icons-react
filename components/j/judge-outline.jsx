import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ljdpf106r.css';
import '../../css/y/ys_3d24re.css';
import '../../css/r/rmccdy1jv.css';
import '../../css/p/palvg1b9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ljdpf106r"/><path class="ys_3d24re"/><path class="rmccdy1jv"/><path class="palvg1b9f"/></g>`,
		"fallback": "fmicon:judge-outline",
	});
}

export default Component;
