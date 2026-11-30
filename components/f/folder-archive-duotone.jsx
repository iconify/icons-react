import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h3x639bam.css';
import '../../css/o/ojh1t1bwj.css';
import '../../css/h/hx_sx9aal.css';
import '../../css/f/f8o68ybuf.css';
import '../../css/l/l8tifobns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h3x639bam"/><path class="ojh1t1bwj"/><path class="ojh1t1bwj"/><path class="hx_sx9aal"/><path class="f8o68ybuf"/><path class="l8tifobns"/></g>`,
		"fallback": "kineticons:folder-archive-duotone",
	});
}

export default Component;
