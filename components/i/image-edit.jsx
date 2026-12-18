import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v0kngxu5a.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/x/xxk426bou.css';
import '../../css/o/outxp_b1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v0kngxu5a"/><path class="i2z-kkbdz"/><path class="xxk426bou"/><path class="outxp_b1x"/></g>`,
		"fallback": "biskit:image-edit",
	});
}

export default Component;
