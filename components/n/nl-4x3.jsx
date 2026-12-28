import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xltlnjv6v.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/z/zzkm3r1nw.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xltlnjv6v"/><path class="dwdj3_b_r"/><path class="zzkm3r1nw"/>`,
		"fallback": "flag:nl-4x3",
	});
}

export default Component;
