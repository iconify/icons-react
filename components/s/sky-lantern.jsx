import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/g/ggybgbyqx.css';
import '../../css/a/a-nm4oaua.css';
import '../../css/d/d4ecx2bnv.css';
import '../../css/h/hh9y6ebzd.css';
import '../../css/u/ucenzacgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="ggybgbyqx wm-shadow"/><path class="a-nm4oaua wm-shadow"/><path class="d4ecx2bnv wm-shadow"/><path class="hh9y6ebzd wm-k"/><path class="ucenzacgl wm-a"/></g>`,
		"fallback": "withicons-brutal:sky-lantern",
	});
}

export default Component;
