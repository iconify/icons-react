import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wmsufab9b.css';
import '../../css/t/tv_7-db6u.css';
import '../../css/o/okdwpcc_f.css';
import '../../css/t/th4pibbod.css';
import '../../css/u/u3y8d8bpp.css';
import '../../css/i/iw-q-ubdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wmsufab9b"/><path class="tv_7-db6u wm-k"/><path class="okdwpcc_f wm-k"/><path class="th4pibbod wm-k"/><path class="u3y8d8bpp wm-deco"/><path class="iw-q-ubdh wm-deco"/></g>`,
		"fallback": "withicons:jalebi-sketch",
	});
}

export default Component;
