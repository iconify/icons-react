import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/u/uxofscbzx.css';
import '../../css/c/czh2zy27u.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="uxofscbzx"/><path class="czh2zy27u"/><path class="uyv-hbc2f"/></g>`,
		"fallback": "fmicon:folder-add",
	});
}

export default Component;
