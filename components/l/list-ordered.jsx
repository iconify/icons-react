import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/igop85bke.css';
import '../../css/c/c8wgeybks.css';
import '../../css/v/vlm2vvbto.css';
import '../../css/h/h7ubydxwg.css';
import '../../css/p/paf68q_vh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="igop85bke"/><path class="c8wgeybks"/><path class="vlm2vvbto"/><path class="h7ubydxwg"/><path class="paf68q_vh"/></g>`,
		"fallback": "matita:list-ordered",
	});
}

export default Component;
