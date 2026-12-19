import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/k/k-s4jrdlq.css';
import '../../css/x/xyx77kf_y.css';
import '../../css/o/ouag2pbbo.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="k-s4jrdlq"/><path class="xyx77kf_y"/><path class="ouag2pbbo"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:ok",
	});
}

export default Component;
