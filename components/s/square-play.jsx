import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jh-d33clr.css';
import '../../css/j/juyez0bdt.css';
import '../../css/y/ye71r-20b.css';
import '../../css/t/t8p20zboe.css';
import '../../css/u/usaqtc2si.css';
import '../../css/s/s2cc0bbqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jh-d33clr wm-shadow"/><path class="juyez0bdt"/><path class="ye71r-20b"/><path class="t8p20zboe"/><path class="usaqtc2si"/><path class="s2cc0bbqn"/></g>`,
		"fallback": "withicons-retro:square-play",
	});
}

export default Component;
