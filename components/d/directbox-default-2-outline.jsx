import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qk74oyv-z.css';
import '../../css/q/qqqigybuo.css';
import '../../css/g/gms59b0yi.css';
import '../../css/k/kmf8tacvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qk74oyv-z"/><path class="qqqigybuo"/><path class="gms59b0yi"/><path class="kmf8tacvg"/></g>`,
		"fallback": "fmicon:directbox-default-2-outline",
	});
}

export default Component;
