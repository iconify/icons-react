import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zq-gpf4rq.css';
import '../../css/j/jbnjhv1bi.css';
import '../../css/p/pz49pixuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="zq-gpf4rq"/><path class="jbnjhv1bi"/><path class="pz49pixuy"/></g>`,
		"fallback": "biskit:mail-star-2",
	});
}

export default Component;
