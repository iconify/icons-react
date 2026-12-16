import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c1784nbdd.css';
import '../../css/o/oj6wuwbve.css';
import '../../css/w/wg05s1fsx.css';
import '../../css/e/eaauecbwj.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="c1784nbdd wm-shadow"/><path class="oj6wuwbve wm-shadow"/><path class="wg05s1fsx"/><path class="eaauecbwj"/><path class="vvx5zcbvx wm-s"/></g>`,
		"fallback": "withicons-brutal:message-circle-off",
	});
}

export default Component;
