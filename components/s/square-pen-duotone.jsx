import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v0o4mebnt.css';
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
		"content": `<g class="dt0cm9dhy"><path class="v0o4mebnt"/><path class="yvx90tbmf"/><path class="pgrmf7kuf"/><path class="yvx90tbmf"/></g>`,
		"fallback": "kineticons:square-pen-duotone",
	});
}

export default Component;
