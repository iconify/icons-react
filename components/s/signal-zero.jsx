import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/d9p6p7bky.css';
import '../../css/f/fheucbv7n.css';
import '../../css/l/lswgkeb2x.css';
import '../../css/f/fujtew3hk.css';
import '../../css/i/ie1qp4brz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="d9p6p7bky wm-shadow"/><path class="fheucbv7n"/><path class="lswgkeb2x"/><path class="fujtew3hk"/><path class="ie1qp4brz wm-deco"/></g>`,
		"fallback": "withicons-sticker:signal-zero",
	});
}

export default Component;
