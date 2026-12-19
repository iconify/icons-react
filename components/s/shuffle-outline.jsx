import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z7pv62bfx.css';
import '../../css/a/a4r0y9abu.css';
import '../../css/s/sjgxm2bqy.css';
import '../../css/o/oerdyj-mq.css';
import '../../css/r/r0s5ugahg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z7pv62bfx"/><path class="a4r0y9abu"/><path class="sjgxm2bqy"/><path class="oerdyj-mq"/><path class="r0s5ugahg"/></g>`,
		"fallback": "fmicon:shuffle-outline",
	});
}

export default Component;
