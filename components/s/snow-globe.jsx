import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/ywzudrybg.css';
import '../../css/x/x22s60b5g.css';
import '../../css/u/u9o09gbsf.css';
import '../../css/j/jdscjub-r.css';
import '../../css/z/zziormvoz.css';
import '../../css/r/r2b6r36-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ywzudrybg"/><path class="x22s60b5g"/><path class="u9o09gbsf wm-shine"/><path class="jdscjub-r wm-k"/><path class="wm-a zziormvoz"/><path class="r2b6r36-w wm-deco"/></g>`,
		"fallback": "withicons-kawaii:snow-globe",
	});
}

export default Component;
