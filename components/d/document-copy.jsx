import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skogoy4zi.css';
import '../../css/a/azo_sacna.css';
import '../../css/w/w5arbjt4v.css';
import '../../css/c/c-0sy861b.css';
import '../../css/r/rk2nbb_1n.css';
import '../../css/v/vve7qgfdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skogoy4zi"/><path class="azo_sacna"/><path class="w5arbjt4v"/><path class="c-0sy861b"/><path class="rk2nbb_1n"/><path class="vve7qgfdt"/></g>`,
		"fallback": "fmicon:document-copy",
	});
}

export default Component;
