import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/d/dyj2z-b8y.css';
import '../../css/c/crmj8bc0z.css';
import '../../css/e/ei4dwhb_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="dyj2z-b8y"/><path class="crmj8bc0z"/></g><path class="ei4dwhb_k"/>`,
		"fallback": "pikaicons:layout-grid-stack-left-duo-solid",
	});
}

export default Component;
