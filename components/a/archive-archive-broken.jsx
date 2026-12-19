import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zvlr6tb5f.css';
import '../../css/e/e078asb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zvlr6tb5f"/><path class="e078asb7r"/></g>`,
		"fallback": "fmicon:archive-archive-broken",
	});
}

export default Component;
