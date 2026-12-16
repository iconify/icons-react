import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kwnllx_tb.css';
import '../../css/p/pocq2zo9t.css';
import '../../css/d/dcc_asbph.css';
import '../../css/c/c5vwprbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="kwnllx_tb wm-a"/><path class="pocq2zo9t wm-k"/><path class="dcc_asbph wm-a"/><path class="c5vwprbpz wm-a"/></g>`,
		"fallback": "withicons:kanban-sketch",
	});
}

export default Component;
