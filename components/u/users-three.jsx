import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x629k6jsu.css';
import '../../css/t/tgqqmcb6k.css';
import '../../css/h/he5ndc9qv.css';
import '../../css/d/dmhry_s3t.css';
import '../../css/l/ll25iwa8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="x629k6jsu"/><path class="tgqqmcb6k"/><circle class="he5ndc9qv"/><circle class="dmhry_s3t"/><path class="ll25iwa8x"/></g>`,
		"fallback": "nodo:users-three",
	});
}

export default Component;
