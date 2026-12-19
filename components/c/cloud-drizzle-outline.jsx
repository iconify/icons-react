import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iz_hexbfk.css';
import '../../css/w/w3_l5b5dt.css';
import '../../css/g/gryyt9g_b.css';
import '../../css/b/b864nm11o.css';
import '../../css/g/g2l011r5v.css';
import '../../css/r/r3qulg2al.css';
import '../../css/j/js9f86xxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iz_hexbfk"/><path class="w3_l5b5dt"/><path class="gryyt9g_b"/><path class="b864nm11o"/><path class="g2l011r5v"/><path class="r3qulg2al"/><path class="js9f86xxt"/></g>`,
		"fallback": "fmicon:cloud-drizzle-outline",
	});
}

export default Component;
