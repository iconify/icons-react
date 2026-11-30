import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dcp0xab8d.css';
import '../../css/v/v9mlycchp.css';
import '../../css/w/w732_213z.css';
import '../../css/t/tvuvbxsxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dcp0xab8d"/><path class="v9mlycchp"/><path class="w732_213z"/><path class="tvuvbxsxk"/></g>`,
		"fallback": "kineticons:podium-duotone",
	});
}

export default Component;
