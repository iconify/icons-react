import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjxgltbbp.css';
import '../../css/y/y5tkblbme.css';
import '../../css/u/u2172kxkx.css';
import '../../css/b/bq790ga9b.css';
import '../../css/s/s1sa7t1bn.css';
import '../../css/p/p1vfobw8h.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/b/b-qxs5tng.css';
import '../../css/u/u-y-_sfcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vjxgltbbp"/><path class="y5tkblbme"/><path class="u2172kxkx"/><path class="bq790ga9b"/><path class="s1sa7t1bn"/><path class="p1vfobw8h"/><g class="fj-6xh4wb"><path class="b-qxs5tng"/><path class="u-y-_sfcr"/></g></g>`,
		"fallback": "fmicon:shop-add-twotone",
	});
}

export default Component;
