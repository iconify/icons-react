import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p-wuf8bic.css';
import '../../css/d/duz080bes.css';
import '../../css/z/z-8fmilvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p-wuf8bic"/><path class="duz080bes"/><path class="z-8fmilvq"/></g>`,
		"fallback": "fmicon:user-tag-broken",
	});
}

export default Component;
