import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/isa0ypb1i.css';
import '../../css/y/ydehzubsx.css';
import '../../css/s/s_bwsye8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="isa0ypb1i"/><path class="ydehzubsx"/><path class="s_bwsye8t"/></g>`,
		"fallback": "kubai-line:squares-intersect",
	});
}

export default Component;
