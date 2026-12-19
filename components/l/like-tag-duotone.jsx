import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zj2v0fbrp.css';
import '../../css/f/fkn669jno.css';
import '../../css/t/t4ycrwbbv.css';
import '../../css/k/khvf6cxyz.css';
import '../../css/n/nhgs4cc9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zj2v0fbrp"/><path class="fkn669jno"/></g><path class="t4ycrwbbv"/><path class="khvf6cxyz"/><path class="nhgs4cc9u"/></g>`,
		"fallback": "fmicon:like-tag-duotone",
	});
}

export default Component;
