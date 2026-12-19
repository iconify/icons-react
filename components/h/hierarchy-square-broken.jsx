import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0ylfxpfu.css';
import '../../css/l/l5a-kw7ko.css';
import '../../css/j/jt2ksmbzd.css';
import '../../css/a/a86vugayw.css';
import '../../css/p/p4j5ydbpy.css';
import '../../css/j/j0kuerltr.css';
import '../../css/r/r76us_e9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0ylfxpfu"/><path class="l5a-kw7ko"/><path class="jt2ksmbzd"/><path class="a86vugayw"/><path class="p4j5ydbpy"/><path class="j0kuerltr"/><path class="r76us_e9u"/></g>`,
		"fallback": "fmicon:hierarchy-square-broken",
	});
}

export default Component;
