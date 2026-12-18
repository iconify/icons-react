import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/doc_bzbiv.css';
import '../../css/e/elchtm9uc.css';
import '../../css/n/ne-7c9u8b.css';
import '../../css/x/xlvj1bbnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="doc_bzbiv"/><path class="elchtm9uc"/><path class="ne-7c9u8b"/><path class="xlvj1bbnx"/></g>`,
		"fallback": "biskit:repeat-3",
	});
}

export default Component;
