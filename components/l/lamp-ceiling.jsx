import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g_f_ydb5k.css';
import '../../css/z/zog1bcqil.css';
import '../../css/l/l67b5_byq.css';
import '../../css/i/ih0dzub6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="g_f_ydb5k wm-shadow"/><path class="wm-shadow zog1bcqil"/><path class="l67b5_byq"/><path class="ih0dzub6k"/></g>`,
		"fallback": "withicons-brutal:lamp-ceiling",
	});
}

export default Component;
