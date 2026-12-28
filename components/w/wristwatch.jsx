import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/br3x5zbyh.css';
import '../../css/g/gdm08inoj.css';
import '../../css/b/b_oy9obbq.css';
import '../../css/n/nevmbvbkh.css';
import '../../css/l/lxel51bgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="br3x5zbyh"/><path class="gdm08inoj"/><path class="b_oy9obbq"/><path class="nevmbvbkh"/><path class="lxel51bgr"/></g>`,
		"fallback": "kubai-line:wristwatch",
	});
}

export default Component;
