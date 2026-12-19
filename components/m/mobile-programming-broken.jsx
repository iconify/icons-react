import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r4ihbwb9b.css';
import '../../css/k/k9k-mlb4e.css';
import '../../css/b/bt6aa3bhi.css';
import '../../css/m/mpqityqjq.css';
import '../../css/f/flluirwgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r4ihbwb9b"/><path class="k9k-mlb4e"/><path class="bt6aa3bhi"/><path class="mpqityqjq"/><path class="flluirwgs"/></g>`,
		"fallback": "fmicon:mobile-programming-broken",
	});
}

export default Component;
