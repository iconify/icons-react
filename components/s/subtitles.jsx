import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/db_dqgbwn.css';
import '../../css/f/frha16b0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="db_dqgbwn"/><path class="frha16b0g"/></g>`,
		"fallback": "biskit:subtitles",
	});
}

export default Component;
