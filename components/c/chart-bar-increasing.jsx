import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/zfuma910l.css';
import '../../css/f/f1rjn5n9d.css';
import '../../css/o/of52wgbuj.css';
import '../../css/c/ck7l1rbex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="zfuma910l"/><path class="f1rjn5n9d"/><path class="of52wgbuj"/><path class="ck7l1rbex"/></g>`,
		"fallback": "kubai-line:chart-bar-increasing",
	});
}

export default Component;
