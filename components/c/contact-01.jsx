import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jzc90qbcb.css';
import '../../css/o/o4wyljb_a.css';
import '../../css/k/k1ct-n3mr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="jzc90qbcb"/><path class="o4wyljb_a"/><path class="k1ct-n3mr"/></g>`,
		"fallback": "hugeicons:contact-01",
	});
}

export default Component;
