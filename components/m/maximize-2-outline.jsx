import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrobf1bfk.css';
import '../../css/b/b8igczdra.css';
import '../../css/u/uu5k5sn8z.css';
import '../../css/o/os6cqybed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mrobf1bfk"/><path class="b8igczdra"/><path class="uu5k5sn8z"/><path class="os6cqybed"/></g>`,
		"fallback": "fmicon:maximize-2-outline",
	});
}

export default Component;
