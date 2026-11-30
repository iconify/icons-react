import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r38nbqbqw.css';
import '../../css/l/lr3tdgbzc.css';
import '../../css/f/f_rs6pp2f.css';
import '../../css/k/k187sabpz.css';
import '../../css/j/jj_pmiibo.css';
import '../../css/r/rgb0clbgb.css';
import '../../css/a/aoobnervx.css';
import '../../css/o/oryro0b1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r38nbqbqw"/><path class="lr3tdgbzc"/><path class="f_rs6pp2f"/><path class="k187sabpz"/><path class="jj_pmiibo"/><path class="rgb0clbgb"/><path class="aoobnervx"/><path class="oryro0b1d"/></g>`,
		"fallback": "kineticons:basket-duotone",
	});
}

export default Component;
