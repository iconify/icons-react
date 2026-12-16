import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e4ntadbfk.css';
import '../../css/y/ytlwfhzow.css';
import '../../css/q/qf2nt_brv.css';
import '../../css/i/iko1ngboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e4ntadbfk wm-shadow"/><path class="wm-shadow ytlwfhzow"/><path class="qf2nt_brv"/><path class="iko1ngboe"/></g>`,
		"fallback": "withicons-brutal:walkie-talkie",
	});
}

export default Component;
