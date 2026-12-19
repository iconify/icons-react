import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/u/uyv-hbc2f.css';
import '../../css/i/ixvvk3ffv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="uyv-hbc2f"/><path class="ixvvk3ffv"/></g>`,
		"fallback": "fmicon:folder-2",
	});
}

export default Component;
