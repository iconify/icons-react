import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lq81xlbti.css';
import '../../css/a/ahf3ssbiz.css';
import '../../css/w/wtufrubur.css';
import '../../css/i/iu7h15bca.css';
import '../../css/f/fzzgfprbu.css';
import '../../css/r/r6n2qvbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lq81xlbti"/><path class="ahf3ssbiz"/><path class="wtufrubur"/><path class="iu7h15bca"/><path class="fzzgfprbu"/><path class="r6n2qvbuu"/></g>`,
		"fallback": "fmicon:grid-8-bold",
	});
}

export default Component;
