import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ncl-tcckk.css';
import '../../css/s/sal06itsk.css';
import '../../css/u/u6a2rvbov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ncl-tcckk"/><path class="sal06itsk"/><path class="u6a2rvbov"/></g>`,
		"fallback": "biskit:tokens",
	});
}

export default Component;
