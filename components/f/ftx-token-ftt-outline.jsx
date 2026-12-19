import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i-ob1q7_r.css';
import '../../css/c/cet_-4gig.css';
import '../../css/q/qdvalqcji.css';
import '../../css/z/znzvzmsni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i-ob1q7_r"/><path class="cet_-4gig"/><path class="qdvalqcji"/><path class="znzvzmsni"/></g>`,
		"fallback": "fmicon:ftx-token-ftt-outline",
	});
}

export default Component;
