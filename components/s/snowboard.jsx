import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hhf11t_9u.css';
import '../../css/r/rovn1xbqu.css';
import '../../css/z/z5tv1kryd.css';
import '../../css/p/p63ks9bao.css';
import '../../css/n/nebifwtfx.css';
import '../../css/c/c9ppn_b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="hhf11t_9u wm-shadow"/><path class="rovn1xbqu"/><path class="z5tv1kryd"/><path class="p63ks9bao wm-shine"/><path class="nebifwtfx"/><path class="c9ppn_b7t wm-a"/></g>`,
		"fallback": "withicons-retro:snowboard",
	});
}

export default Component;
