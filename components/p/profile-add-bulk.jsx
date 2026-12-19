import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/e/ec77_0yom.css';
import '../../css/a/a9ubt42be.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hv94wbb5d"/><path class="ec77_0yom"/><path class="a9ubt42be"/></g>`,
		"fallback": "fmicon:profile-add-bulk",
	});
}

export default Component;
