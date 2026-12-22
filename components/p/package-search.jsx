import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wizibla7k.css';
import '../../css/f/ffrq6eb1r.css';
import '../../css/g/g9-u-jbhz.css';
import '../../css/c/cofyof0_e.css';
import '../../css/j/jjj4vk10j.css';
import '../../css/o/oa6ck0bdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wizibla7k"/><path class="ffrq6eb1r"/><path class="g9-u-jbhz"/><path class="cofyof0_e"/><path class="jjj4vk10j"/><path class="oa6ck0bdr"/></g>`,
		"fallback": "matita:package-search",
	});
}

export default Component;
