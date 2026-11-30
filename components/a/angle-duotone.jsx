import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/h/hg2nztfco.css';
import '../../css/v/vajax-0mf.css';
import '../../css/c/cpsb6kbzl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="hg2nztfco"/><path class="vajax-0mf"/><path class="cpsb6kbzl"/></g>`,
		"fallback": "kineticons:angle-duotone",
	});
}

export default Component;
