import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/e/e6zf69buh.css';
import '../../css/l/l06hjub7r.css';
import '../../css/s/sfiwh-o_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="e6zf69buh"/><path class="l06hjub7r"/></g><path class="sfiwh-o_p"/>`,
		"fallback": "pikaicons:layout-grid-stack-down-duo-solid",
	});
}

export default Component;
