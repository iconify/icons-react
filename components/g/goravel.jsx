import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o8px3hb-o.css';
import '../../css/z/zf1lt8bvw.css';
import '../../css/k/k3xkpopmq.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o8px3hb-o"/><path class="zf1lt8bvw"/><path class="k3xkpopmq"/>`,
		"fallback": "devicon:goravel",
	});
}

export default Component;
