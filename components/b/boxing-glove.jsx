import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmzdmrblv.css';
import '../../css/t/tvuastx4i.css';
import '../../css/n/nha_9bc7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qmzdmrblv"/><path class="tvuastx4i wm-a"/><rect class="nha_9bc7l"/></g>`,
		"fallback": "withicons:boxing-glove",
	});
}

export default Component;
