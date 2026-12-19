import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ad79hnbwl.css';
import '../../css/d/dbeyf9ppj.css';
import '../../css/r/rvp-jexhi.css';
import '../../css/z/znnmh-4mn.css';
import '../../css/k/kqk_2lbob.css';
import '../../css/u/u2nj86-lr.css';
import '../../css/i/i2ol32bly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ad79hnbwl"/><path class="dbeyf9ppj"/><path class="rvp-jexhi"/><path class="znnmh-4mn"/><path class="kqk_2lbob"/><path class="u2nj86-lr"/><path class="i2ol32bly"/></g>`,
		"fallback": "fmicon:money-recive-bulk",
	});
}

export default Component;
