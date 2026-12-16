import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vykxj6bwf.css';
import '../../css/v/vaa23ioqr.css';
import '../../css/w/wsx20z6rm.css';
import '../../css/y/yie2e4brs.css';
import '../../css/n/nda-6ybve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vykxj6bwf wm-k"/><path class="vaa23ioqr wm-a"/><path class="wm-k wsx20z6rm"/><path class="wm-a yie2e4brs"/><path class="nda-6ybve wm-k"/></g>`,
		"fallback": "withicons:peacock-feather-duo",
	});
}

export default Component;
