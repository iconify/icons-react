import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b044ydf1f.css';
import '../../css/w/w31osocnk.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b044ydf1f"/><path class="w31osocnk"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:call-slash",
	});
}

export default Component;
