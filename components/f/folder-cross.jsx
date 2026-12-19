import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/n/n7ubrhc4q.css';
import '../../css/c/cdzlmjb8h.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="n7ubrhc4q"/><path class="cdzlmjb8h"/><path class="uyv-hbc2f"/></g>`,
		"fallback": "fmicon:folder-cross",
	});
}

export default Component;
