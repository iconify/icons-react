import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvypgzfjh.css';
import '../../css/k/krwq6abwt.css';
import '../../css/l/lg-d210nf.css';
import '../../css/s/scco54bfb.css';
import '../../css/n/n5ip8ubqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvypgzfjh"/><path class="krwq6abwt"/><path class="lg-d210nf"/><path class="scco54bfb"/><path class="n5ip8ubqx"/></g>`,
		"fallback": "fmicon:video-tick-bold",
	});
}

export default Component;
