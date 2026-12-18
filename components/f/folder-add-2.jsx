import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';
import '../../css/i/iejumf4qc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tg9x-ybvq"/><path class="uulo2fbua"/><path class="iejumf4qc"/></g>`,
		"fallback": "biskit:folder-add-2",
	});
}

export default Component;
