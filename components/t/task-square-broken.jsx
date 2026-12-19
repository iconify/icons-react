import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0yp6gbrc.css';
import '../../css/j/jkiyio0an.css';
import '../../css/i/i-bqaubhz.css';
import '../../css/a/a5-9edb3k.css';
import '../../css/g/gre1xx5ji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c0yp6gbrc"/><path class="jkiyio0an"/><path class="i-bqaubhz"/><path class="a5-9edb3k"/><path class="gre1xx5ji"/></g>`,
		"fallback": "fmicon:task-square-broken",
	});
}

export default Component;
