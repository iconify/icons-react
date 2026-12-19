import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/w/w61fxnbqt.css';
import '../../css/b/bvkny3b3a.css';
import '../../css/a/asumerb4v.css';
import '../../css/t/td249ibuz.css';
import '../../css/u/u3qm56bcz.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="w61fxnbqt"/><path class="bvkny3b3a"/><path class="asumerb4v"/><path class="td249ibuz"/><path class="u3qm56bcz"/></g><path class="pxyheqb6v"/></g>`,
		"fallback": "fmicon:theta-theta-twotone",
	});
}

export default Component;
