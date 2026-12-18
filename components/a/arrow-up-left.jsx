import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/um3_yac2b.css';
import '../../css/k/kxyn0kbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="um3_yac2b"/><path class="kxyn0kbka"/></g>`,
		"fallback": "biskit:arrow-up-left",
	});
}

export default Component;
