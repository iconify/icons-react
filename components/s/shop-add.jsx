import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1aqf1gwl.css';
import '../../css/h/hj8n042-z.css';
import '../../css/u/u2172kxkx.css';
import '../../css/b/bq790ga9b.css';
import '../../css/s/s1sa7t1bn.css';
import '../../css/p/p1vfobw8h.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f1aqf1gwl"/><path class="hj8n042-z"/><path class="u2172kxkx"/><path class="bq790ga9b"/><path class="s1sa7t1bn"/><path class="p1vfobw8h"/><path class="t330cabtp"/><path class="yqh890bbn"/></g>`,
		"fallback": "fmicon:shop-add",
	});
}

export default Component;
