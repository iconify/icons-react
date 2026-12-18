import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ezsn7db9b.css';
import '../../css/f/fumpeub8b.css';
import '../../css/q/qtxzqdbwn.css';
import '../../css/o/oazwgk9vd.css';
import '../../css/u/uv0oc1bgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ezsn7db9b"/><path class="fumpeub8b"/><path class="qtxzqdbwn"/><path class="oazwgk9vd"/><path class="uv0oc1bgl"/></g>`,
		"fallback": "kubai-line:battery",
	});
}

export default Component;
