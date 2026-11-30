import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yht_00byp.css';
import '../../css/y/y-gir2b-k.css';
import '../../css/z/z64bq-7bi.css';
import '../../css/n/nj06kq9la.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yht_00byp"/><path class="y-gir2b-k"/><path class="z64bq-7bi"/><path class="nj06kq9la"/></g>`,
		"fallback": "kubai-line:app-window-mac",
	});
}

export default Component;
