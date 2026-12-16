import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jfcl9ccvt.css';
import '../../css/a/a1tgkx6ya.css';
import '../../css/x/xu645zjhs.css';
import '../../css/s/s7p-e_bxv.css';
import '../../css/j/johjhxbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jfcl9ccvt wm-k"/><path class="a1tgkx6ya wm-a"/><path class="wm-shadow xu645zjhs"/><path class="s7p-e_bxv wm-a"/><path class="johjhxbpo wm-k"/></g>`,
		"fallback": "withicons:baggage-claim-engrave",
	});
}

export default Component;
