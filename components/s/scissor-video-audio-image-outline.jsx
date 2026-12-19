import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/q/qgrimuboi.css';
import '../../css/b/b8wbd4b1a.css';
import '../../css/o/o8zjnebjd.css';
import '../../css/z/zyxqnrbsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="qgrimuboi"/><path class="b8wbd4b1a"/><path class="o8zjnebjd"/><path class="zyxqnrbsn"/></g>`,
		"fallback": "fmicon:scissor-video-audio-image-outline",
	});
}

export default Component;
