import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pd4nz_bto.css';
import '../../css/a/al369cbbk.css';
import '../../css/h/hwhaatw1f.css';
import '../../css/x/xdn17rl-m.css';
import '../../css/z/za8ptzb9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pd4nz_bto"/><path class="al369cbbk"/><path class="hwhaatw1f"/><path class="xdn17rl-m"/><path class="za8ptzb9i"/></g>`,
		"fallback": "fmicon:play-cricle-bold",
	});
}

export default Component;
