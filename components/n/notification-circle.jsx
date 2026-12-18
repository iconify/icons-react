import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n8dha4b1u.css';
import '../../css/v/vj25scb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n8dha4b1u"/><path class="vj25scb-f"/></g>`,
		"fallback": "biskit:notification-circle",
	});
}

export default Component;
