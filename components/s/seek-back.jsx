import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-gv-dx8u.css';
import '../../css/x/x5_1qgbgk.css';
import '../../css/b/b9pgbwb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m-gv-dx8u"/><path class="x5_1qgbgk"/><rect class="b9pgbwb8f"/></g>`,
		"fallback": "nodo:seek-back",
	});
}

export default Component;
