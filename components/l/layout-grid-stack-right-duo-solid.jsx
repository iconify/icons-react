import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/c/c4wrk4btb.css';
import '../../css/n/nco88db1r.css';
import '../../css/n/nz-p0yb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="c4wrk4btb"/><path class="nco88db1r"/></g><path class="nz-p0yb5f"/>`,
		"fallback": "pikaicons:layout-grid-stack-right-duo-solid",
	});
}

export default Component;
