import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/vh43vm_tu.css';
import '../../css/b/b-4v7yb8w.css';
import '../../css/s/soyylab5s.css';
import '../../css/s/sbzjg4byo.css';
import '../../css/q/q-hwuobjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="vh43vm_tu wm-deco"/><path class="b-4v7yb8w wm-deco"/><path class="soyylab5s wm-k"/><path class="sbzjg4byo wm-a"/><path class="q-hwuobjz wm-s"/></g>`,
		"fallback": "withicons:spray-can-blueprint",
	});
}

export default Component;
