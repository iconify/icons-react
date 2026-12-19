import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxbdsi_9z.css';
import '../../css/r/r1gz84bim.css';
import '../../css/r/r4nu1-qcd.css';
import '../../css/q/qsnr311zo.css';
import '../../css/f/fgg1zlbpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yxbdsi_9z"/><path class="r1gz84bim"/><path class="r4nu1-qcd"/><path class="qsnr311zo"/><path class="fgg1zlbpe"/></g>`,
		"fallback": "fmicon:align-horizontally",
	});
}

export default Component;
