import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pojv_sndp.css';
import '../../css/y/ydthh2bft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pojv_sndp"/><path class="ydthh2bft"/><path class="pojv_sndp"/></g>`,
		"fallback": "kineticons:messages-circle-duotone",
	});
}

export default Component;
