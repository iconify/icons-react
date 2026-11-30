import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/on7zzb94y.css';
import '../../css/v/vn0-hnbjj.css';
import '../../css/y/ya63gjbgo.css';
import '../../css/j/j14uf_bjj.css';
import '../../css/l/l2xogla2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="on7zzb94y"/><path class="vn0-hnbjj"/><path class="ya63gjbgo"/><path class="j14uf_bjj"/><path class="l2xogla2k"/></g>`,
		"fallback": "kineticons:drafting-compass-duotone",
	});
}

export default Component;
