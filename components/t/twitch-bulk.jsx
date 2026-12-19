import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/x/x9p-ipy1r.css';
import '../../css/q/qev1a_bvi.css';
import '../../css/d/d3apw30bp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="x9p-ipy1r"/><path class="qev1a_bvi"/><path class="d3apw30bp"/></g>`,
		"fallback": "fmicon:twitch-bulk",
	});
}

export default Component;
