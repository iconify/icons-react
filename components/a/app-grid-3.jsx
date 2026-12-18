import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btq535gme.css';
import '../../css/m/ms27-cj_q.css';
import '../../css/y/ym_w87bpx.css';
import '../../css/c/cjvv--xlt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btq535gme"/><path class="ms27-cj_q"/><path class="ym_w87bpx"/><path class="cjvv--xlt"/></g>`,
		"fallback": "biskit:app-grid-3",
	});
}

export default Component;
