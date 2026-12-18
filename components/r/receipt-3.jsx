import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y5b5vx62r.css';
import '../../css/n/n0ex77ewa.css';
import '../../css/d/d04i4bb4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y5b5vx62r"/><path class="n0ex77ewa"/><path class="d04i4bb4i"/></g>`,
		"fallback": "biskit:receipt-3",
	});
}

export default Component;
