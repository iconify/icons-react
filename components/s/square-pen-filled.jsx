import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dmzym1b7e.css';
import '../../css/z/z3xb2ebsl.css';
import '../../css/y/yvx90tbmf.css';
import '../../css/p/pgrmf7kuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dmzym1b7e"/><path class="z3xb2ebsl"/><path class="yvx90tbmf"/><path class="pgrmf7kuf"/></g>`,
		"fallback": "kineticons:square-pen-filled",
	});
}

export default Component;
