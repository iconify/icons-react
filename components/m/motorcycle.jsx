import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vb5aqubwk.css';
import '../../css/x/xeizqobeh.css';
import '../../css/w/wj-_e7b2c.css';
import '../../css/a/aftjmibkh.css';
import '../../css/d/dl1o3sbma.css';
import '../../css/z/zl9yq-bdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="vb5aqubwk wm-shadow"/><path class="wm-shadow xeizqobeh"/><path class="wj-_e7b2c"/><path class="aftjmibkh"/><path class="dl1o3sbma"/><path class="zl9yq-bdw"/></g>`,
		"fallback": "withicons-brutal:motorcycle",
	});
}

export default Component;
