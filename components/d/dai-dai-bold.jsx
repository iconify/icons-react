import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vhck_3pvp.css';
import '../../css/d/dv9ngv5uw.css';
import '../../css/f/f5ux53b8p.css';
import '../../css/f/fevro_65m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vhck_3pvp"/><path class="dv9ngv5uw"/><path class="f5ux53b8p"/><path class="fevro_65m"/></g>`,
		"fallback": "fmicon:dai-dai-bold",
	});
}

export default Component;
