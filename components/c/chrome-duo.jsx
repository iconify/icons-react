import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wjyqe2bli.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/flmw145rc.css';
import '../../css/x/xdhh-z8tt.css';
import '../../css/v/vfmrxhbif.css';
import '../../css/a/adtjq41ne.css';
import '../../css/o/ox4fezb6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary wjyqe2bli"/><g class="dt0cm9dhy primary"><path class="flmw145rc"/><path class="xdhh-z8tt"/><path class="vfmrxhbif"/><path class="adtjq41ne"/><path class="ox4fezb6r"/></g>`,
		"fallback": "iconaut:chrome-duo",
	});
}

export default Component;
