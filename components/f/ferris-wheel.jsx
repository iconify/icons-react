import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ihzn3xb4h.css';
import '../../css/j/j906zdsak.css';
import '../../css/i/iajcwqeff.css';
import '../../css/l/lqceywyut.css';
import '../../css/o/orjcxgxpi.css';
import '../../css/h/h9hqozbfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ihzn3xb4h"/><path class="j906zdsak"/><path class="iajcwqeff wm-shine"/><path class="lqceywyut wm-k"/><path class="orjcxgxpi wm-a"/><path class="h9hqozbfx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:ferris-wheel",
	});
}

export default Component;
