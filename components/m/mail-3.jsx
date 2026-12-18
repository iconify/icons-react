import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xlg8zrbeu.css';
import '../../css/a/adfhq-b4v.css';
import '../../css/f/f4lyuobth.css';
import '../../css/n/ndyr_vseo.css';
import '../../css/s/smimb8itv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="xlg8zrbeu"/><path class="adfhq-b4v"/><path class="f4lyuobth"/><path class="ndyr_vseo"/><path class="smimb8itv"/></g>`,
		"fallback": "biskit:mail-3",
	});
}

export default Component;
