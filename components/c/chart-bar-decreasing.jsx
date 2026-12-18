import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/zfuma910l.css';
import '../../css/w/we013mbpk.css';
import '../../css/o/of52wgbuj.css';
import '../../css/j/jrqq-cb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="zfuma910l"/><path class="we013mbpk"/><path class="of52wgbuj"/><path class="jrqq-cb6v"/></g>`,
		"fallback": "kubai-line:chart-bar-decreasing",
	});
}

export default Component;
