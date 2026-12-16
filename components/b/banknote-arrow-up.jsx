import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sj_b_78cj.css';
import '../../css/g/g_gv8vbuq.css';
import '../../css/e/eun-8vn4n.css';
import '../../css/i/i_rf3zbif.css';
import '../../css/e/el-8habpy.css';
import '../../css/c/ch2kvc1bp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="sj_b_78cj wm-shadow"/><path class="g_gv8vbuq wm-shadow"/><path class="eun-8vn4n"/><path class="i_rf3zbif"/><path class="el-8habpy"/><path class="ch2kvc1bp wm-s"/></g>`,
		"fallback": "withicons-brutal:banknote-arrow-up",
	});
}

export default Component;
