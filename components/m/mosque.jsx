import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wdp8jmt9z.css';
import '../../css/t/ts4aj9bwc.css';
import '../../css/m/mdy4b4m3c.css';
import '../../css/i/ixpiifdbb.css';
import '../../css/b/biwtv61yn.css';
import '../../css/t/ty7lm_byj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wdp8jmt9z wm-shadow"/><path class="ts4aj9bwc wm-shadow"/><path class="mdy4b4m3c"/><path class="ixpiifdbb"/><path class="biwtv61yn"/><path class="ty7lm_byj wm-s"/></g>`,
		"fallback": "withicons-brutal:mosque",
	});
}

export default Component;
