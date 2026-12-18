import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/b/b10w_8bnw.css';
import '../../css/c/c_qic1b0e.css';
import '../../css/t/tv2f2ub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adm5quhcn"/><path class="b10w_8bnw"/><path class="c_qic1b0e"/><path class="tv2f2ub6j"/></g>`,
		"fallback": "biskit:cube",
	});
}

export default Component;
