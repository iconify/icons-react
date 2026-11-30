import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yk6z2rkje.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/m/mcg2r1bcs.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yk6z2rkje"/><path class="o-lrzi39s"/><path class="mcg2r1bcs"/><path class="h-3eqtbix"/></g>`,
		"fallback": "kubai-line:user-round-minus",
	});
}

export default Component;
