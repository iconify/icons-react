import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/otu34gkmj.css';
import '../../css/n/ne2h_g10o.css';
import '../../css/j/jpv4lg61x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="otu34gkmj"/><path class="ne2h_g10o"/><path class="jpv4lg61x"/></g>`,
		"fallback": "hugeicons:mail-secure-01",
	});
}

export default Component;
