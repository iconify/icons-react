import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wrxuqevaw.css';
import '../../css/a/an1a7blys.css';
import '../../css/h/hkbjfbcgd.css';
import '../../css/m/mfx3koa1r.css';
import '../../css/v/vourqcczb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wrxuqevaw"/><path class="an1a7blys"/><path class="hkbjfbcgd"/><path class="mfx3koa1r"/><path class="vourqcczb"/></g>`,
		"fallback": "fmicon:moneys-broken",
	});
}

export default Component;
