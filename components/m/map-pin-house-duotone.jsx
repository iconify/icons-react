import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fb0p82bow.css';
import '../../css/j/jy9mvmxrh.css';
import '../../css/j/j-htu1e7b.css';
import '../../css/z/znyliiw1x.css';
import '../../css/x/xfleyxklg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fb0p82bow"/><path class="jy9mvmxrh"/><path class="j-htu1e7b"/><path class="jy9mvmxrh"/><path class="znyliiw1x"/><path class="xfleyxklg"/><path class="j-htu1e7b"/></g>`,
		"fallback": "kineticons:map-pin-house-duotone",
	});
}

export default Component;
