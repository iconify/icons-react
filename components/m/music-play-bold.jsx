import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xy41mdb1d.css';
import '../../css/v/v5ntj_bsu.css';
import '../../css/q/qs259nb6u.css';
import '../../css/c/c-6pe8beo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xy41mdb1d"/><path class="v5ntj_bsu"/><path class="qs259nb6u"/><path class="c-6pe8beo"/></g>`,
		"fallback": "fmicon:music-play-bold",
	});
}

export default Component;
