import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pg5ud-bcf.css';
import '../../css/i/i5unv0b0q.css';
import '../../css/n/n6odbabbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pg5ud-bcf"/><path class="i5unv0b0q"/><path class="n6odbabbf"/></g>`,
		"fallback": "fmicon:card-remove-bold",
	});
}

export default Component;
