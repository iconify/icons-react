import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/og5_9h0jm.css';
import '../../css/u/unkbp9bdu.css';
import '../../css/k/kj-obfgou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="og5_9h0jm"/><path class="unkbp9bdu"/><path class="kj-obfgou"/></g>`,
		"fallback": "kineticons:lamp-floor-duotone",
	});
}

export default Component;
