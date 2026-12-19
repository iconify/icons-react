import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hkcrf_zod.css';
import '../../css/q/qsn4a2beh.css';
import '../../css/l/l5kc6jb4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hkcrf_zod"/><path class="qsn4a2beh"/><path class="l5kc6jb4t"/></g>`,
		"fallback": "fmicon:buy-crypto-twotone",
	});
}

export default Component;
