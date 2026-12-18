import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhe5-0bwo.css';
import '../../css/k/k75qtbbai.css';
import '../../css/o/obcxljb9e.css';
import '../../css/r/r8vakfbhx.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/a/ajbjh0fda.css';
import '../../css/o/o1pkmbzgc.css';
import '../../css/s/smimb8itv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jhe5-0bwo"/><path class="k75qtbbai"/><path class="obcxljb9e"/><path class="r8vakfbhx"/><path class="dv6re0b-t"/><path class="ajbjh0fda"/><path class="o1pkmbzgc"/><path class="smimb8itv"/></g>`,
		"fallback": "biskit:barcode-square",
	});
}

export default Component;
