import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/w/we0h7cbmj.css';
import '../../css/e/etqvhyn9f.css';
import '../../css/u/us0nin87u.css';
import '../../css/c/ckohkwpgj.css';
import '../../css/j/j_dt8cb4f.css';
import '../../css/j/jt_kpgb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rdky6acza"/><path class="we0h7cbmj"/><path class="etqvhyn9f"/><path class="us0nin87u"/><path class="ckohkwpgj"/><path class="j_dt8cb4f"/><path class="jt_kpgb9t"/></g>`,
		"fallback": "fmicon:grid-edit-broken",
	});
}

export default Component;
