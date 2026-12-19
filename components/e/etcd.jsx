import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bpy784h0m.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bpy784h0m"/>`,
		"fallback": "devicon:etcd",
	});
}

export default Component;
