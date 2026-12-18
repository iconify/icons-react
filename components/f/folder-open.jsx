import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wa8v2iexg.css';
import '../../css/c/cxm6z1b-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wa8v2iexg"/><path class="cxm6z1b-s"/></g>`,
		"fallback": "biskit:folder-open",
	});
}

export default Component;
