import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/b/b10w_8bnw.css';
import '../../css/y/ydbuczb5t.css';
import '../../css/a/a1e46vbik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adm5quhcn"/><path class="b10w_8bnw"/><path class="ydbuczb5t"/><path class="a1e46vbik"/></g>`,
		"fallback": "biskit:cube-check",
	});
}

export default Component;
