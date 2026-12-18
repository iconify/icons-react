import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/to5qh4beu.css';
import '../../css/j/jyq1oebcv.css';
import '../../css/a/a3u1v1owe.css';
import '../../css/z/zphtckb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="to5qh4beu"/><path class="jyq1oebcv"/><path class="a3u1v1owe"/><path class="zphtckb1h"/></g>`,
		"fallback": "biskit:safe",
	});
}

export default Component;
