import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/x/xd-ya1b9p.css';
import '../../css/j/ja1dki4vv.css';
import '../../css/v/v5ys1mb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="xd-ya1b9p"/><path class="ja1dki4vv"/><path class="v5ys1mb1o"/></g>`,
		"fallback": "fmicon:autonio-niox-twotone",
	});
}

export default Component;
