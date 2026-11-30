import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yht_00byp.css';
import '../../css/i/i2f1zovrh.css';
import '../../css/y/y1ym69b1w.css';
import '../../css/p/pgxxhv3vh.css';
import '../../css/v/vighxrvnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yht_00byp"/><path class="i2f1zovrh"/><path class="y1ym69b1w"/><path class="pgxxhv3vh"/><path class="vighxrvnw"/></g>`,
		"fallback": "kubai-line:list-view",
	});
}

export default Component;
