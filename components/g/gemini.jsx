import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5cy-rbvm.css';
import '../../css/l/lhg912b7d.css';
import '../../css/s/s87yn3bbw.css';
import '../../css/t/tv99r8-bv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b5cy-rbvm"/><path class="lhg912b7d"/><path class="s87yn3bbw"/><path class="tv99r8-bv"/></g>`,
		"fallback": "fmicon:gemini",
	});
}

export default Component;
