import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/h1q120bim.css';
import '../../css/z/zoi56mtsx.css';
import '../../css/v/vrqe1fbxi.css';
import '../../css/n/noyz8j3kg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="h1q120bim"/><path class="zoi56mtsx"/></g><path class="vrqe1fbxi"/><path class="noyz8j3kg"/></g>`,
		"fallback": "fmicon:document-download-twotone",
	});
}

export default Component;
