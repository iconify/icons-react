import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ihnkkflcd.css';
import '../../css/d/d0uqrjbzl.css';
import '../../css/s/solkgdcqx.css';
import '../../css/v/vi_w7lm8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ihnkkflcd"/><path class="d0uqrjbzl"/><path class="solkgdcqx"/><path class="vi_w7lm8h"/></g>`,
		"fallback": "fmicon:align-left-broken",
	});
}

export default Component;
