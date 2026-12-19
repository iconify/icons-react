import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/r/rfl_q0bac.css';
import '../../css/z/zhyx8y8kt.css';
import '../../css/l/ll5xqxeet.css';
import '../../css/m/m_t540tqw.css';
import '../../css/u/uxb9gy_4i.css';
import '../../css/g/gntp0wxmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yw2wdncae"/><path class="rfl_q0bac"/><path class="zhyx8y8kt"/><path class="ll5xqxeet"/><path class="m_t540tqw"/><path class="uxb9gy_4i"/><path class="gntp0wxmg"/></g>`,
		"fallback": "fmicon:cake-twotone",
	});
}

export default Component;
