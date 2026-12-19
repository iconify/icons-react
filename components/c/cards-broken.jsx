import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/afa0koy8u.css';
import '../../css/q/q1rdjvbld.css';
import '../../css/l/l6xcs-bkv.css';
import '../../css/z/z6s8s41fw.css';
import '../../css/e/en54d_b3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="afa0koy8u"/><path class="q1rdjvbld"/><path class="l6xcs-bkv"/><path class="z6s8s41fw"/><path class="en54d_b3y"/></g>`,
		"fallback": "fmicon:cards-broken",
	});
}

export default Component;
