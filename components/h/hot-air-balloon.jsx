import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f-em9wbtu.css';
import '../../css/x/xosplfgng.css';
import '../../css/z/zyid0ebyq.css';
import '../../css/u/uhhgvmj5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f-em9wbtu"/><path class="xosplfgng"/><path class="zyid0ebyq"/><path class="uhhgvmj5f"/></g>`,
		"fallback": "kubai-line:hot-air-balloon",
	});
}

export default Component;
