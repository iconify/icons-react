import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wmel8wbdw.css';
import '../../css/v/v06svmbzp.css';
import '../../css/g/g805e4bpi.css';
import '../../css/y/y7bq2zb7e.css';
import '../../css/f/fsfqb8_0x.css';
import '../../css/m/m1stc11ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow wmel8wbdw"/><path class="v06svmbzp wm-shadow"/><path class="g805e4bpi"/><path class="y7bq2zb7e"/><path class="fsfqb8_0x"/><path class="m1stc11ck"/></g>`,
		"fallback": "withicons-brutal:wheat",
	});
}

export default Component;
