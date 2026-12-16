import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tj_p-4bbt.css';
import '../../css/y/ylf3h2g2v.css';
import '../../css/v/vfcsmhbua.css';
import '../../css/o/o6on76xmo.css';
import '../../css/q/qp4cr9rlt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tj_p-4bbt wm-shadow"/><path class="wm-shadow ylf3h2g2v"/><path class="vfcsmhbua"/><path class="o6on76xmo"/><path class="qp4cr9rlt"/></g>`,
		"fallback": "withicons-brutal:tent",
	});
}

export default Component;
