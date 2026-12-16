import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b6s3unvmj.css';
import '../../css/u/uvxfu6rvt.css';
import '../../css/v/v3f1sybek.css';
import '../../css/d/dhe_5mu0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="b6s3unvmj wm-shadow"/><path class="uvxfu6rvt wm-shadow"/><path class="v3f1sybek"/><path class="dhe_5mu0t"/></g>`,
		"fallback": "withicons-brutal:piano",
	});
}

export default Component;
