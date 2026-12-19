import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2wj_xbtz.css';
import '../../css/d/dblwtij6k.css';
import '../../css/s/ss0r43b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d2wj_xbtz"/><path class="dblwtij6k"/><path class="ss0r43b7t"/></g>`,
		"fallback": "fmicon:camera",
	});
}

export default Component;
