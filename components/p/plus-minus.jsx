import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gdfsr665v.css';
import '../../css/j/jn-vywj6r.css';
import '../../css/s/scrp1qbno.css';
import '../../css/o/o536-zbqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="gdfsr665v"/><path class="jn-vywj6r"/><path class="scrp1qbno"/><path class="o536-zbqk"/></g>`,
		"fallback": "biskit:plus-minus",
	});
}

export default Component;
