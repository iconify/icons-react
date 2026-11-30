import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e6xlibcer.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/l/loqok0bdg.css';
import '../../css/c/c8t8__06d.css';
import '../../css/w/wvg4ydbao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e6xlibcer"/><path class="ax0y5yb0y"/><path class="ax0y5yb0y"/><path class="loqok0bdg"/><path class="c8t8__06d"/><path class="wvg4ydbao"/></g>`,
		"fallback": "kineticons:chess-bishop-duotone",
	});
}

export default Component;
