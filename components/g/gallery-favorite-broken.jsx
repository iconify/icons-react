import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/t/t0ci6tboq.css';
import '../../css/a/ayz9frbon.css';
import '../../css/m/mydt7cn4c.css';
import '../../css/g/gjl19fbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="t0ci6tboq"/><path class="ayz9frbon"/><path class="mydt7cn4c"/><path class="gjl19fbpb"/></g>`,
		"fallback": "fmicon:gallery-favorite-broken",
	});
}

export default Component;
