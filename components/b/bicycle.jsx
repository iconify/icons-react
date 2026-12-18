import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig87xlj-z.css';
import '../../css/s/se93hcb2f.css';
import '../../css/e/e-jsvabtn.css';
import '../../css/z/zfetbtb2m.css';
import '../../css/j/jk40zmbpl.css';
import '../../css/s/sdluw0bgu.css';
import '../../css/a/ax151colq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ig87xlj-z"/><path class="se93hcb2f"/><path class="e-jsvabtn"/><path class="zfetbtb2m"/><path class="jk40zmbpl"/><path class="sdluw0bgu"/><path class="ax151colq"/></g>`,
		"fallback": "biskit:bicycle",
	});
}

export default Component;
