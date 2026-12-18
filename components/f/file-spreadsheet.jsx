import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfhh1yp7i.css';
import '../../css/x/xor8l5kob.css';
import '../../css/d/dm5wjf8hi.css';
import '../../css/o/o0mew_f0m.css';
import '../../css/t/tvx3_bmeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mfhh1yp7i"/><path class="xor8l5kob"/><path class="dm5wjf8hi"/><path class="o0mew_f0m"/><path class="tvx3_bmeb"/></g>`,
		"fallback": "biskit:file-spreadsheet",
	});
}

export default Component;
