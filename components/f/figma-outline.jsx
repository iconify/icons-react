import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yzq10abtk.css';
import '../../css/c/c6fuoubzt.css';
import '../../css/g/gmim0uw9k.css';
import '../../css/k/kxd6d1lmd.css';
import '../../css/s/s9thobbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yzq10abtk"/><path class="c6fuoubzt"/><path class="gmim0uw9k"/><path class="kxd6d1lmd"/><path class="s9thobbwq"/></g>`,
		"fallback": "fmicon:figma-outline",
	});
}

export default Component;
