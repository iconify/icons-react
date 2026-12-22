import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n_m64nbxh.css';
import '../../css/b/b4zo6abmc.css';
import '../../css/r/rev0xrnph.css';
import '../../css/x/xut5wnb7h.css';
import '../../css/u/uwnkxdres.css';
import '../../css/z/zao988bgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n_m64nbxh"/><path class="b4zo6abmc"/><path class="rev0xrnph"/><path class="xut5wnb7h"/><path class="uwnkxdres"/><path class="zao988bgh"/></g>`,
		"fallback": "matita:git-pull-request-closed",
	});
}

export default Component;
