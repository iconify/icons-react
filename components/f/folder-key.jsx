import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t91j58bjn.css';
import '../../css/t/typchybdc.css';
import '../../css/g/gc9ew1bqh.css';
import '../../css/l/l2fpngjgy.css';
import '../../css/i/ib2427bqn.css';
import '../../css/w/wnveq1bjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="t91j58bjn"/><path class="typchybdc"/><path class="gc9ew1bqh wm-shine"/><path class="l2fpngjgy wm-k"/><path class="ib2427bqn wm-a"/><path class="wm-deco wnveq1bjc"/></g>`,
		"fallback": "withicons-kawaii:folder-key",
	});
}

export default Component;
