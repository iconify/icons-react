import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i974pqvur.css';
import '../../css/l/lelsvyb5i.css';
import '../../css/h/h8d-lfb7r.css';
import '../../css/h/h6bfiwb1u.css';
import '../../css/c/c9gg_fffs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i974pqvur"/><path class="lelsvyb5i"/><path class="h8d-lfb7r"/><path class="h6bfiwb1u"/><path class="c9gg_fffs"/></g>`,
		"fallback": "fmicon:blend-2",
	});
}

export default Component;
