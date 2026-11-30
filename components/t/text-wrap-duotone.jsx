import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l71lrjbtk.css';
import '../../css/h/hrvgi0bdw.css';
import '../../css/b/b29idysmu.css';
import '../../css/z/z14bigyem.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/u/uvdjpkb4l.css';
import '../../css/i/i9nut27yw.css';
import '../../css/k/k6nj2fbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l71lrjbtk"/><path class="hrvgi0bdw"/><path class="b29idysmu"/><path class="z14bigyem"/><path class="t0r_9sbeh"/><path class="uvdjpkb4l"/><path class="i9nut27yw"/><path class="k6nj2fbya"/></g>`,
		"fallback": "kineticons:text-wrap-duotone",
	});
}

export default Component;
