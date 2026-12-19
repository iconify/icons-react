import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/w/we0h7cbmj.css';
import '../../css/e/etqvhyn9f.css';
import '../../css/u/us0nin87u.css';
import '../../css/c/ckohkwpgj.css';
import '../../css/s/szb355bfk.css';
import '../../css/b/bms64rd9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rdky6acza"/><path class="we0h7cbmj"/><path class="etqvhyn9f"/><path class="us0nin87u"/><path class="ckohkwpgj"/><path class="szb355bfk"/><path class="bms64rd9u"/></g>`,
		"fallback": "fmicon:grid-eraser-broken",
	});
}

export default Component;
