import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a087wxb2r.css';
import '../../css/p/pa3lknbgz.css';
import '../../css/b/bq5gk6b1h.css';
import '../../css/l/l-baveswe.css';
import '../../css/x/x2n0r2bbl.css';
import '../../css/z/zca14tbub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a087wxb2r"/><path class="pa3lknbgz"/><path class="bq5gk6b1h"/><path class="l-baveswe"/><path class="x2n0r2bbl"/><path class="zca14tbub"/></g>`,
		"fallback": "fmicon:gps-twotone",
	});
}

export default Component;
