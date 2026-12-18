import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/obgdj6lfp.css';
import '../../css/o/of15dkeqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="obgdj6lfp"/><path class="of15dkeqb"/></g>`,
		"fallback": "biskit:ladle",
	});
}

export default Component;
