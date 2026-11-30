import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yk7nm0bjv.css';
import '../../css/r/rqk6dgk1s.css';
import '../../css/u/u9hd6x-ea.css';
import '../../css/d/dxon-mtqm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yk7nm0bjv"/><path class="rqk6dgk1s"/><path class="u9hd6x-ea"/><path class="dxon-mtqm"/></g>`,
		"fallback": "kineticons:move-down-duotone",
	});
}

export default Component;
