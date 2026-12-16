import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/l/l1xqxh8-i.css';
import '../../css/u/uxgka5bdq.css';
import '../../css/d/dj6bpbc1r.css';
import '../../css/c/cghafvcms.css';
import '../../css/x/xh68vdnqz.css';
import '../../css/c/cw5ivibys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="l1xqxh8-i wm-shadow"/><path class="uxgka5bdq"/><path class="dj6bpbc1r"/><path class="cghafvcms"/><path class="wm-shine xh68vdnqz"/><path class="cw5ivibys wm-deco"/></g>`,
		"fallback": "withicons-sticker:move-diagonal",
	});
}

export default Component;
