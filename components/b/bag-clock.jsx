import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_k7e1q6i.css';
import '../../css/y/y2crqebri.css';
import '../../css/s/sjgexdv-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y_k7e1q6i"/><circle class="y2crqebri"/><path class="sjgexdv-z"/></g>`,
		"fallback": "siunta:bag-clock",
	});
}

export default Component;
