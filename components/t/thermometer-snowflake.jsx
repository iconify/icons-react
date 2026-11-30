import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mzm5_ivxk.css';
import '../../css/x/x2tex337v.css';
import '../../css/f/fhhdn4bzx.css';
import '../../css/o/o8a0mcb2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mzm5_ivxk"/><path class="x2tex337v"/><path class="fhhdn4bzx"/><path class="o8a0mcb2x"/></g>`,
		"fallback": "kubai-line:thermometer-snowflake",
	});
}

export default Component;
