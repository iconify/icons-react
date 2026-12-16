import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b3x9nvajv.css';
import '../../css/n/nfud8jbmk.css';
import '../../css/m/mcdbzdb8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b3x9nvajv"/><path class="nfud8jbmk"/><path class="mcdbzdb8q"/></g>`,
		"fallback": "kubai-line:item-tracker",
	});
}

export default Component;
