import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/llifxfb9h.css';
import '../../css/x/xfbuu-bue.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/y/y0sg-8b-r.css';
import '../../css/w/wrm4s5bqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="llifxfb9h wm-deco"/><path class="wm-deco xfbuu-bue"/><path class="rbzq4bjzv wm-deco"/><path class="wm-k y0sg-8b-r"/><path class="wm-a wrm4s5bqy"/></g>`,
		"fallback": "withicons:ladybug-blueprint",
	});
}

export default Component;
