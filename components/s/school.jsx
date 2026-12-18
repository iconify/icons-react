import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mjgpoebvm.css';
import '../../css/e/e6de2qbrv.css';
import '../../css/s/s62yg69zz.css';
import '../../css/e/eaxygmb2k.css';
import '../../css/g/g5-34kb_t.css';
import '../../css/r/r-yb2nbpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mjgpoebvm"/><path class="e6de2qbrv"/><path class="s62yg69zz"/><path class="eaxygmb2k"/><path class="g5-34kb_t"/><path class="r-yb2nbpt"/></g>`,
		"fallback": "biskit:school",
	});
}

export default Component;
