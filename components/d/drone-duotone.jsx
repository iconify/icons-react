import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/usyf8dbev.css';
import '../../css/n/n7unv4ipd.css';
import '../../css/o/oaj1ecbce.css';
import '../../css/z/znakeibcb.css';
import '../../css/a/a4rx8bb1b.css';
import '../../css/r/r4czkh-2v.css';
import '../../css/c/co4wmac9v.css';
import '../../css/b/beg06g4jv.css';
import '../../css/v/v3hqq4ews.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="usyf8dbev"/><path class="n7unv4ipd"/><path class="oaj1ecbce"/><path class="znakeibcb"/><path class="a4rx8bb1b"/><path class="r4czkh-2v"/><path class="co4wmac9v"/><path class="beg06g4jv"/><path class="v3hqq4ews"/></g>`,
		"fallback": "kineticons:drone-duotone",
	});
}

export default Component;
