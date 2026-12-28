import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nccc96_0g.css';
import '../../css/r/rq4h-9bvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nccc96_0g"/><path class="rq4h-9bvn"/></g>`,
		"fallback": "vadivam:duck",
	});
}

export default Component;
