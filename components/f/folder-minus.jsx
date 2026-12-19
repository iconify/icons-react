import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/d/d1otdmblo.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="d1otdmblo"/><path class="uyv-hbc2f"/></g>`,
		"fallback": "fmicon:folder-minus",
	});
}

export default Component;
