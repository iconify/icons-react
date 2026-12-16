import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tw690t14n.css';
import '../../css/z/zag0dmbjn.css';
import '../../css/c/c1kz3ff7l.css';
import '../../css/l/lz2ivw8zp.css';
import '../../css/l/lmhs6bpts.css';
import '../../css/l/ldivtgb9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tw690t14n wm-k"/><path class="wm-k zag0dmbjn"/><path class="c1kz3ff7l wm-s"/><path class="lz2ivw8zp wm-s"/><path class="lmhs6bpts wm-k"/><path class="ldivtgb9k wm-a"/></g>`,
		"fallback": "withicons:spray-can-duo",
	});
}

export default Component;
