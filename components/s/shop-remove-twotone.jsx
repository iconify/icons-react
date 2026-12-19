import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjxgltbbp.css';
import '../../css/y/y5tkblbme.css';
import '../../css/u/u2172kxkx.css';
import '../../css/b/bq790ga9b.css';
import '../../css/s/s1sa7t1bn.css';
import '../../css/p/p1vfobw8h.css';
import '../../css/v/v4z73ubqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vjxgltbbp"/><path class="y5tkblbme"/><path class="u2172kxkx"/><path class="bq790ga9b"/><path class="s1sa7t1bn"/><path class="p1vfobw8h"/><path class="v4z73ubqg"/></g>`,
		"fallback": "fmicon:shop-remove-twotone",
	});
}

export default Component;
