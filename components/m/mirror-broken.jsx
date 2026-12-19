import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cq65yf49t.css';
import '../../css/a/aly9r3b7w.css';
import '../../css/s/sgv47cccj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cq65yf49t"/><path class="aly9r3b7w"/><path class="sgv47cccj"/></g>`,
		"fallback": "fmicon:mirror-broken",
	});
}

export default Component;
