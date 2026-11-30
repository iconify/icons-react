import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z0ng_kbsa.css';
import '../../css/g/gf9pi7bzp.css';
import '../../css/x/x61v8tbig.css';
import '../../css/c/c-98r755i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z0ng_kbsa"/><path class="gf9pi7bzp"/><path class="z0ng_kbsa"/><path class="x61v8tbig"/><path class="c-98r755i"/></g>`,
		"fallback": "kineticons:broom-duotone",
	});
}

export default Component;
