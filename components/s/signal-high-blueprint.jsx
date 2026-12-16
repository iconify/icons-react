import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/brvjfmb7i.css';
import '../../css/a/a-a65prfw.css';
import '../../css/q/q6tsrdnak.css';
import '../../css/i/i8tdxvysy.css';
import '../../css/y/ygjwpbcfw.css';
import '../../css/u/upb4mybfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="brvjfmb7i wm-deco"/><path class="a-a65prfw wm-deco"/><path class="q6tsrdnak wm-deco"/><path class="i8tdxvysy wm-k"/><path class="wm-a ygjwpbcfw"/><path class="upb4mybfz wm-k"/></g>`,
		"fallback": "withicons:signal-high-blueprint",
	});
}

export default Component;
