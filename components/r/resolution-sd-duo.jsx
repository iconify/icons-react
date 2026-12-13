import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n0d-qlryu.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_280xbgm.css';
import '../../css/j/jt1c-mbvx.css';
import '../../css/y/yk_gmnbqh.css';
import '../../css/s/skag-ed6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n0d-qlryu secondary"/><g class="dt0cm9dhy primary"><path class="k_280xbgm"/><path class="jt1c-mbvx"/><path class="yk_gmnbqh"/><path class="skag-ed6v"/></g>`,
		"fallback": "iconaut:resolution-sd-duo",
	});
}

export default Component;
