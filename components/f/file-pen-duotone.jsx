import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mr62ibcbd.css';
import '../../css/v/vqo-pnx5v.css';
import '../../css/t/t_69hpuni.css';
import '../../css/b/boz1ay-3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mr62ibcbd"/><path class="vqo-pnx5v"/><path class="t_69hpuni"/><path class="boz1ay-3b"/><path class="vqo-pnx5v"/></g>`,
		"fallback": "kineticons:file-pen-duotone",
	});
}

export default Component;
