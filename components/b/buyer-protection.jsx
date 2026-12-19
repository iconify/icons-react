import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5kni54f.css';
import '../../css/k/keff8bc4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zn5kni54f"/><path class="keff8bc4f"/></g>`,
		"fallback": "siunta:buyer-protection",
	});
}

export default Component;
