import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ln01t1bxb.css';
import '../../css/m/mi2axdbbv.css';
import '../../css/l/l02c4kbio.css';
import '../../css/r/r0gavwggz.css';
import '../../css/d/doz78e4jv.css';
import '../../css/n/n8yqxfy8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ln01t1bxb"/><path class="mi2axdbbv"/><path class="l02c4kbio"/><path class="r0gavwggz"/><path class="doz78e4jv"/><path class="n8yqxfy8k"/></g>`,
		"fallback": "kubai-line:grip-horizontal",
	});
}

export default Component;
