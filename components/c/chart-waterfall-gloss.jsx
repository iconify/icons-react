import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/l/lsisrybjh.css';
import '../../css/l/lw7e4urkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="lsisrybjh wm-k"/><path class="lw7e4urkq wm-a"/></g>`,
		"fallback": "withicons:chart-waterfall-gloss",
	});
}

export default Component;
