import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ydo1sab8x.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z5g93jtlw.css';
import '../../css/u/u4wjd0biy.css';
import '../../css/x/x-0m0sb5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary ydo1sab8x"/><g class="dt0cm9dhy primary"><path class="z5g93jtlw"/><path class="u4wjd0biy"/><path class="x-0m0sb5s"/></g>`,
		"fallback": "iconaut:computer-use-scan-duo",
	});
}

export default Component;
