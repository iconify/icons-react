import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gdq-31bbj.css';
import '../../css/p/pb_gkvb_t.css';
import '../../css/u/uu3rn7z2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gdq-31bbj"/><path class="pb_gkvb_t"/><path class="uu3rn7z2x"/></g>`,
		"fallback": "fmicon:colorfilter-twotone",
	});
}

export default Component;
