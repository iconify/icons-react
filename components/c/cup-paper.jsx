import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/puqdvmyhl.css';
import '../../css/e/epfdwwb7h.css';
import '../../css/x/xcdaif28u.css';
import '../../css/q/q9-s4sbmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="puqdvmyhl"/><path class="epfdwwb7h"/><path class="xcdaif28u"/><path class="q9-s4sbmv"/></g>`,
		"fallback": "biskit:cup-paper",
	});
}

export default Component;
