import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/z2iy75_jz.css';
import '../../css/l/lvr3_vtay.css';
import '../../css/t/txoooacra.css';
import '../../css/w/w2wlfi0fo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="z2iy75_jz"/><path class="lvr3_vtay"/><path class="txoooacra"/><path class="w2wlfi0fo"/></g>`,
		"fallback": "biskit:share-nearby",
	});
}

export default Component;
