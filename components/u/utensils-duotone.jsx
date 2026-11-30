import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j3d15r-ys.css';
import '../../css/b/b1e0iobnv.css';
import '../../css/j/jk2obnbia.css';
import '../../css/k/ksai72zoa.css';
import '../../css/o/oakk4fbrw.css';
import '../../css/k/kljc1h33o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j3d15r-ys"/><path class="b1e0iobnv"/><path class="jk2obnbia"/><path class="ksai72zoa"/><path class="oakk4fbrw"/><path class="kljc1h33o"/></g>`,
		"fallback": "kineticons:utensils-duotone",
	});
}

export default Component;
