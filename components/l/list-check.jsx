import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlnzhpbwh.css';
import '../../css/m/m_nk2rb0o.css';
import '../../css/c/cr2jnd9mf.css';
import '../../css/y/yr0l6zbof.css';
import '../../css/e/esu21pb_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vlnzhpbwh"/><path class="m_nk2rb0o"/><path class="cr2jnd9mf"/><path class="yr0l6zbof"/><path class="esu21pb_e"/></g>`,
		"fallback": "biskit:list-check",
	});
}

export default Component;
