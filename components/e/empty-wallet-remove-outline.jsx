import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/ti7b5xfox.css';
import '../../css/t/th7sllp8o.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/r/r2ymv6bbj.css';
import '../../css/b/buzh5lxlk.css';
import '../../css/m/m8tnlackc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ti7b5xfox"/><path class="th7sllp8o"/><path class="saga-gbhu"/><path class="o0_jbabtw"/><path class="r2ymv6bbj"/><path class="buzh5lxlk"/><path class="m8tnlackc"/></g>`,
		"fallback": "fmicon:empty-wallet-remove-outline",
	});
}

export default Component;
