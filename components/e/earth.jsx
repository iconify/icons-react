import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wi_xp5pnj.css';
import '../../css/d/d-yhs68ru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wi_xp5pnj"/><path class="d-yhs68ru"/></g>`,
		"fallback": "biskit:earth",
	});
}

export default Component;
