import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/poyc1firz.css';
import '../../css/i/ir0t7obez.css';
import '../../css/m/m_-qifomb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="poyc1firz"/><path class="ir0t7obez"/><path class="m_-qifomb"/></g>`,
		"fallback": "biskit:edit",
	});
}

export default Component;
